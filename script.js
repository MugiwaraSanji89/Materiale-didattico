const challenges = [
  { kind: "DECLINAZIONE", word: "puella, -ae", prompt: "Declina al genitivo singolare.", answers: ["puellae"], solution: "puellae", note: "Prima declinazione: il genitivo singolare termina in -ae." },
  { kind: "CONIUGAZIONE", word: "amare", prompt: "Coniuga alla 1ª persona plurale del presente indicativo.", answers: ["amamus", "amāmus"], solution: "amāmus", note: "Il tema ama- incontra la desinenza -mus: noi amiamo." },
  { kind: "DECLINAZIONE", word: "amicus, -i", prompt: "Declina al dativo plurale.", answers: ["amicis", "amīcīs"], solution: "amīcīs", note: "Seconda declinazione maschile: dativo plurale in -īs." },
  { kind: "CONIUGAZIONE", word: "monere", prompt: "Coniuga alla 3ª persona singolare dell'imperfetto indicativo.", answers: ["monebat", "monēbat"], solution: "monēbat", note: "L'imperfetto della II coniugazione usa il segnale -ēba-." },
  { kind: "DECLINAZIONE", word: "bellum, -i", prompt: "Declina all'accusativo plurale.", answers: ["bella"], solution: "bella", note: "Neutro della seconda: nominativo e accusativo plurale coincidono in -a." },
  { kind: "CONIUGAZIONE", word: "legere", prompt: "Coniuga alla 2ª persona singolare del futuro semplice.", answers: ["leges", "legēs"], solution: "legēs", note: "Nella III coniugazione il futuro presenta -ē- alla seconda persona singolare." },
  { kind: "DECLINAZIONE", word: "rex, regis", prompt: "Declina al genitivo plurale.", answers: ["regum", "rēgum"], solution: "rēgum", note: "Terza declinazione: il genitivo plurale di rex è rēgum." },
  { kind: "CONIUGAZIONE", word: "audire", prompt: "Coniuga alla 1ª persona singolare del perfetto indicativo.", answers: ["audivi", "audīvī"], solution: "audīvī", note: "Il perfetto di audio è regolare: tema audīv- + -ī." },
  { kind: "DECLINAZIONE", word: "manus, -us", prompt: "Declina all'ablativo singolare.", answers: ["manu", "manū"], solution: "manū", note: "Quarta declinazione: ablativo singolare in -ū." },
  { kind: "CONIUGAZIONE", word: "esse", prompt: "Coniuga alla 3ª persona plurale dell'imperfetto indicativo.", answers: ["erant"], solution: "erant", note: "Il verbo sum è irregolare: eram, eras, erat, erāmus, erātis, erant." },
  { kind: "DECLINAZIONE", word: "dies, diei", prompt: "Declina al dativo singolare.", answers: ["diei", "diēī", "dieī"], solution: "diēī", note: "Quinta declinazione: dativo e genitivo singolare in -ēī." },
  { kind: "CONIUGAZIONE", word: "capere", prompt: "Coniuga alla 1ª persona plurale del presente indicativo.", answers: ["capimus", "capīmus"], solution: "capīmus", note: "Capio è in -io: al presente plurale segue il modello di legere." },
  { kind: "DECLINAZIONE", word: "nomen, nominis", prompt: "Declina al nominativo plurale.", answers: ["nomina"], solution: "nomina", note: "Neutro della terza: nominativo e accusativo plurale in -a." },
  { kind: "CONIUGAZIONE", word: "videre", prompt: "Coniuga alla 2ª persona plurale del perfetto indicativo.", answers: ["vidistis", "vīdīstis"], solution: "vīdīstis", note: "Perfetto di video: vīdī, vīdistī, vīdit…" },
  { kind: "DECLINAZIONE", word: "civis, civis", prompt: "Declina all'accusativo singolare.", answers: ["civem", "cīvem"], solution: "cīvem", note: "I temi in -i della terza hanno accusativo singolare in -em." },
  { kind: "CONIUGAZIONE", word: "venire", prompt: "Coniuga alla 3ª persona plurale del futuro semplice.", answers: ["venient", "venient"], solution: "venient", note: "IV coniugazione: il futuro è veniam, veniēs, veniet, venient." },
  { kind: "DECLINAZIONE", word: "corpus, corporis", prompt: "Declina all'ablativo plurale.", answers: ["corporibus", "corpŏribus"], solution: "corporibus", note: "Terza declinazione neutra: ablativo plurale in -ibus." },
  { kind: "CONIUGAZIONE", word: "ferre", prompt: "Coniuga alla 1ª persona singolare del presente indicativo.", answers: ["fero", "ferō"], solution: "ferō", note: "Fero è irregolare: ferō, fers, fert, ferimus, fertis, ferunt." },
  { kind: "DECLINAZIONE", word: "res, rei", prompt: "Declina al genitivo plurale.", answers: ["rerum", "rērum"], solution: "rērum", note: "Quinta declinazione: il genitivo plurale termina in -ērum." },
  { kind: "CONIUGAZIONE", word: "posse", prompt: "Coniuga alla 2ª persona singolare dell'imperfetto indicativo.", answers: ["poteras", "poterās"], solution: "poterās", note: "Possum combina pot- con le forme di sum: poteram, poterās…" },
  { kind: "DECLINAZIONE", word: "mare, maris", prompt: "Declina al genitivo plurale.", answers: ["marium", "marĭum"], solution: "marium", note: "Neutro in -e della terza: genitivo plurale in -ium." },
  { kind: "CONIUGAZIONE", word: "facere", prompt: "Coniuga alla 3ª persona singolare del perfetto indicativo.", answers: ["fecit", "fēcit"], solution: "fēcit", note: "Il perfetto di facio è fēcī: una forma da tenere a mente." },
  { kind: "DECLINAZIONE", word: "domus, -us", prompt: "Declina al locativo singolare.", answers: ["domi", "domī"], solution: "domī", note: "Domus conserva il locativo: domī significa «a casa»." },
  { kind: "CONIUGAZIONE", word: "dare", prompt: "Coniuga alla 2ª persona plurale del futuro semplice.", answers: ["dabitis", "dabĭtis"], solution: "dabitis", note: "Nella I e II coniugazione il futuro usa -bi-: dabitis." }
];

