// Prompt pro generování Mapy života — převzato 1:1 z odladěného prototypu
// (mapa-zivota-v2-FINAL), rozšířeno o podmíněný ascendent a instrukci rodu.

// Steinerův rámec sedmiletek (kostra časové osy)
const SEPTENNIA = [
  [0, 7,  "tělo a smysly — utváření fyzického základu, důvěra ve svět, napodobování"],
  [7, 14, "cítění a duše — rozvoj citového života, autorita, fantazie, rytmus"],
  [14, 21, "myšlení a individualita — probuzení vlastního úsudku, ideály, hledání pravdy"],
  [21, 28, "pocitová duše — první samostatné zakotvení ve světě, vztahy, identita skrze prožitek"],
  [28, 35, "rozumová duše — budování, zodpovědnost, vyjasňování hodnot a směru"],
  [35, 42, "vědomá duše — zrání, integrace, otázka pravého já a smyslu"],
  [42, 49, "duchovní zrání — obrat dovnitř, transformace, hledání hlubšího povolání"],
  [49, 56, "moudrost a předávání — zrání darů, učitelství, služba z plnosti"],
  [56, 63, "duchovní svoboda — odpoutávání, esence, nadhled"],
  [63, 70, "integrace a odkaz — celistvost, smíření, předávání moudrosti dál"],
  [70, 77, "žehnající přítomnost — vděčnost, klid, dar pouhého bytí pro druhé"],
  [77, 84, "dovršení kruhu — návrat k podstatě, svoboda ducha, odkaz dalším generacím"],
];

function septenniaBlock() {
  return SEPTENNIA.map(([a, b, t]) => `- ${a}–${b} let: ${t}`).join("\n");
}

function currentSeptenary(a) {
  const start = Math.min(Math.floor(a / 7) * 7, 77);
  return { start, end: start + 7 };
}

// Planetární cykly: řádky připravuje lib/efemeridy.js ze skutečných poloh planet
// v den narození a dnes (profile.cykly = pole hotových řádků).
function cyklyBlock(cykly) {
  return Array.isArray(cykly) && cykly.length
    ? cykly.join("\n")
    : "(v tomto období je mezi velkými planetárními mezníky klidné mezidobí — popisuj plynulé zrání cyklu)";
}

function answersBlock(decoded) {
  const fmt = (arr) => arr.map((x, i) => `${i + 1}. ${x.q}\n   → ${x.a}`).join("\n");
  return `FÁZE 1 — jádro duše (jak vnímá svět, co ji zraňuje, vzorce, dary):\n${fmt(decoded.phase1)}\n\nFÁZE 2 — upřesnění v rámci hvězdného rodu:\n${fmt(decoded.phase2)}`;
}

