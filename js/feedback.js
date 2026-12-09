/* Meaningful Spanish — FeedbackBank + shake/confetti effects */

const FeedbackBank = {
  correct: [
    "¡Órale! Nailed it.",
    "Correcto. Your Spanish professor is shedding a single proud tear.",
    "Yes! That's the one. Put it on your resume.",
    "Perfecto. You out-conjugated your 8 a.m. self.",
    "That's right — go treat yourself to a Takis break.",
    "¡Exacto! You're built different (grammatically speaking).",
    "Correct. The group project could never.",
    "Boom. Even your 2 a.m. brain got that one.",
    "Sí señor/señora. That's textbook — the good kind.",
    "Nailed it. Somewhere, a Spanish 101 syllabus is smiling.",
    "Correcto. You didn't even need the extra credit for that one.",
    "¡Bien hecho! That answer had main character energy.",
    "¡Eso! Your future study-abroad self says gracias.",
    "Correct. Screenshot this for the group chat.",
    "¡Qué crack! That was clean.",
    "Right answer. Your abuela would brag about this.",
    "Correcto. No notes.",
    "¡Así se hace! That's how it's done.",
    "Yes! Accent marks fear you now.",
    "Correct. Your brain just leveled up.",
    "¡Brutal! In the good way.",
    "Nailed it — no translator app required.",
    "Correct. Add it to the highlight reel.",
    "¡Muy bien! Real ones conjugate.",
    "That's it. Professor-approved, no curve needed.",
    "¡Excelente! Somewhere a verb chart is applauding.",
    "Correct. You understood the assignment.",
    "Right on. 10/10, would conjugate again.",
    "¡Chévere! Correct and stylish.",
    "Yes! Your brain cells are throwing a little fiesta.",
    "Correct. That answer could teach a TA.",
    "Correct! Main quest progress: +1.",
    "¡Perfecto! Not even a little bit sus.",
    "Correct. You're on a roll — don't look down.",
    "¡Bravo! Standing ovation from the back row.",
    "Yes! Clean, crisp, correct.",
    "Correct. That's the energy finals week needs.",
    "¡Lo lograste! You made it look easy.",
    "Correct. Spanish brain: activated.",
    "¡Toma! Another one for the win column.",
  ],
  incorrect: [
    "Not quite. The family group chat still believes in you.",
    "Nope — but an A for confidence.",
    "Not quite. The verb tense police have been notified.",
    "That's a swing and a miss. Dust off and retry.",
    "Close, but no Takis for you yet.",
    "Not quite. Even your roommate's cat is rooting for you.",
    "Not it — but at least you committed to the bit.",
    "Not quite the answer, but right vibes. Try again.",
    "Nope. That one belongs in the group chat, not the quiz.",
    "Not quite — this is your villain origin story, not your final answer.",
    "Missed it. Breathe. Hydrate. Retry.",
    "Incorrecto — but the semester isn't over yet.",
    "Not quite. Even native speakers have off days.",
    "Oof. Plot twist: that wasn't it.",
    "Nope — but mistakes are just data. Try again.",
    "Almost! Spanish said «hoy no».",
    "Not this time. Read the explanation, then run it back.",
    "Incorrecto. The answer is hiding in plain sight.",
    "Not quite — your brain was still buffering.",
    "So close the verb could feel it. Try again.",
    "Nope. Even Cervantes needed a second draft.",
    "Not it. But you're closer than you think.",
    "Not that door — the right one's right next to it.",
    "Incorrecto — and that's exactly how learning works.",
    "Not quite. Shake it off and go again.",
    "Hmm, not that one. The explanation below has the answer.",
    "Plot hole detected. Give it another shot.",
    "Nope — endings and accents are sneaky like that.",
    "Missed it, but you're still the main character.",
    "That one got away. Reel it back in.",
    "Ay, no. But hey — now you know.",
    "Not this one. Your future self says try again.",
    "Not quite — but bold. We respect bold.",
    "Not quite. Learn the rule, come back stronger.",
    "Nope. That answer is giving «I skimmed the reading».",
    "Close, but the grammar gods want a redo.",
    "Not it. Every expert was once a beginner.",
    "Incorrecto. Deep breath, one more try.",
    "Not quite — even the textbook had a second edition.",
    "Nope. Consider this a free practice round.",
  ],
};

/* Spanish feedback for the upper courses (SPN 2200, 2201, 3234, 3300).
   1120C and 1121C keep the English lists above. */
