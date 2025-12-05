function showTips() {
  const tips = [
    "Enter numbers only when prompted.",
    "For division answers, decimals are allowed (e.g. 0.33).",
    "You can cancel any prompt to end the game early.",
  ];

  let tipsContainer = document.getElementById("tips-container");
  if (!tipsContainer) {
    tipsContainer = document.createElement("div");
    tipsContainer.id = "tips-container";
    document.querySelector(".game-column").appendChild(tipsContainer);
  }

  tipsContainer.innerHTML = "";

  let tipList = document.createElement("ul");

  for (let i = 0; i < tips.length; i++) {
    let tipItem = document.createElement("li");
    tipItem.textContent = tips[i];
    tipList.appendChild(tipItem);
  }

  tipsContainer.appendChild(tipList);
}

let gameState = {
  operations: ["addition", "subtraction", "multiplication", "division"],
  score: 0,
  roundsPlayed: 0,
  totalRounds: 0,
  currentOperation: "",
  num1: 0,
  num2: 0,
  correctAnswer: 0,
  wincount: 0,
  losecount: 0,
  playerName: "",
  isReturningPlayer: false,
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("start-btn").addEventListener("click", startGame);
  document.getElementById("show-tips-btn").addEventListener("click", showTips);
  document
    .getElementById("start-rounds-btn")
    .addEventListener("click", beginRounds);
  document
    .getElementById("submit-numbers-btn")
    .addEventListener("click", submitNumbers);
  document
    .getElementById("submit-answer-btn")
    .addEventListener("click", submitAnswer);
  document
    .getElementById("next-round-btn")
    .addEventListener("click", nextRound);
  document.getElementById("end-game-btn").addEventListener("click", endGame);
  document
    .getElementById("play-again-btn")
    .addEventListener("click", playAgain);

  document.getElementById("rounds-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") beginRounds();
  });
  document.getElementById("num1-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") document.getElementById("num2-input").focus();
  });
  document.getElementById("num2-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") submitNumbers();
  });
  document.getElementById("answer-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") submitAnswer();
  });
});

function startGame() {
  
  document.getElementById("welcome-section").style.display = "none";
  document.getElementById("game-interface").style.display = "block";
  document.getElementById("rounds-selection").style.display = "block";
  const tipsContainer = document.getElementById("tips-container");
  if (tipsContainer) {
    tipsContainer.style.display = "none";
  }

  gameState.score = 0;
  gameState.roundsPlayed = 0;
  document.getElementById("playername-input").focus();
}

function beginRounds() {
  const playerNameInput = document.getElementById("playername-input");
  const roundsInput = document.getElementById("rounds-input");
  if (!gameState.isReturningPlayer && !playerNameInput.value.trim()) {
    document.getElementById("player-name").display = "block";
    playerNameInput.focus();
    return;
  }
  const totalRounds = parseInt(roundsInput.value);
  if (isNaN(totalRounds) || totalRounds < 1 || totalRounds > 5) {
    alert("Please enter a number between 1 and 5!");
    return;
  }
  if (!gameState.isReturningPlayer) {
    gameState.playerName = playerNameInput.value.trim();
    gameState.isReturningPlayer = true;
  }
  document.getElementById("playername-disp").textContent = gameState.playerName;
  document.getElementById("welcome-name").style.display = "block";

  document.getElementById("win-score").textContent = gameState.wincount;
  document.getElementById("lose-score").textContent = gameState.losecount;

  gameState.totalRounds = totalRounds;
  gameState.roundsPlayed = 0;
  gameState.score = 0;

  document.getElementById("rounds-selection").style.display = "none";
  document.getElementById("game-status").style.display = "block";

  document.getElementById("total-rounds").textContent = totalRounds;
  document.getElementById("current-round").textContent = 1;
  document.getElementById("current-score").textContent = 0;

  startNewRound();
}

function startNewRound() {
  let randomIndex = 0;
  for (let i = 0; i < 1; i++) {
    randomIndex = Math.floor(Math.random() * gameState.operations.length);
  }
  gameState.currentOperation = gameState.operations[randomIndex];

  document.getElementById("question-section").style.display = "block";
  document.getElementById("answer-section").style.display = "none";
  document.getElementById("result-section").style.display = "none";

  document.getElementById("num1-input").value = "";
  document.getElementById("num2-input").value = "";

  document.getElementById("num1-input").focus();
}