const grid = document.querySelector("#calendarGrid");
const dialog = document.querySelector("#challengeDialog");
const answerForm = document.querySelector("#answerForm");
const answerInput = document.querySelector("#answerInput");
const feedback = document.querySelector("#feedback");
const answerCard = document.querySelector("#answerCard");
const completed = new Set(JSON.parse(localStorage.getItem("dies-latini-completed") || "[]"));
let activeDay = 1;
let exploreMode = false;

function isAdvent() {
  return new Date().getMonth() === 11;
}

function calendarDay() {
  const now = new Date();
  return isAdvent() ? Math.min(now.getDate(), 24) : 24;
}

function setTodayPill() {
  const pill = document.querySelector("#todayPill");
  if (exploreMode) {
    pill.innerHTML = '<span class="pulse" aria-hidden="true"></span><strong>Modalità esplora:</strong> tutte le caselle sono aperte';
  } else if (isAdvent()) {
    pill.innerHTML = `<span class="pulse" aria-hidden="true"></span>Oggi è il <strong>${calendarDay()} dicembre</strong> · inizia da qui`;
  } else {
    pill.innerHTML = '<span class="pulse" aria-hidden="true"></span><strong>Calendario completo:</strong> tutte le caselle sono aperte';
  }
}

function renderCalendar() {
  const available = exploreMode ? 24 : calendarDay();
  grid.innerHTML = challenges.map((challenge, index) => {
    const day = index + 1;
    const open = day <= available;
    const done = completed.has(day);
    return `<button class="door ${done ? "is-done" : ""} ${isAdvent() && day === calendarDay() && !exploreMode ? "is-current" : ""}" type="button" data-day="${day}" ${open ? "" : "disabled"} aria-label="Giorno ${day}${open ? ", apri sfida" : ", ancora chiuso"}">
      <span class="door-number">${day}</span>
      <span class="door-kind">${challenge.kind === "DECLINAZIONE" ? "DECLINA" : "CONIUGA"}</span>
      ${open ? (done ? '<span class="check" aria-hidden="true">✓</span>' : "") : '<span class="lock" aria-hidden="true">♢</span>'}
    </button>`;
  }).join("");
  document.querySelector("#completedCount").textContent = completed.size;
}

function normalise(value) {
  return value.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
}

function openChallenge(day) {
  activeDay = day;
  const item = challenges[day - 1];
  document.querySelector("#dialogDay").textContent = day;
  document.querySelector("#dialogType").textContent = item.kind;
  document.querySelector("#latinWord").textContent = item.word;
  document.querySelector("#challengePrompt").textContent = item.prompt;
  document.querySelector("#solution").textContent = item.solution;
  document.querySelector("#explanation").textContent = item.note;
  answerInput.value = "";
  feedback.textContent = "";
  feedback.className = "feedback";
  answerCard.hidden = true;
  document.querySelector("#revealButton").textContent = "Mostra la soluzione";
  document.querySelector("#nextButton").hidden = day === 24;
  dialog.showModal();
  setTimeout(() => answerInput.focus(), 120);
}

function revealAnswer() {
  answerCard.hidden = false;
  document.querySelector("#revealButton").textContent = "Soluzione mostrata";
  completed.add(activeDay);
  localStorage.setItem("dies-latini-completed", JSON.stringify([...completed]));
  renderCalendar();
}

grid.addEventListener("click", (event) => {
  const door = event.target.closest(".door");
  if (door && !door.disabled) openChallenge(Number(door.dataset.day));
});

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = challenges[activeDay - 1];
  const entry = normalise(answerInput.value);
  if (!entry) { feedback.textContent = "Prova a scrivere una forma prima di verificare."; feedback.className = "feedback not-yet"; return; }
  const correct = item.answers.some(answer => normalise(answer) === entry);
  if (correct) {
    feedback.textContent = "Esatto! Bene così. ✦";
    feedback.className = "feedback good";
    revealAnswer();
  } else {
    feedback.textContent = "Quasi: ripensa alla desinenza e prova ancora.";
    feedback.className = "feedback not-yet";
  }
});

document.querySelector("#revealButton").addEventListener("click", revealAnswer);
document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
document.querySelector("#nextButton").addEventListener("click", () => {
  const next = activeDay + 1;
  if (next <= (exploreMode ? 24 : calendarDay())) openChallenge(next);
  else dialog.close();
});
document.querySelector("#exploreSwitch").addEventListener("click", (event) => {
  exploreMode = !exploreMode;
  event.currentTarget.setAttribute("aria-pressed", exploreMode);
  setTodayPill();
  renderCalendar();
});

setTodayPill();
renderCalendar();