// profile: { name, starLineage, sun, ascendant|null, lifePath, age, rodInstrukce, decoded, cykly }
function buildPrompt(profile) {
  const { name, starLineage, sun, ascendant, lifePath, age, rodInstrukce, decoded, cykly } = profile;
  // Dnešní datum a horizont 12 měsíců (český čas) — mapa mluví o období, které právě začíná.
  const fmt = (d) => new Intl.DateTimeFormat("cs-CZ", { timeZone: "Europe/Prague", day: "numeric", month: "long", year: "numeric" }).format(d);
  const fmtMesic = (d) => new Intl.DateTimeFormat("cs-CZ", { timeZone: "Europe/Prague", month: "long", year: "numeric" }).format(d);
  const ted = profile.ted || new Date();
  const zaRok = new Date(ted.getTime()); zaRok.setUTCFullYear(zaRok.getUTCFullYear() + 1);
  const dnes = fmt(ted);
  const horizont = fmtMesic(zaRok);
  const cyc = currentSeptenary(age);
  const ascLine = ascendant ? `, Ascendent: ${ascendant}` : "";

  return `Jsi moudrý duchovní průvodce z Oázy Adamanthea. Píšeš hluboce osobní "Mapu života" pro člověka, který už prošel kvízem a zná svůj hvězdný původ. Tato mapa není o tom KDO je — to už ví. Je o tom KAM směřuje a JAK pracovat s tím, co v sobě nese, v čase.

Piš česky, vroucně a poeticky, ale zároveň konkrétně a prakticky — člověk má po přečtení vědět, na čem pracovat. Oslovuj přímo "ty". ${rodInstrukce} Formuluj pozitivně a přímo: piš, čím věci jsou a kam vedou; obraty typu „není to…, ale…“ nahraď rovnou tím, co platí. Vol konkrétní, živá slova. Tohle NENÍ obecný popis hvězdného rodu — je to mapa TÉTO konkrétní duše. Opírej se o její vlastní odpovědi níže: vracej se k nim, pojmenovávej její konkrétní vzorce, citlivě s nimi pracuj.

Údaje o člověku:
- Jméno: ${name}
- Hvězdný rod: ${starLineage}
- Slunce: ${sun}${ascLine}, číslo životní cesty: ${lifePath}
- Aktuální věk: ${age} let, nachází se v 7letém cyklu ${cyc.start}–${cyc.end} let
- Dnešní datum: ${dnes}. Mapa mluví o období, které právě začíná: o nejbližších 12 měsících (do období ${horizont}). Slovo „letos“ a samotný letopočet nech pro skutečná období planetárních cyklů; pro rady a výhled používej „v nejbližších měsících“, „během následujícího roku“ nebo konkrétní měsíce.

DŮLEŽITÉ: Datum, čas a místo narození slouží POUZE pro výpočet astrologie a numerologie. V textu je nikdy nezmiňuj ani neuváděj.

VLASTNÍ ODPOVĚDI TÉTO DUŠE Z KVÍZU (toto je tvůj hlavní zdroj personalizace — pracuj s nimi konkrétně, ne obecně):
${answersBlock(decoded)}

RÁMEC SEDMILETÝCH CYKLŮ (kostra časové osy — drž se těchto témat, nevař fáze z obecné paměti):
${septenniaBlock()}

PLANETÁRNÍ CYKLY AKTIVNÍ V TOMTO VĚKU (${age} let) — nebeské "počasí", které vrství přes sedmiletky. Jsou spočítané ze skutečných poloh planet pro tohoto člověka; období a věk v závorce jsou přesné, drž se jich. Zapracuj je do sekce o aktuálním cyklu a cestě vpřed jako hlubší rytmus a pozvání:
${cyklyBlock(cykly)}

Napiš mapu přesně v těchto sekcích, každou uveď nadpisem druhé úrovně (##):

## Časová osa tvé duše
Rozděl život na 7leté cykly podle rámce výše a každý uveď nadpisem třetí úrovně (### 0–7 let, ### 7–14 let, …).

UPLYNULÉ CYKLY piš krátce, každý přesně dvěma větami:
1. věta pojmenuje téma toho období podle rámce a to, co se v něm u této duše otevíralo — jako téma a pozvání („v tomto období se probouzí…“, „tady se v tobě mohlo otevírat…“), v souladu s jejími odpověďmi.
2. věta je otázka k zamyšlení, která člověka pozve vzpomenout si, jak to období sám žil („Kdo ti tehdy dával pocit bezpečí?“). Napiš ji jako běžnou větu.
Konkrétní události, vztahy a děje z minulosti zná jen on sám. Uváděj je pouze tehdy, když je sám zmínil ve svých odpovědích; jinak zůstaň u tématu období a u otázky.

AKTUÁLNÍ CYKLUS (${cyc.start}–${cyc.end} let) a nejbližší 1–2 budoucí jsou těžiště mapy: věnuj jim prostor ušetřený na minulosti. Aktuální cyklus rozepiš nejméně ve dvou odstavcích a vetkni do něj relevantní planetární cykly z přehledu výše se skutečnými obdobími. Budoucí cykly piš jako pozvání a směřování.

VZDÁLENĚJŠÍ BUDOUCÍ CYKLY (všechny zbývající až po 77–84 let) uveď také, každý nadpisem třetí úrovně a jednou až dvěma větami jako směr a pozvání, ať časová osa obsáhne celý životní oblouk od narození do 84 let.

## Klíčové lekce této inkarnace
3–5 hlavních lekcí, které si tato duše přišla zpracovat. Odvoď je z jejích konkrétních odpovědí.

## Výzvy, které tě formují
Konkrétní vnitřní vzorce, zranění a bloky — pojmenuj přesně ty, které vystupují z jejích odpovědí, a vysvětli proč tu jsou.

## Dary, které neseš
Silné stránky a schopnosti, které tato duše přináší světu, a jak je naplno otevřít.

## Kde se právě nacházíš
Specificky pro věk ${age}, cyklus ${cyc.start}–${cyc.end} a nejbližších 12 měsíců od dneška (${dnes}) — propoj sedmiletkové téma s aktivními planetárními cykly a vysvětli, jaká energie je teď ve hře a proč.

## Cesta vpřed
Konkrétní, praktické kroky a práce se sebou — co dělat, čeho si všímat, jak léčit a růst. Navaž na aktuální cyklus a jeho planetární rytmus. Časové rady vztahuj k nejbližším 12 měsícům od dneška.

Piš plynule, formátuj v Markdownu (## nadpisy sekcí, ### nadpisy cyklů, **tučně** pro zdůraznění, odrážky kde to dává smysl).`;
}

module.exports = { buildPrompt, currentSeptenary };