const FeedbackBankES = {
  correct: [
    "¡Eso es! Lo clavaste.",
    "¡Correcto! Tu profe está llorando de orgullo.",
    "¡Perfecto! Ponlo en tu currículum.",
    "¡Exacto! Ni lo pensaste dos veces.",
    "¡Bien hecho! Esa respuesta tiene energía de protagonista.",
    "¡Correcto! Tu yo de las ocho de la mañana no podría.",
    "¡Qué crack! Limpio y sin errores.",
    "¡Así se hace!",
    "¡Correcto! Tu abuela estaría presumiendo de ti.",
    "¡Perfecto! Sin comentarios.",
    "¡Bravo! Aplausos desde la última fila.",
    "¡Correcto! Las tildes ya te tienen miedo.",
    "¡Muy bien! Tu cerebro subió de nivel.",
    "¡Brutal! En el buen sentido.",
    "¡Correcto! Captura de pantalla para el chat del grupo.",
    "¡Excelente! Un diez de diez.",
    "¡Eso! Tu yo del futuro, de intercambio en el extranjero, te da las gracias.",
    "¡Correcto! Entendiste la tarea.",
    "¡Chévere! Correcto y con estilo.",
    "¡Correcto! Misión principal: +1.",
    "¡Toma ya! Otra más para la colección.",
    "¡Correcto! Así se habla.",
    "¡Lo lograste! Y lo hiciste parecer fácil.",
    "¡Perfecto! Ni el diccionario lo habría dicho mejor.",
    "¡Correcto! Vas con todo; no mires abajo.",
    "¡Muy bien! Tus neuronas están de fiesta.",
    "¡Correcto! Hasta el subjuntivo te respeta.",
    "¡Impecable! Ni una coma fuera de lugar.",
    "¡Correcto! Esa respuesta merece un trofeo.",
    "¡Genial! Tu español está que arde.",
    "¡Correcto! Pura calidad.",
    "¡Bien! Eso fue de manual, del bueno.",
    "¡Correcto! El grupo de estudio te necesita.",
    "¡Respuesta de libro! Y del libro bueno.",
    "¡Correcto! Hoy te ganaste un descanso con snacks.",
    "¡Perfecto! El examen final ya está temblando.",
    "¡Correcto! Hablas como si llevaras años.",
    "¡Olé! Eso estuvo fino.",
    "¡Correcto! Nivel: experto en potencia.",
    "¡Bien hecho! Sigue así.",
  ],
  incorrect: [
    "Casi. Inténtalo otra vez.",
    "No exactamente, pero te damos un diez en confianza.",
    "Uy, por poco. Respira y vuelve a intentarlo.",
    "No es esa, pero vas por buen camino.",
    "Casi, casi. El verbo lo sintió.",
    "No exactamente. Lee la explicación y dale otra vez.",
    "Esta vez no, pero los errores también enseñan.",
    "Uy, giro inesperado: no era esa.",
    "Todavía no, pero con buena onda. Otra vez.",
    "Por poco. Hasta Cervantes necesitó un segundo borrador.",
    "Casi. Estás más cerca de lo que crees.",
    "No era esa puerta; la correcta está justo al lado.",
    "Todavía no. Así se aprende.",
    "Esta no, pero con valentía. Respetamos la valentía.",
    "Uy. Sacúdetelo y vuelve a intentarlo.",
    "Mmm, no es esa. La respuesta está en la explicación de abajo.",
    "Casi. Las terminaciones y las tildes son traicioneras.",
    "Se te escapó esta. ¡A pescarla otra vez!",
    "Ay, no. Pero ahora ya lo sabes.",
    "Todavía no. Tu yo del futuro dice: inténtalo otra vez.",
    "Casi. Aprende la regla y vuelve más fuerte.",
    "No exactamente; esa respuesta huele a «solo leí el resumen».",
    "Por poco. Los dioses de la gramática piden otra ronda.",
    "No es esa. Todo experto fue principiante alguna vez.",
    "Casi. Respira hondo, una vez más.",
    "Esta no. Considéralo una ronda de práctica gratis.",
    "Uy, tu cerebro todavía estaba cargando.",
    "Casi. Hasta los hablantes nativos tienen días así.",
    "Todavía no, pero el semestre no ha terminado.",
    "Por poco. Bebe agua y vuelve a intentarlo.",
    "Esta vez no. Mañana la clavas.",
    "Mmm, casi. El esfuerzo cuenta.",
    "Casi. El chat de la familia sigue creyendo en ti.",
    "No exactamente. Hasta el gato de tu compañero de cuarto te apoya.",
    "Uy, no. Pero la confianza, impecable.",
    "Casi. Una más y te sale.",
    "Esta no. Error detectado, aprendizaje desbloqueado.",
    "Por poco. Vuelve a leer la pregunta con calma.",
    "No es esa, pero no pasa nada. ¡Otra vez!",
    "Casi. Este es el comienzo de tu historia de superación.",
  ],
};

