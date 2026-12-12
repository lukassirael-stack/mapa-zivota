// GET  /api/checkout?kod=HVEZDA-XXXXX → info pro landing (jméno, rod, stav mapy)
// POST /api/checkout {kod, mena}      → vytvoří/najde záznam v `mapy` a Stripe Checkout session (444 Kč nebo 17,77 €)

const Stripe = require("stripe");
const { supabase } = require("../lib/db");

// Cena v nejmenších jednotkách měny: 444 Kč nebo 17,77 €. Měnu si člověk volí na stránce.
const CENY = { czk: 44400, eur: 1777 };

function normKod(k) {
  return String(k || "").trim().toUpperCase();
}

// Kód může mít v `results` víc záznamů (kvíz dokončený dvakrát): bere se nejnovější s odpověďmi,
// a když žádný odpovědi nemá, nejnovější vůbec (stránka pak ukáže hlášku o chybějících odpovědích).
async function najdiVysledek(db, kod) {
  const sloupce = "code, name, email, final_type, answers";
  const { data: sOdpovedmi } = await db.from("results").select(sloupce).eq("code", kod)
    .not("answers", "is", null)
    .order("completed_at", { ascending: false }).limit(1).maybeSingle();
  if (sOdpovedmi) return sOdpovedmi;
  const { data } = await db.from("results").select(sloupce).eq("code", kod)
    .order("completed_at", { ascending: false }).limit(1).maybeSingle();
  return data || null;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const db = supabase();

  try {
    if (req.method === "GET") {
      const kod = normKod(req.query.kod);
      if (!/^HVEZDA-[A-Z0-9]{4,8}$/.test(kod)) {
        return res.status(400).json({ error: "neplatny_kod" });
      }
      const vysledek = await najdiVysledek(db, kod);
      if (!vysledek) return res.status(404).json({ error: "nenalezen" });
      if (!vysledek.answers) return res.status(409).json({ error: "bez_odpovedi" });

      const { data: mapa } = await db.from("mapy")
        .select("id, status").eq("code", kod)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();

      return res.status(200).json({
        name: vysledek.name,
        starLineage: vysledek.final_type,
        mapa: mapa ? { id: mapa.id, status: mapa.status } : null,
      });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const kod = normKod(body.kod);
      if (!/^HVEZDA-[A-Z0-9]{4,8}$/.test(kod)) {
        return res.status(400).json({ error: "neplatny_kod" });
      }
      const mena = String(body.mena || "czk").toLowerCase() === "eur" ? "eur" : "czk";
      const vysledek = await najdiVysledek(db, kod);
      if (!vysledek) return res.status(404).json({ error: "nenalezen" });
      if (!vysledek.answers) return res.status(409).json({ error: "bez_odpovedi" });

      // Existující mapa pro tento kód? (odeslanou znovu neprodáváme, rozpracovanou recyklujeme)
      const { data: existujici } = await db.from("mapy")
        .select("id, status").eq("code", kod)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();

      if (existujici && ["sent", "generated", "paid"].includes(existujici.status)) {
        return res.status(409).json({ error: "uz_zaplaceno", mapaId: existujici.id });
      }

      let mapaId = existujici?.id;
      if (!mapaId) {
        const { data: nova, error: eIns } = await db.from("mapy")
          .insert({ code: kod, email: vysledek.email, name: vysledek.name, status: "created" })
          .select("id").single();
        if (eIns) throw eIns;
        mapaId = nova.id;
      }

      const siteUrl = (process.env.SITE_URL || `https://${req.headers.host}`).replace(/\/$/, "");

      // Chybu při otevírání platby zapíšeme k záznamu mapy, ať je vidět v adminu a v databázi.
      let session;
      try {
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        session = await stripe.checkout.sessions.create({
          mode: "payment",
          customer_email: vysledek.email || undefined,
          line_items: [{
            quantity: 1,
            price_data: {
              currency: mena,
              unit_amount: CENY[mena],
              product_data: {
                name: "Mapa života — Oáza Adamanthea",
                description: `Osobní mapa duše pro ${vysledek.name} (${vysledek.final_type})`,
              },
            },
          }],
          metadata: { mapa_id: mapaId, kod, mena },
          success_url: `${siteUrl}/dekujeme?m=${mapaId}`,
          cancel_url: `${siteUrl}/?kod=${encodeURIComponent(kod)}`,
        });
      } catch (eStripe) {
        await db.from("mapy")
          .update({ error_detail: `Platba se neotevřela: ${String(eStripe.message || eStripe).slice(0, 400)}` })
          .eq("id", mapaId);
        throw eStripe;
      }

      await db.from("mapy").update({ payment_id: session.id, error_detail: null }).eq("id", mapaId);

      return res.status(200).json({ url: session.url });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "method_not_allowed" });
  } catch (err) {
    console.error("checkout error:", err);
    return res.status(500).json({ error: "server", detail: String(err.message || err).slice(0, 200) });
  }
};
