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

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* A "shuffle bag": every phrase is used once before any phrase comes back,
   and a new round never starts with the phrase that ended the last one.
   The bag is kept in sessionStorage, so it carries on across sections in the
   same visit instead of starting over on every page. */
const _bagMemory = {};
function pickFresh(kind) {
  const arr = FeedbackBank[kind];
  const key = "ms-feedback-bag-" + kind;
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
  return GradeReactions.find((g) => fraction >= g.min);
}
