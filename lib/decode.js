// Dekódování odpovědí z kvízu: indexy uložené v Supabase (results.answers)
// → čitelné dvojice otázka/odpověď pro prompt Mapy života.
//
// Vstup: answers = { phase1: [3,2,4,...], phase2: [0,1,...] }, groupResult = "Pleiades" apod.,
// completedAt = results.completed_at (podle něj se vybere znění 19. otázky).
//
// Dekódování je přísné: mapa vzniká jen z odpovědí, které přesně sedí na otázky.
// Jakýkoli nesoulad (počet odpovědí, index mimo rozsah) vrátí chybu a mapa čeká na ruční kontrolu.

const { QUESTIONS, Q19_ZMENA } = require("./questions");

function decodeAnswers(answers, groupResult, completedAt) {
  if (!answers || !Array.isArray(answers.phase1) || !Array.isArray(answers.phase2)) {
    return { ok: false, error: "Chybí uložené odpovědi (answers)." };
  }

  const group = QUESTIONS.phase2[groupResult];
  if (!group) {
    return { ok: false, error: `Neznámý hvězdný rod "${groupResult}" — nelze dekódovat fázi 2.` };
  }

  const dokonceno = completedAt ? new Date(completedAt) : null;
  if (!dokonceno || isNaN(dokonceno)) {
    return { ok: false, error: "Chybí datum dokončení kvízu (completed_at) — nelze určit znění otázek." };
  }

  let phase1Q = QUESTIONS.phase1;
  if (dokonceno < new Date(Q19_ZMENA)) {
    phase1Q = phase1Q.slice();
    phase1Q[18] = QUESTIONS.phase1_q19_puvodni;
  }

  const chyby = [];
  const dec = (questions, indices, label) => {
    if (indices.length !== questions.length) {
      chyby.push(`${label}: počet odpovědí (${indices.length}) nesedí na počet otázek (${questions.length}).`);
      return [];
    }
    return questions.map((q, i) => {
      const idx = indices[i];
      if (!Number.isInteger(idx) || q.options[idx] === undefined) {
        chyby.push(`${label} otázka ${i + 1}: index ${idx} mimo rozsah.`);
        return { q: q.text, a: "" };
      }
      return { q: q.text, a: q.options[idx] };
    });
  };

  const phase1 = dec(phase1Q, answers.phase1, "Fáze 1");
  const phase2 = dec(group.questions, answers.phase2, "Fáze 2");

  if (chyby.length) {
    return { ok: false, error: `Odpovědi nesedí na otázky kvízu: ${chyby.slice(0, 4).join(" ")}` };
  }

  return { ok: true, groupName: group.groupName, phase1, phase2, warnings: [] };
}

module.exports = { decodeAnswers };
