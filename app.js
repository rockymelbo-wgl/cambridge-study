/* CamBright Study Hub — grade/subject navigation, quiz engine and flashcards. */

const GRADES = [4, 5, 6, 7, 8];
const SUBJECT_ORDER = ["english", "maths", "science", "global"];

const params = new URLSearchParams(location.search);
let state = {
  grade: GRADES.includes(Number(params.get("grade"))) ? Number(params.get("grade")) : 4,
  subject: SUBJECT_ORDER.includes(params.get("subject")) ? params.get("subject") : "maths",
  tab: "topics",
  quiz: null,
  cardIndex: 0
};

const $ = (id) => document.getElementById(id);

/* ----------  Pickers  ---------- */
function renderPickers() {
  $("grade-row").innerHTML = GRADES.map(g =>
    `<button class="chip ${g === state.grade ? "active" : ""}" data-grade="${g}">Grade ${g}</button>`
  ).join("");
  $("subject-row").innerHTML = SUBJECT_ORDER.map(s =>
    `<button class="chip ${s === state.subject ? "active" : ""}" data-subject="${s}">${SUBJECT_META[s].emoji} ${SUBJECT_META[s].name}</button>`
  ).join("");

  $("grade-row").querySelectorAll(".chip").forEach(b =>
    b.addEventListener("click", () => { state.grade = Number(b.dataset.grade); resetContent(); })
  );
  $("subject-row").querySelectorAll(".chip").forEach(b =>
    b.addEventListener("click", () => { state.subject = b.dataset.subject; resetContent(); })
  );
}

function resetContent() {
  state.quiz = null;
  state.cardIndex = 0;
  render();
  history.replaceState(null, "", `?grade=${state.grade}&subject=${state.subject}`);
}

/* ----------  Tabs  ---------- */
document.querySelectorAll(".tab").forEach(t =>
  t.addEventListener("click", () => {
    state.tab = t.dataset.tab;
    document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
    ["topics", "quiz", "cards"].forEach(p => { $(`panel-${p}`).hidden = p !== state.tab; });
  })
);

/* ----------  Header  ---------- */
function renderHeader() {
  const meta = SUBJECT_META[state.subject];
  $("subject-emoji").textContent = meta.emoji;
  $("subject-title").textContent = meta.name;
  $("subject-blurb").textContent = meta.blurb;
  $("stage-tag").textContent = CURRICULUM[state.grade].tier;
}

/* ----------  Topics  ---------- */
function renderTopics() {
  const data = CURRICULUM[state.grade].subjects[state.subject];
  $("panel-topics").innerHTML = `<div class="topic-grid">` + data.topics.map((tp, i) => `
    <div class="topic-card">
      <h4><span class="topic-num">${i + 1}</span>${tp.t}</h4>
      <p>${tp.d}</p>
    </div>`).join("") + `</div>`;
}

/* ----------  Quiz engine  ---------- */
function startQuiz() {
  const questions = CURRICULUM[state.grade].subjects[state.subject].quiz;
  state.quiz = { i: 0, score: 0, answered: false, questions };
  renderQuiz();
}