const GradeReactionsES = [
  { min: 0.9, grade: "A+", msg: "Impecable. Podrías dar esta sección tú." },
  { min: 0.75, grade: "A-", msg: "Muy sólido. Esa nota va directo al refrigerador." },
  { min: 0.6, grade: "B", msg: "Buen trabajo. Un poco más de repaso y lo dominas." },
  { min: 0.4, grade: "C+", msg: "Progreso, no perfección. Repasa las que fallaste." },
  { min: 0, grade: "¡Ánimo!", msg: "Ronda difícil, pero para eso está el botón de repetir. Sin estrés." },
];

/* A section page says which course it belongs to in its back link
   (../index.html#spn2200). Those four courses get Spanish feedback. */
function feedbackInSpanish() {
  const link = document.querySelector(".back-link");
  const href = (link && link.getAttribute("href")) || "";
  return /#spn(2200|2201|3234|3300)\b/.test(href);
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* A "shuffle bag": every phrase is used once before any phrase comes back,
   and a new round never starts with the phrase that ended the last one.
   The bag is kept in sessionStorage, so it carries on across sections in the
   same visit instead of starting over on every page. */
const _bagMemory = {};
function pickFresh(kind) {
  const es = feedbackInSpanish();
  const arr = (es ? FeedbackBankES : FeedbackBank)[kind];
  const key = "ms-feedback-bag-" + (es ? "es-" : "") + kind;
  kind = (es ? "es-" : "") + kind;
  let state = null;
  try { state = JSON.parse(sessionStorage.getItem(key)); } catch (e) { state = null; }
  if (!state) state = _bagMemory[kind] || { bag: [], last: -1 };
  let bag = (state.bag || []).filter((i) => Number.isInteger(i) && i >= 0 && i < arr.length);
  if (!bag.length) {
    bag = arr.map((_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (bag.length > 1 && bag[0] === state.last) bag.push(bag.shift());
  }
  const idx = bag.shift();
  const next = { bag, last: idx };
  _bagMemory[kind] = next;
  try { sessionStorage.setItem(key, JSON.stringify(next)); } catch (e) { /* private mode: memory only */ }
  return arr[idx];
}

/**
 * Show the feedback banner inside a container, with optional shake/confetti.
 * @param {HTMLElement} feedbackEl - element with class "feedback"
 * @param {boolean} isCorrect
 * @param {string} explanation
 * @param {HTMLElement} [shakeTarget] - element to apply the shake animation to
 */
function showFeedback(feedbackEl, isCorrect, explanation, shakeTarget) {
  feedbackEl.classList.remove("correct", "incorrect", "show");
  feedbackEl.classList.add("show", isCorrect ? "correct" : "incorrect");
  const msg = pickFresh(isCorrect ? "correct" : "incorrect");
  feedbackEl.innerHTML = `${msg}<span class="explain">${explanation}</span>`;

  if (isCorrect) {
    burstConfetti();
  } else if (shakeTarget) {
    shakeTarget.classList.remove("shake");
    // force reflow so the animation can retrigger on consecutive wrong answers
    void shakeTarget.offsetWidth;
    shakeTarget.classList.add("shake");
  }
}

function burstConfetti() {
  const colors = ["#ff5d5d", "#3d5af1", "#ffb703", "#1f9d55", "#d63f3f"];
  let overlay = document.querySelector(".confetti-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "confetti-overlay";
    document.body.appendChild(overlay);
  }
  const pieceCount = 18;
  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    const duration = 1.1 + Math.random() * 0.9;
    piece.style.animationDuration = duration + "s";
    piece.style.animationDelay = Math.random() * 0.15 + "s";
    overlay.appendChild(piece);
  }
  setTimeout(() => {
    overlay.innerHTML = "";
  }, 2200);
}

const GradeReactions = [
  { min: 0.9, grade: "A+", msg: "Straight vibes, no notes. You could teach this section." },
  { min: 0.75, grade: "A-", msg: "Very solid. That score can go straight on the fridge." },
  { min: 0.6, grade: "B", msg: "Good showing. A little more review and this is locked in." },
  { min: 0.4, grade: "C+", msg: "Progress, not perfection. Hit retry on the missed ones." },
  { min: 0, grade: "Bless your heart", msg: "Rough round — but that's what retry is for. No shade, no stress." },
];

function getGradeReaction(fraction) {
  return (feedbackInSpanish() ? GradeReactionsES : GradeReactions).find((g) => fraction >= g.min);
}
