/* SUBJECT SELECTION */
let selectedSubject = "math";
let questions = [];

/* GAME STATE */
let currentQuestion = 0;
let timeLeft = 15;
let timer;

/* CHARACTER POSITIONS */
let boyPosition = 5;
let dogPosition = 2;

/* ELEMENTS */
const questionEl = document.getElementById("question");
const timerEl = document.getElementById("timer");
const doorButtons = document.querySelectorAll(".door");
const boy = document.querySelector(".boy");
const dog = document.querySelector(".dog");

/* LOAD SUBJECT */
function loadSubject() {
  if (selectedSubject === "math") questions = mathQuestions;
  if (selectedSubject === "physics") questions = physicsQuestions;
  if (selectedSubject === "chemistry") questions = chemistryQuestions;
}

/* LOAD QUESTION */
function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  timerEl.innerText = timeLeft;

  const q = questions[currentQuestion];
  questionEl.innerText = q.question;

  doorButtons.forEach((btn, i) => {
    btn.innerText = q.options[i];
  });

  startTimer();
}

/* TIMER */
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;

    if (timeLeft === 0) {
      dogCatches();
    }
  }, 1000);
}

/* ANSWER CHECK */
function checkAnswer(index) {
  clearInterval(timer);

  if (index === questions[currentQuestion].answer) {
    boyRuns();
    currentQuestion++;

    if (currentQuestion >= questions.length) {
      alert("🎉 You escaped all dogs!");
      location.reload();
    } else {
      loadQuestion();
    }
  } else {
    dogCatches();
  }
}

/* BOY MOVES */
function boyRuns() {
  boyPosition += 8;
  boy.style.left = boyPosition + "%";
}

/* DOG MOVES */
function dogCatches() {
  dogPosition += 6;
  dog.style.left = dogPosition + "%";

  if (dogPosition >= boyPosition) {
    alert("🐕 Dog caught you! Game Over!");
    location.reload();
  } else {
    loadQuestion();
  }
}

/* START GAME */
loadSubject();
loadQuestion();