function renderQuiz() {
  const panel = $("panel-quiz");
  const data = CURRICULUM[state.grade].subjects[state.subject];

  if (!data.quiz || !data.quiz.length) {
    panel.innerHTML = `<div class="empty-note">No quiz for this subject yet — check the Topics and Flashcards tabs!</div>`;
    return;
  }

  if (!state.quiz) {
    panel.innerHTML = `
      <div class="quiz-card quiz-wrap" style="text-align:center;">
        <div style="font-size:2.6rem;margin-bottom:10px;">📝</div>
        <div class="q">Ready for the ${SUBJECT_META[state.subject].name} quiz?</div>
        <p style="color:var(--slate);margin-bottom:22px;">${data.quiz.length} questions · instant feedback · explanations for every answer</p>
        <button class="btn btn-primary" id="quiz-start">Start Quiz</button>
      </div>`;
    $("quiz-start").addEventListener("click", startQuiz);
    return;
  }

  const qz = state.quiz;

  if (qz.i >= qz.questions.length) {
    const pct = Math.round((qz.score / qz.questions.length) * 100);
    const msg = pct === 100 ? "Perfect score — outstanding! 🏆"
      : pct >= 75 ? "Great work — nearly there! 🌟"
      : pct >= 50 ? "Good effort — review the topics and try again. 💪"
      : "Keep going — flip through the flashcards, then retake the quiz. 📚";
    panel.innerHTML = `
      <div class="quiz-card quiz-wrap quiz-result" style="--pct:${pct}">
        <div class="score-ring" style="--pct:${pct}"><span>${pct}%</span></div>
        <h3>You scored ${qz.score} / ${qz.questions.length}</h3>
        <p>${msg}</p>
        <button class="btn btn-primary" id="quiz-retry">Try Again</button>
      </div>`;
    $("quiz-retry").addEventListener("click", startQuiz);
    return;
  }

  const q = qz.questions[qz.i];
  panel.innerHTML = `
    <div class="quiz-wrap">
      <div class="quiz-progress">
        <div class="track"><div class="fill" style="width:${(qz.i / qz.questions.length) * 100}%"></div></div>
        <span class="count">Question ${qz.i + 1} of ${qz.questions.length}</span>
      </div>
      <div class="quiz-card">
        <div class="q">${q.q}</div>
        ${q.o.map((opt, idx) => `<button class="option" data-idx="${idx}">${opt}</button>`).join("")}
        <div class="quiz-feedback" id="quiz-feedback"></div>
        <button class="btn btn-primary quiz-next" id="quiz-next" hidden>Next →</button>
      </div>
    </div>`;

  panel.querySelectorAll(".option").forEach(btn =>
    btn.addEventListener("click", () => {
      if (qz.answered) return;
      qz.answered = true;
      const chosen = Number(btn.dataset.idx);
      const fb = $("quiz-feedback");
      panel.querySelectorAll(".option").forEach(b => {
        b.disabled = true;
        if (Number(b.dataset.idx) === q.a) b.classList.add("correct");
      });
      if (chosen === q.a) {
        qz.score++;
        fb.className = "quiz-feedback good";
        fb.innerHTML = `✔ Correct!<div class="quiz-explain">${q.e}</div>`;
      } else {
        btn.classList.add("wrong");
        fb.className = "quiz-feedback bad";
        fb.innerHTML = `✘ Not quite.<div class="quiz-explain">${q.e}</div>`;
      }
      $("quiz-next").hidden = false;
    })
  );

  $("quiz-next").addEventListener("click", () => {
    qz.i++;
    qz.answered = false;
    renderQuiz();
  });
}

/* ----------  Flashcards  ---------- */
function renderCards() {
  const panel = $("panel-cards");
  const cards = CURRICULUM[state.grade].subjects[state.subject].cards;

  if (!cards || !cards.length) {
    panel.innerHTML = `<div class="empty-note">No flashcards for this subject yet — try the Quiz tab!</div>`;
    return;
  }

  if (state.cardIndex >= cards.length) state.cardIndex = 0;
  const card = cards[state.cardIndex];

  panel.innerHTML = `
    <div class="flash-wrap">
      <div class="flash-hint">Tap the card to flip it</div>
      <div class="flashcard" id="flashcard">
        <div class="flash-inner">
          <div class="flash-face flash-front">${card.f}</div>
          <div class="flash-face flash-back">${card.b}</div>
        </div>
      </div>
      <div class="flash-controls">
        <button class="btn btn-ghost btn-sm" id="card-prev">← Previous</button>
        <span class="flash-count">${state.cardIndex + 1} / ${cards.length}</span>
        <button class="btn btn-primary btn-sm" id="card-next">Next →</button>
      </div>
    </div>`;

  $("flashcard").addEventListener("click", () => $("flashcard").classList.toggle("flipped"));
  $("card-prev").addEventListener("click", () => {
    state.cardIndex = (state.cardIndex - 1 + cards.length) % cards.length;
    renderCards();
  });
  $("card-next").addEventListener("click", () => {
    state.cardIndex = (state.cardIndex + 1) % cards.length;
    renderCards();
  });
}

/* ----------  Render all  ---------- */
function render() {
  renderPickers();
  renderHeader();
  renderTopics();
  renderQuiz();
  renderCards();
}

render();
