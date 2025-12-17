#!/usr/bin/env node

let timeLeft = 30; // seconds
let timerId;

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🎮 Trivia Game Starting...");

const questions = [
  {
    question: "What does CLI stand for?",
    options: [
      "Command Line Interface",
      "Computer Logic Input",
      "Code Language Interpreter",
    ],
    answer: 0,
  },
  {
    question: "Which JavaScript method runs code repeatedly at intervals?",
    options: ["setTimeout", "setInterval", "forEach"],
    answer: 1,
  },
  {
    question: "Which data structure stores multiple values?",
    options: ["String", "Array", "Boolean"],
    answer: 1,
  },
];

let currentQuestionIndex = 0;
let score = 0;

//console.log(questions.length);
function startGame() {
  console.log("🎮 Trivia Game Starting...");
  startTimer();
  askQuestion();
}



function askQuestion() {
  // Check if quiz is over
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const currentQuestion = questions[currentQuestionIndex];

  console.log(`\n📌 Question ${currentQuestionIndex + 1}`);
  console.log(currentQuestion.question);

  // Use array iteration (map)
  currentQuestion.options.map((option, index) => {
    console.log(`${index + 1}. ${option}`);
  });

  rl.question("Your answer (number): ", handleAnswer);
}

function handleAnswer(input) {
  const userAnswer = parseInt(input) - 1;
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (userAnswer === correctAnswer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log("❌ Incorrect!");
  }

  currentQuestionIndex++;
  askQuestion();
}

function endGame() {
  console.log("\n🏁 Game Over!");
  console.log(`📊 Your score: ${score}/${questions.length}`);

  if (score === questions.length) {
    console.log("🎉 Excellent job!");
  } else if (score > 0) {
    console.log("👍 Good effort!");
  } else {
    console.log("💡 Better luck next time!");
  }

  rl.close();
}

function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    process.stdout.write(`⏳ Time left: ${timeLeft}s\r`);

    if (timeLeft <= 0) {
      clearInterval(timerId);
      console.log("\n⏰ Time is up!");
      endGame();
    }
  }, 1000);
}

startGame();
