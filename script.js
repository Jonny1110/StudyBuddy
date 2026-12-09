const questionSets = {
  math: [
    {
      question: "What is the period of y = 6 cos(2x)?",
      answers: ["2π", "π", "4π", "6π"],
      correct: 1,
      explanation: "For y = A cos(Bx), the period is 2π / |B|. Here B = 2, so the period is 2π / 2 = π."
    },
    {
      question: "What is the amplitude of y = −4 sin(3x)?",
      answers: ["−4", "3", "4", "2π/3"],
      correct: 2,
      explanation: "Amplitude is the absolute value of the coefficient in front of sine or cosine: |−4| = 4."
    },
    {
      question: "What is the domain of y = arccos(x)?",
      answers: ["All real numbers", "x ≥ 0", "−1 ≤ x ≤ 1", "x ≤ 1"],
      correct: 2,
      explanation: "The input to arccos must be between −1 and 1, inclusive. That is the domain."
    },
    {
      question: "What is the vertical asymptote of f(x) = 1/(x − 2)?",
      answers: ["x = 0", "x = 2", "y = 2", "y = 0"],
      correct: 1,
      explanation: "A vertical asymptote occurs where the denominator is zero and does not cancel. x − 2 = 0, so x = 2."
    }
  ],
  java: [
    {
      question: "What does this print? int x = 5; System.out.println(x++);",
      answers: ["5", "6", "0", "It causes an error"],
      correct: 0,
      explanation: "Post-increment uses the current value in the expression first, then increases x. The printed value is 5."
    },
    {
      question: "Which loop checks its condition before each repetition?",
      answers: ["do-while only", "while", "Neither loop", "Both while and do-while"],
      correct: 1,
      explanation: "A while loop checks its condition before running the body. A do-while loop checks after the body."
    },
    {
      question: "Which data type stores true or false?",
      answers: ["int", "String", "boolean", "double"],
      correct: 2,
      explanation: "In Java, boolean is the primitive type with the values true and false."
    },
    {
      question: "What is the purpose of a while loop?",
      answers: ["To repeat while a condition is true", "To declare a class", "To store text", "To end a program"],
      correct: 0,
      explanation: "A while loop repeats its body as long as its condition evaluates to true."
    }
  ]
};

const topicSelect = document.getElementById("topic-select");
const scoreElement = document.getElementById("score");
const questionCount = document.getElementById("question-count");
const progressPercent = document.getElementById("progress-percent");
const progressTrack = document.getElementById("progress-track");
const progressFill = document.getElementById("progress-fill");
const questionTopic = document.getElementById("question-topic");
const questionText = document.getElementById("question-text");
const answerList = document.getElementById("answer-list");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const resetButton = document.getElementById("reset-button");

let currentTopic = topicSelect.value;
let currentIndex = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const questions = questionSets[currentTopic];
  const question = questions[currentIndex];
  const completed = currentIndex;
  const percent = Math.round((completed / questions.length) * 100);

  questionTopic.textContent = currentTopic === "math" ? "PRECALCULUS" : "JAVA BASICS";
  questionText.textContent = question.question;
  questionCount.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  progressPercent.textContent = `${percent}% complete`;
  progressFill.style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(percent));
  scoreElement.textContent = String(score);
  answerList.replaceChildren();
  feedback.hidden = true;
  feedback.textContent = "";
  feedback.className = "feedback";
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = currentIndex === questions.length - 1 ? "See results" : "Next question";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    answerList.appendChild(button);
  });
}

function chooseAnswer(selectedIndex) {
  if (answered) return;

  const question = questionSets[currentTopic][currentIndex];
  const buttons = [...answerList.querySelectorAll("button")];
  answered = true;

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    if (index === selectedIndex && selectedIndex !== question.correct) {
      button.classList.add("incorrect");
    }
  });

  if (selectedIndex === question.correct) {
    score += 1;
    feedback.textContent = `Correct! ${question.explanation}`;
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Not quite. ${question.explanation}`;
    feedback.classList.add("try-again");
  }

  feedback.hidden = false;
  scoreElement.textContent = String(score);
  nextButton.disabled = false;
}

function showResults() {
  const total = questionSets[currentTopic].length;
  const percent = Math.round((score / total) * 100);
  questionTopic.textContent = "QUIZ COMPLETE";
  questionText.textContent = `You scored ${score} out of ${total} (${percent}%).`;
  answerList.replaceChildren();
  feedback.textContent = percent === 100
    ? "Perfect score. Great work!"
    : "Review the explanations, then start over to practice again.";
  feedback.className = "feedback good";
  feedback.hidden = false;
  questionCount.textContent = `${total} of ${total} questions`;
  progressPercent.textContent = "100% complete";
  progressFill.style.width = "100%";
  progressTrack.setAttribute("aria-valuenow", "100");
  nextButton.disabled = true;
  nextButton.textContent = "Quiz complete";
}

function goToNextQuestion() {
  if (!answered) return;

  if (currentIndex === questionSets[currentTopic].length - 1) {
    showResults();
    return;
  }

  currentIndex += 1;
  renderQuestion();
}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
  renderQuestion();
}

topicSelect.addEventListener("change", () => {
  currentTopic = topicSelect.value;
  resetQuiz();
});

nextButton.addEventListener("click", goToNextQuestion);
resetButton.addEventListener("click", resetQuiz);

renderQuestion();
