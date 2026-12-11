// Astrologické a numerologické výpočty pro Mapu života.
//
// Slunce: skutečná poloha v okamžiku narození (bez známého času v poledne; padne-li přechod
//   znamení na den narození a čas chybí, uvede se přelom obou znamení).
// Ascendent: jen při známém čase narození a místě z tabulky měst; čas se převádí na UT
//   podle skutečné historie středoevropského (letního) času.
// Číslo životní cesty: stejný výpočet jako v Hvězdném kvízu, aby obě čtení uváděla totéž číslo.

const { delkaSlunce } = require("./efemeridy");

const ZOD = ["Beran","Býk","Blíženci","Rak","Lev","Panna","Váhy","Štír","Střelec","Kozoroh","Vodnář","Ryby"];
const ZOD_2P = ["Berana","Býka","Blíženců","Raka","Lva","Panny","Vah","Štíra","Střelce","Kozoroha","Vodnáře","Ryb"];
const znameni = (delka) => ZOD[Math.floor((((delka % 360) + 360) % 360) / 30)];

// Číslo životní cesty jako v kvízu: den + měsíc + rok, pak ciferný součet (11/22/33 zůstávají).
function calcLifePath(y, m, d) {
  let sum = String(d + m + y).split("").reduce((a, c) => a + Number(c), 0);
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = String(sum).split("").reduce((a, c) => a + Number(c), 0);
  }
  return sum;
}

