import { quizQuestions } from "./questions.js";
const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-quiz-btn");
const questionText = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const progress = document.getElementById("progress");
const restartQuestion = document.getElementById("restart-quiz-btn");
const answersContainer = document.getElementById("answers-container");
const resultScreen = document.getElementById("result-screen");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const quizScreen = document.getElementById("quiz-screen");

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// QUIZ STATE VARS

let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = true;

// event listerners

startButton.addEventListener("click", stratQuiz);

restartQuestion.addEventListener("click", restratQuiz);

function stratQuiz() {
  console.log("start quiz");
  // reset vars
  score = 0;
  currentQuestionIndex = 0;
  scoreSpan.textContent = score;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  // reset state
  console.log("show question");
  answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progress.style.width = `${progressPercent}%`;
  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-button");

    // add answer information
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization chance
  console.log("select answer");
  if (answerDisabled) {
    return;
  }
  answerDisabled = true;
  const selectedButton = event.target;

  const isCorrect = selectedButton.dataset.correct === "true";
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    // checking if there are more questions or the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  console.log("show result");
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;
  if (percentage === 100) {
    resultMessage.textContent = `Perfect! You're a genius!`;
  } else if (percentage >= 80) {
    resultMessage.textContent = `Great job! You know your stuff!`;
  } else if (percentage >= 60) {
    resultMessage.textContent = `Good effort! Keep learning!`;
  } else if (percentage >= 40) {
    resultMessage.textContent = `Not bad! Try again to improve!`;
  } else {
    resultMessage.textContent = `Keep studying! You'll get better!`;
  }
}

function restratQuiz() {
  resultScreen.classList.remove("active");
  stratQuiz();
}