function submitNumbers() {
  const num1Input = document.getElementById("num1-input");
  const num2Input = document.getElementById("num2-input");

  const num1 = parseFloat(num1Input.value);
  const num2 = parseFloat(num2Input.value);
 
  gameState.num1 = num1;
  gameState.num2 = num2;

  if (gameState.currentOperation === "division" && num2 === 0) {
    alert(
      "Division by zero is not allowed. Please enter a different second number."
    );
    return;
  }

  if (gameState.currentOperation === "addition") {
    gameState.correctAnswer = num1 + num2;
  } else if (gameState.currentOperation === "subtraction") {
    gameState.correctAnswer = num1 - num2;
  } else if (gameState.currentOperation === "multiplication") {
    gameState.correctAnswer = num1 * num2;
  } else if (gameState.currentOperation === "division") {
    gameState.correctAnswer = num1 / num2;
  }

  document.getElementById("question-section").style.display = "none";
  document.getElementById("answer-section").style.display = "block";

  const opSymbol = {
    addition: "+",
    subtraction: "-",
    multiplication: "×",
    division: "÷",
  };

  document.getElementById("math-question").textContent = `What is ${num1} ${
    opSymbol[gameState.currentOperation]
  } ${num2}?`;

  document.getElementById("answer-input").value = "";
  document.getElementById("answer-input").focus();
}

function submitAnswer() {
  const answerInput = document.getElementById("answer-input");
  const userAnswer = parseFloat(answerInput.value);

  const isCorrect = Math.abs(userAnswer - gameState.correctAnswer) < 0.01;

  if (isCorrect) {
    gameState.score++;
    document.getElementById(
      "result-message"
    ).innerHTML = `Correct! Well done!<br>The answer was ${gameState.correctAnswer.toFixed(
      2
    )}`;
  } else {
    document.getElementById(
      "result-message"
    ).innerHTML = `Wrong! The correct answer was ${gameState.correctAnswer.toFixed(
      2
    )}`;
  }

  gameState.roundsPlayed++;

  document.getElementById("current-score").textContent = gameState.score;
  document.getElementById("win-score").textContent = gameState.wincount;
  document.getElementById("lose-score").textContent = gameState.losecount;

  document.getElementById("answer-section").style.display = "none";
  document.getElementById("result-section").style.display = "block";

  if (gameState.roundsPlayed >= gameState.totalRounds) {
    document.getElementById("next-round-btn").style.display = "none";
    document.getElementById("end-game-btn").textContent = "Show Final Results";
  } else {
    document.getElementById("next-round-btn").style.display = "inline-block";
  }
}

function nextRound() {
  document.getElementById("current-round").textContent =
    gameState.roundsPlayed + 1;

  startNewRound();
}

function endGame() {
  document.getElementById("result-section").style.display = "none";
  document.getElementById("game-status").style.display = "none";
  document.getElementById("final-result").style.display = "block";

  const winCondition = gameState.score > gameState.roundsPlayed / 2;

  let message;
  if (winCondition) {
    message = `Congrats! ${gameState.playerName} You Win!<br>You got ${gameState.score} out of ${gameState.roundsPlayed} correct!`;
    gameState.wincount++;
  } else {
    message = `Sorry, ${gameState.playerName} You Lose!<br>You got ${gameState.score} out of ${gameState.roundsPlayed} correct.`;
    gameState.losecount++;
  }

  if (winCondition) {
    $("#final-message")
      .hide()
      .html(message)
      .css({
        color: "green",
        transform: "scale(0)",
      })
      .show()
      .animate(
        {
          dummy: 1,
        },
        {
          duration: 800,
          step: function (now) {
            $(this).css("transform", "scale(" + now + ")");
          },
          easing: "swing",
        }
      );
  } else {
    $("#final-message")
      .hide()
      .html(message)
      .css({
        color: "red",
        transform: "scale(1)",
      })
      .fadeIn(1000);
  }
}

function playAgain() {
  document.getElementById("final-result").style.display = "none";
  document.getElementById("rounds-selection").style.display = "block";
  document.getElementById("game-status").style.display = "none";

  document.getElementById("player-name-label").style.display = "none";
  document.getElementById("player-name-group").style.display = "none";
  
  document.getElementById("rounds-input").value = "3";
  document.getElementById("rounds-input").focus();
}
