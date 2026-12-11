// Polohy Slunce, Jupitera, Saturnu a Uranu + skutečné planetární cykly člověka.
//
// Dráhové elementy: JPL „Approximate Positions of the Planets" (Standish), platné 1800–2050.
// Přesnost geocentrické délky: Slunce do 0,02°, Jupiter/Saturn/Uran do 0,2° —
// u cyklů to znamená odchylku nejvýš několika dní.
//
// Délky jsou tropické (od jarního bodu dne), tedy stejné jako v běžném horoskopu.

const RAD = Math.PI / 180;
const DEN = 86400000;

// [a (AU), e, I (°), L (°), délka perihelu (°), délka uzlu (°)] a jejich změna za století
const ELEMENTY = {
  zeme:    [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0],
            [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0]],
  jupiter: [[5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909],
            [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
  saturn:  [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448],
            [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  uran:    [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503],
            [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
};

const norm360 = (x) => ((x % 360) + 360) % 360;
const norm180 = (x) => { const y = norm360(x); return y > 180 ? y - 360 : y; };

// Století od J2000.0
function stoleti(date) {
  return (date.getTime() / DEN + 2440587.5 - 2451545.0) / 36525;
}

// Heliocentrické ekliptikální souřadnice (J2000) v AU.
function helio(teleso, T) {
  const [e0, de] = ELEMENTY[teleso];
  const a = e0[0] + de[0] * T, e = e0[1] + de[1] * T, I = (e0[2] + de[2] * T) * RAD;
  const L = e0[3] + de[3] * T, peri = e0[4] + de[4] * T, uzel = e0[5] + de[5] * T;
  const w = (peri - uzel) * RAD, O = uzel * RAD;
  const M = norm180(L - peri) * RAD;
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 8; i++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I);
  return [
    (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    (sw * sI) * xp + (cw * sI) * yp,
  ];
}

// Posun jarního bodu od J2000 (obecná precese v délce), ve stupních.
const precese = (T) => 1.396971 * T + 0.0003086 * T * T;

// Tropická geocentrická délka Slunce (°).
function delkaSlunce(date) {
  const T = stoleti(date);
  const z = helio("zeme", T);
  return norm360(Math.atan2(-z[1], -z[0]) / RAD + precese(T) - 0.00569);
}

// Tropická geocentrická délka planety (°): "jupiter" | "saturn" | "uran".
function delkaPlanety(teleso, date) {
  const T = stoleti(date);
  const p = helio(teleso, T), z = helio("zeme", T);
  return norm360(Math.atan2(p[1] - z[1], p[0] - z[0]) / RAD + precese(T));
}

// Všechny okamžiky mezi od–do, kdy planeta projde danou délkou (včetně zpětných přechodů).
function prechody(teleso, cil, od, doKdy) {
  const KROK = 4 * DEN;
  const f = (t) => norm180(delkaPlanety(teleso, new Date(t)) - cil);
  const out = [];
  let t0 = od.getTime(), f0 = f(t0);
  for (let t1 = t0 + KROK; t1 <= doKdy.getTime() + KROK; t1 += KROK) {
    const f1 = f(t1);
    if (f0 === 0 || (f0 < 0) !== (f1 < 0)) {
      if (Math.abs(f0) < 40 && Math.abs(f1) < 40) {
        let a = t0, b = t1, fa = f0;
        for (let i = 0; i < 24; i++) {
          const m = (a + b) / 2, fm = f(m);
          if ((fa < 0) !== (fm < 0)) b = m; else { a = m; fa = fm; }
        }
        out.push((a + b) / 2);
      }
    }
    t0 = t1; f0 = f1;
  }
  return out;
}

// Přechody blízko sebe (smyčka zpětného chodu) spojí do jedné události { od, do }.
function shluky(casy, maxMezera) {
  const out = [];
  for (const t of casy.sort((x, y) => x - y)) {
    const posl = out[out.length - 1];
    if (posl && t - posl.do <= maxMezera) posl.do = t;
    else out.push({ od: t, do: t });
  }
  return out;
}

const VYZNAM = {
  jupiterNavrat: "Jupiterův návrat — otevření, růst, nové příležitosti a víra",
  saturnKvadrat1: "Saturnův kvadrát — první zkouška samostatnosti a vlastních hranic",
  saturnOpozice1: "Saturnova opozice — vymezení vůči autoritám, hledání vlastního směru",
  saturnKvadrat2: "Saturnův kvadrát — volba vlastní cesty, vstup do dospělosti",
  saturnNavrat1: "Saturnův návrat — dospělost duše, převzetí vlastní autority a zodpovědnosti",
  saturnKvadrat3: "Saturnův kvadrát — konsolidace, prověření základů",
  saturnOpozice2: "Saturnova opozice — tlak na pravdivost struktur, uvolnění toho, co dosloužilo",
  saturnKvadrat4: "Saturnův kvadrát — restrukturalizace ze zralosti",
  saturnNavrat2: "Druhý Saturnův návrat — zralost, bilance, nová životní etapa",
  saturnKvadrat5: "Saturnův kvadrát — zjednodušení, soustředění na podstatné",
  saturnOpozice3: "Saturnova opozice — sklizeň životního díla, předávání zkušenosti",
  saturnKvadrat6: "Saturnův kvadrát — smíření, uzavírání kruhů",
  saturnNavrat3: "Třetí Saturnův návrat — moudrost stáří, dovršení",
  uranKvadrat1: "Uranův kvadrát — probuzení vlastní jedinečnosti, touha po svobodě",
  uranOpozice: "Uranova opozice — probuzení středu života, touha po autenticitě a svobodě",
  uranKvadrat2: "Uranův kvadrát — osvobození od rolí, nový prostor pro sebe",
  uranNavrat: "Uranův návrat — dovršený životní kruh, svoboda ducha",
};

// Všechny velké cykly člověka od narození do `doKdy` se skutečnými daty.
// → [{ klic, popis, od: Date, do: Date, vekOd, vekDo }]
function zivotniCykly(narozeni, doKdy) {
  const ROK = 365.2422 * DEN;
  const t0 = narozeni.getTime();
  const vek = (t) => (t - t0) / ROK;
  const udalosti = [];
  const pridej = (klic, s) => udalosti.push({
    klic, popis: VYZNAM[klic], od: new Date(s.od), do: new Date(s.do),
    vekOd: vek(s.od), vekDo: vek(s.do),
  });

  // Jupiter — návraty po ~11,9 roku
  const j0 = delkaPlanety("jupiter", narozeni);
  for (const s of shluky(prechody("jupiter", j0, narozeni, doKdy), 420 * DEN)) {
    if (vek(s.od) > 6) pridej("jupiterNavrat", s);
  }

  // Saturn — čtvrtiny cyklu po ~7,4 roku
  const s0 = delkaPlanety("saturn", narozeni);
  for (let q = 0; q < 4; q++) {
    for (const s of shluky(prechody("saturn", norm360(s0 + 90 * q), narozeni, doKdy), 450 * DEN)) {
      const n = Math.round(vek((s.od + s.do) / 2) / 7.365);   // pořadí čtvrtiny od narození
      if (n < 1 || n % 4 !== q) continue;
      const kolo = Math.floor(n / 4);
      const klic = q === 0 ? `saturnNavrat${kolo}`
        : q === 2 ? `saturnOpozice${kolo + 1}`
        : `saturnKvadrat${kolo * 2 + (q === 1 ? 1 : 2)}`;
      if (VYZNAM[klic]) pridej(klic, s);
    }
  }

  // Uran — čtvrtiny cyklu (~21, ~42, ~63, ~84 let; skutečný věk se podle ročníku liší o roky)
  const u0 = delkaPlanety("uran", narozeni);
  const uKlice = [null, "uranKvadrat1", "uranOpozice", "uranKvadrat2"];
  for (let q = 1; q < 4; q++) {
    for (const s of shluky(prechody("uran", norm360(u0 + 90 * q), narozeni, doKdy), 700 * DEN)) pridej(uKlice[q], s);
  }
  for (const s of shluky(prechody("uran", u0, narozeni, doKdy), 700 * DEN)) {
    if (vek(s.od) > 70) pridej("uranNavrat", s);
  }

  return udalosti.sort((a, b) => a.od - b.od);
}

const mesicRok = (d) => `${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
function obdobi(u) {
  const a = mesicRok(u.od), b = mesicRok(u.do);
  return a === b ? a : `${a}–${b}`;
}

// Řádky pro prompt: co je právě aktivní (půl roku kolem přesných průchodů), co se blíží (do 4 let)
// a co nedávno proběhlo (do 4 let).
// Chironův návrat zůstává vázaný na věk (kolem 50 let).
function aktivniCykly(narozeni, ted = new Date()) {
  const ROK = 365.2422 * DEN;
  const now = ted.getTime();
  const vekTed = (now - narozeni.getTime()) / ROK;
  const radky = [];
  for (const u of zivotniCykly(narozeni, new Date(now + 4.5 * ROK))) {
    const od = u.od.getTime(), dok = u.do.getTime();
    const vek = Math.round((u.vekOd + u.vekDo) / 2);
    const kdy = `přesný průchod ${obdobi(u)}, věk ${vek}`;
    if (now >= od - ROK / 2 && now <= dok + ROK / 2) radky.push({ t: od, text: `PRÁVĚ TEĎ (${kdy}): ${u.popis}` });
    else if (od > now && od - now <= 4 * ROK) radky.push({ t: od, text: `BLÍŽÍ SE (${kdy}): ${u.popis}` });
    else if (dok < now && now - dok <= 4 * ROK) radky.push({ t: od, text: `NEDÁVNO PROŠLO (${kdy}): ${u.popis}` });
  }
  const chiron = "Chironův návrat — integrace nejhlubšího zranění v léčivý dar";
  const tCh = narozeni.getTime() + 50.4 * ROK;
  if (Math.abs(vekTed - 50.4) <= 1.5) radky.push({ t: tCh, text: `PRÁVĚ TEĎ (kolem 50 let): ${chiron}` });
  else if (vekTed < 50.4 && 50.4 - vekTed <= 4) radky.push({ t: tCh, text: `BLÍŽÍ SE (kolem 50 let): ${chiron}` });
  else if (vekTed > 50.4 && vekTed - 50.4 <= 4) radky.push({ t: tCh, text: `NEDÁVNO PROŠLO (kolem 50 let): ${chiron}` });

  return radky.sort((a, b) => a.t - b.t).map((r) => r.text);
}

module.exports = { delkaSlunce, delkaPlanety, zivotniCykly, aktivniCykly };