// ── Tabulka měst ČR + SR (normalizovaný název → [lat, lon]) ──
const CITIES = {
  "praha": [50.08, 14.44], "brno": [49.20, 16.61], "ostrava": [49.82, 18.26],
  "plzen": [49.75, 13.38], "liberec": [50.77, 15.06], "olomouc": [49.59, 17.25],
  "ceske budejovice": [48.97, 14.47], "hradec kralove": [50.21, 15.83],
  "usti nad labem": [50.66, 14.03], "pardubice": [50.03, 15.78], "zlin": [49.23, 17.67],
  "havirov": [49.78, 18.44], "kladno": [50.14, 14.10], "most": [50.50, 13.64],
  "opava": [49.94, 17.90], "frydek-mistek": [49.68, 18.35], "frydek mistek": [49.68, 18.35],
  "karvina": [49.85, 18.55], "jihlava": [49.40, 15.59], "teplice": [50.64, 13.82],
  "decin": [50.78, 14.21], "chomutov": [50.46, 13.42], "karlovy vary": [50.23, 12.87],
  "jablonec nad nisou": [50.72, 15.17], "jablonec": [50.72, 15.17],
  "mlada boleslav": [50.41, 14.90], "prostejov": [49.47, 17.11], "prerov": [49.46, 17.45],
  "ceska lipa": [50.69, 14.54], "trebic": [49.21, 15.88], "trinec": [49.68, 18.67],
  "tabor": [49.41, 14.66], "znojmo": [48.86, 16.05], "pribram": [49.69, 14.01],
  "cheb": [50.08, 12.37], "kolin": [50.03, 15.20], "trutnov": [50.56, 15.91],
  "pisek": [49.31, 14.15], "orlova": [49.85, 18.43], "kromeriz": [49.30, 17.39],
  "vsetin": [49.34, 18.00], "sumperk": [49.97, 16.97], "uherske hradiste": [49.07, 17.46],
  "breclav": [48.76, 16.88], "hodonin": [48.85, 17.13], "litomerice": [50.53, 14.13],
  "novy jicin": [49.59, 18.01], "krnov": [50.09, 17.70], "litvinov": [50.60, 13.61],
  "sokolov": [50.18, 12.64], "havlickuv brod": [49.61, 15.58], "chrudim": [49.95, 15.80],
  "strakonice": [49.26, 13.90], "koprivnice": [49.60, 18.14], "zdar nad sazavou": [49.56, 15.94],
  "valasske mezirici": [49.47, 17.97], "klatovy": [49.40, 13.29], "beroun": [49.96, 14.07],
  "kutna hora": [49.95, 15.27], "blansko": [49.36, 16.64], "nachod": [50.42, 16.16],
  "jindrichuv hradec": [49.14, 15.00], "roznov pod radhostem": [49.46, 18.14], "roznov": [49.46, 18.14],
  "bohumin": [49.90, 18.36], "otrokovice": [49.21, 17.53], "zabreh": [49.88, 16.87],
  "melnik": [50.35, 14.47], "brandys nad labem": [50.19, 14.66], "hranice": [49.55, 17.73],
  "uhersky brod": [49.03, 17.65], "ricany": [49.99, 14.65], "dvur kralove": [50.43, 15.81],
  "slany": [50.23, 14.09], "bilina": [50.55, 13.78], "louny": [50.36, 13.80],
  "kadan": [50.38, 13.27], "ostrov": [50.31, 12.94], "benesov": [49.78, 14.69],
  "svitavy": [49.76, 16.47], "kralupy nad vltavou": [50.24, 14.31], "rakovnik": [50.10, 13.73],
  "vyskov": [49.28, 17.00], "cesky tesin": [49.75, 18.63], "kyjov": [49.01, 17.12],
  "pelhrimov": [49.43, 15.22], "jirkov": [50.50, 13.45], "duchcov": [50.60, 13.75],
  "nymburk": [50.19, 15.04], "marianske lazne": [49.96, 12.70], "as": [50.22, 12.19],
  "jicin": [50.44, 15.35], "rokycany": [49.74, 13.59], "ceska trebova": [49.90, 16.44],
  "usti nad orlici": [49.97, 16.39], "turnov": [50.59, 15.16], "vysoke myto": [49.95, 16.16],
  "holesov": [49.33, 17.58], "luhacovice": [49.10, 17.76], "boskovice": [49.49, 16.66],
  "vrchlabi": [50.63, 15.61], "policka": [49.71, 16.27], "humpolec": [49.54, 15.36],
  "susice": [49.23, 13.52], "domazlice": [49.44, 12.93], "tachov": [49.80, 12.63],
  "prachatice": [49.01, 14.00], "cesky krumlov": [48.81, 14.32], "veseli nad moravou": [48.95, 17.38],
  "valasske klobouky": [49.14, 18.01], "bystrice pod hostynem": [49.40, 17.67],
  "chotebor": [49.72, 15.67], "moravska trebova": [49.76, 16.66], "lanskroun": [49.91, 16.61],
  "hlucin": [49.90, 18.19], "bilovec": [49.76, 18.02], "frenstat": [49.55, 18.21],
  "kravare": [49.93, 18.00], "vitkov": [49.77, 17.75], "rychnov nad kneznou": [50.16, 16.27],
  "dobruska": [50.29, 16.16], "vamberk": [50.12, 16.29], "letohrad": [50.04, 16.50],
  // Slovensko
  "bratislava": [48.15, 17.11], "kosice": [48.72, 21.26], "presov": [49.00, 21.24],
  "zilina": [49.22, 18.74], "nitra": [48.31, 18.09], "banska bystrica": [48.74, 19.15],
  "trnava": [48.38, 17.59], "martin": [49.07, 18.92], "trencin": [48.89, 18.04],
  "poprad": [49.06, 20.30], "prievidza": [48.77, 18.62], "zvolen": [48.58, 19.13],
  "povazska bystrica": [49.12, 18.45], "michalovce": [48.76, 21.92], "nove zamky": [47.99, 18.16],
  "spisska nova ves": [48.94, 20.56], "komarno": [47.76, 18.13], "humenne": [48.94, 21.91],
  "levice": [48.22, 18.61], "bardejov": [49.29, 21.28], "ilava": [48.99, 18.24],
  "liptovsky mikulas": [49.08, 19.62], "ruzomberok": [49.08, 19.30], "piestany": [48.59, 17.83],
  "lucenec": [48.33, 19.67], "topolcany": [48.56, 18.17], "trebisov": [48.63, 21.72],
  "cadca": [49.44, 18.79], "dubnica nad vahom": [48.96, 18.17], "dubnica": [48.96, 18.17],
  "rimavska sobota": [48.38, 20.02], "partizanske": [48.63, 18.38], "sala": [48.15, 17.88],
  "vranov nad toplou": [48.89, 21.68], "hlohovec": [48.43, 17.80], "senec": [48.22, 17.40],
  "brezno": [48.80, 19.64], "snina": [48.99, 22.15], "senica": [48.68, 17.37],
  "dolny kubin": [49.21, 19.30], "pezinok": [48.29, 17.27], "malacky": [48.44, 17.02],
  "kezmarok": [49.14, 20.43], "stara lubovna": [49.30, 20.69], "galanta": [48.19, 17.73],
  "skalica": [48.85, 17.23], "myjava": [48.75, 17.57], "puchov": [49.12, 18.33],
  "banovce nad bebravou": [48.72, 18.26], "zlate moravce": [48.39, 18.40],
  "roznava": [48.66, 20.53], "detva": [48.56, 19.42], "sturovo": [47.80, 18.72],
  // ── doplněno 12/2026 ──
  "jesenik": [50.23, 17.20], "sternberk": [49.73, 17.30], "bruntal": [49.99, 17.46],
  "slavicin": [49.09, 17.87], "ivancice": [49.10, 16.38], "nove mesto na morave": [49.56, 16.07],
  "unicov": [49.77, 17.12], "litovel": [49.70, 17.08], "mohelnice": [49.78, 16.92],
  "rymarov": [49.93, 17.27], "odry": [49.66, 17.83], "fulnek": [49.71, 17.90],
  "studenka": [49.72, 18.08], "pribor": [49.64, 18.14], "frydlant nad ostravici": [49.59, 18.36],
  "frydlant": [50.92, 15.08], "jablunkov": [49.58, 18.76], "bystrice nad pernstejnem": [49.52, 16.26],
  "velke mezirici": [49.36, 16.01], "telc": [49.18, 15.45], "moravske budejovice": [49.05, 15.81],
  "namest nad oslavou": [49.21, 16.16], "tisnov": [49.35, 16.42], "kurim": [49.30, 16.53],
  "slavkov u brna": [49.15, 16.88], "bucovice": [49.15, 17.00], "hustopece": [48.94, 16.74],
  "mikulov": [48.81, 16.64], "straznice": [48.90, 17.32], "bzenec": [48.97, 17.27],
  "uhersky ostroh": [48.99, 17.39], "napajedla": [49.17, 17.51], "vizovice": [49.22, 17.85],
  "zubri": [49.47, 18.09], "karolinka": [49.35, 18.24], "bojkovice": [49.04, 17.81],
  "hulin": [49.32, 17.46], "chropyne": [49.36, 17.36], "kojetin": [49.35, 17.30],
  "lipnik nad becvou": [49.53, 17.59], "konice": [49.59, 16.89], "ostrov u macochy": [49.38, 16.76],
  "neratovice": [50.26, 14.52], "celakovice": [50.16, 14.75], "podebrady": [50.14, 15.12],
  "lysa nad labem": [50.20, 14.83], "caslav": [49.91, 15.39], "vlasim": [49.71, 14.90],
  "sedlcany": [49.66, 14.43], "dobris": [49.78, 14.17], "horovice": [49.84, 13.90],
  "roudnice nad labem": [50.43, 14.26], "lovosice": [50.52, 14.05], "zatec": [50.33, 13.55],
  "varnsdorf": [50.91, 14.62], "rumburk": [50.95, 14.56], "novy bor": [50.76, 14.56],
  "semily": [50.60, 15.34], "jilemnice": [50.61, 15.51], "nova paka": [50.49, 15.52],
  "horice": [50.37, 15.63], "jaromer": [50.36, 15.92], "broumov": [50.59, 16.33],
  "nove mesto nad metuji": [50.34, 16.15], "hlinsko": [49.76, 15.91], "litomysl": [49.87, 16.31],
  "svetla nad sazavou": [49.67, 15.40], "ledec nad sazavou": [49.70, 15.28], "pacov": [49.47, 15.00],
  "sobeslav": [49.26, 14.72], "trebon": [49.00, 14.77], "tyn nad vltavou": [49.22, 14.42],
  "vodnany": [49.15, 14.18], "vimperk": [49.05, 13.77], "horazdovice": [49.32, 13.70],
  "blatna": [49.42, 13.88], "nepomuk": [49.49, 13.58], "stribro": [49.75, 13.00],
  "nejdek": [50.32, 12.73], "kraslice": [50.33, 12.52], "chodov": [50.24, 12.75],
  "dacice": [49.08, 15.44], "milevsko": [49.45, 14.36], "kaplice": [48.74, 14.50],
  // Slovensko
  "nova bana": [48.42, 18.64], "ziar nad hronom": [48.59, 18.85], "banska stiavnica": [48.46, 18.90],
  "handlova": [48.73, 18.76], "bojnice": [48.78, 18.58], "nove mesto nad vahom": [48.76, 17.83],
  "stara tura": [48.78, 17.70], "holic": [48.81, 17.16], "sered": [48.29, 17.74],
  "dunajska streda": [47.99, 17.62], "velky krtis": [48.21, 19.35], "revuca": [48.68, 20.11],
  "svidnik": [49.31, 21.57], "stropkov": [49.20, 21.65], "sabinov": [49.10, 21.10],
  "levoca": [49.02, 20.59], "kysucke nove mesto": [49.30, 18.79], "bytca": [49.22, 18.56],
  "namestovo": [49.41, 19.48], "trstena": [49.36, 19.61], "tvrdosin": [49.33, 19.56],
  "turcianske teplice": [48.86, 18.86], "vrutky": [49.11, 18.92], "krupina": [48.35, 19.07],
  "filakovo": [48.27, 19.82], "moldava nad bodvou": [48.61, 21.00], "sobrance": [48.74, 22.18],
  "medzilaborce": [49.27, 21.90], "zarnovica": [48.48, 18.72], "kolarovo": [47.92, 18.00],
  "samorin": [48.03, 17.31], "stupava": [48.27, 17.03], "modra": [48.33, 17.31],
};

