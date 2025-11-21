const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("next-btn");

const resultEl = document.getElementById("result");
const lastScoreEl = document.getElementById("last-score");
const restartBtn = document.getElementById("restart-btn");

let questions = [];
let currentIndex = 0;
let score = 0;

if (localStorage.getItem("lastScore")) {
  lastScoreEl.textContent = `Last Score: ${localStorage.getItem("lastScore")}`;
}

// START QUIZ
startBtn.addEventListener("click", async () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  score = 0;
  currentIndex = 0;

  await loadQuestions();
  showQuestion();
});

// RESTART QUIZ
restartBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

// FETCH QUESTION FROM API

async function loadQuestions() {
  const res = await fetch(
    "https://opentdb.com/api.php?amount=10&category=24&difficulty=hard&type=multiple"
  );
  const data = await res.json();

  questions = data.results.map((q) => {
    const allAnswers = [...q.incorrect_answers, q.correct_answer];

    return {
      question: q.question,
      answers: shuffle(allAnswers),
      correct: q.correct_answer,
    };
  });
}

// SHOW QUESTION
function showQuestion() {
  nextBtn.classList.add("hidden");

  const currentQuestion = questions[currentIndex];

  progressEl.textContent = `Question ${currentIndex + 1} of ${
    questions.length
  }`;

  questionEl.innerHTML = currentQuestion.question;

  answerEl.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const btn = document.createElement("button");
    btn.innerHTML = answer;
    btn.addEventListener("click", () => selectAnswer(answer));
    answerEl.appendChild(btn);
  });
}

// SELECT ANSWER
function selectAnswer(answer) {
  const currentQuestion = questions[currentIndex];

  const buttons = answerEl.querySelectorAll("button");

  buttons.forEach((btn) => {
    if (btn.innerHTML === currentQuestion.correct) {
      btn.style.background = " green";
    } else {
      btn.style.background = " red";
    }
    btn.disabled = true;
  });
  if (answer === currentQuestion.correct) score++;
  nextBtn.classList.remove("hidden");
}

// Next Question
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
});

function endQuiz() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  resultEl.textContent = `Your Score: ${score} / ${questions.length}`;

  localStorage.setItem("lastScore", score);
  lastScoreEl.textContent = `Last Score: ${score}`;
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}