function normPlace(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Najde město jako celé slovo (slova) v místě narození; delší názvy mají přednost.
const CITY_KEYS = Object.keys(CITIES)
  .map((k) => ({ puvodni: k, hledat: normPlace(k) }))
  .sort((a, b) => b.hledat.length - a.hledat.length);
function resolvePlace(place) {
  const n = normPlace(place);
  if (!n) return null;
  const obal = " " + n + " ";
  for (const { puvodni, hledat } of CITY_KEYS) {
    if (obal.includes(" " + hledat + " ")) return { lat: CITIES[puvodni][0], lon: CITIES[puvodni][1], match: puvodni };
  }
  return null;
}

// ── Čas: místní čas v ČR/SR → UTC podle skutečné historie pásma (včetně letního času) ──
const FMT = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Prague", hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
});
function pasmoPosunMin(utcMs) {
  const p = Object.fromEntries(FMT.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  const mistni = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
  return Math.round((mistni - utcMs) / 60000);
}
// → { utc: Date, tzHodiny }
function mistniNaUtc(year, month, day, hour, minute) {
  const jakoUtc = Date.UTC(year, month - 1, day, hour, minute);
  let posun = pasmoPosunMin(jakoUtc - 3600000);
  posun = pasmoPosunMin(jakoUtc - posun * 60000);
  return { utc: new Date(jakoUtc - posun * 60000), tzHodiny: posun / 60 };
}

// Ascendent ve stupních ekliptikální délky (0–360).
function calcAscendantDeg(utc, lat, lon) {
  const dd = utc.getTime() / 86400000 + 2440587.5 - 2451545.0;
  const GMST = (((280.46061837 + 360.98564736629 * dd) % 360) + 360) % 360;
  const T = dd / 36525;
  const eps = (23.4392911 - 0.0130042 * T) * Math.PI / 180;
  const ramc = ((GMST + lon + 360) % 360) * Math.PI / 180;
  const phi = lat * Math.PI / 180;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
  return ((asc * 180 / Math.PI) % 360 + 360) % 360;
}

// Sestaví astro profil ze záznamu v results (birth_date "YYYY-MM-DD", birth_time "HH:MM" | null).
function buildAstro(result) {
  const bd = String(result.birth_date || "");
  const md = bd.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!md) return { ok: false, error: `Nečitelné datum narození: "${bd}"` };
  const year = +md[1], month = +md[2], day = +md[3];
  const kontrola = new Date(Date.UTC(year, month - 1, day));
  if (month < 1 || month > 12 || kontrola.getUTCMonth() !== month - 1 || kontrola.getUTCDate() !== day) {
    return { ok: false, error: `Neexistující datum narození: "${bd}"` };
  }

  const mt = String(result.birth_time || "").match(/^(\d{1,2}):(\d{2})/);
  const casZnamy = !!mt && +mt[1] < 24 && +mt[2] < 60;
  const { utc, tzHodiny } = casZnamy
    ? mistniNaUtc(year, month, day, +mt[1], +mt[2])
    : mistniNaUtc(year, month, day, 12, 0);

  // Slunce
  let sun = znameni(delkaSlunce(utc));
  let sunNaPrelomu = false;
  if (!casZnamy) {
    const rano = znameni(delkaSlunce(mistniNaUtc(year, month, day, 0, 0).utc));
    const vecer = znameni(delkaSlunce(mistniNaUtc(year, month, day, 23, 59).utc));
    if (rano !== vecer) {
      sunNaPrelomu = true;
      sun = `přelom ${ZOD_2P[ZOD.indexOf(rano)]} a ${ZOD_2P[ZOD.indexOf(vecer)]}`;
    }
  }

  const out = {
    ok: true,
    year, month, day,
    birthUTC: utc,          // okamžik narození (bez známého času místní poledne)
    casZnamy, tzHodiny,
    sun, sunNaPrelomu,
    lifePath: calcLifePath(year, month, day),
    ascendant: null, ascDeg: null, placeMatch: null,
  };

  const place = resolvePlace(result.birth_place);
  if (casZnamy && place) {
    const deg = calcAscendantDeg(utc, place.lat, place.lon);
    out.ascendant = znameni(deg);
    out.ascDeg = Math.round(deg * 10) / 10;
    out.placeMatch = place.match;
  }
  return out;
}

function calcAge(year, month, day, now = new Date()) {
  let a = now.getFullYear() - year;
  if (now.getMonth() + 1 < month || (now.getMonth() + 1 === month && now.getDate() < day)) a -= 1;
  return a;
}

module.exports = { buildAstro, calcAge, calcLifePath, resolvePlace, mistniNaUtc, calcAscendantDeg };
