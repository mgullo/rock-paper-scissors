// Get computer's choice
const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  randomNumber = Math.floor(Math.random() * 3);
  pcChoice = choices[randomNumber];
  return pcChoice;
}

// Scores
let humanScore = 0;
let computerScore = 0;
let results = "";

// Results Display
const resultsDiv = document.createElement("div");
const resultsDisplay = document.createElement("p");
const body = document.querySelector("body");
const scoresDisplayContainer = document.querySelector(
  "#scoresDisplayContainer"
);
resultsDiv.appendChild(resultsDisplay);
scoresDisplayContainer.prepend(resultsDiv);

function updateResultsDisplay() {
  resultsDisplay.textContent = results;
}

// Score Display
let playerScoreCounter = document.querySelector("#playerScoreCounter");
let computerScoreCounter = document.querySelector("#computerScoreCounter");

function updateScoreDisplay() {
  playerScoreCounter.textContent = humanScore;
  computerScoreCounter.textContent = computerScore;
}

// Play round
function playRound(humanChoice) {
  let computerChoice = getComputerChoice();

  if (humanChoice === "rock" && computerChoice === "scissors") {
    results = "You win! Rock beats Scissors";
    return humanScore++;
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    results = "You lose! Paper beats Rock!";
    return computerScore++;
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    results = "You win! Paper beats rock!";
    return humanScore++;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    results = "You lose! Scissors beats paper!";
    return computerScore++;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    results = "You win! Scissors beats Paper!";
    return humanScore++;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    results = "You lose! Scissors beats Paper!";
    return computerScore++;
  } else if (humanChoice === computerChoice) {
    results = "Tie!";
  }
}

// Get human choice
const rockButton = document.querySelector("#rock");
const scissorsButton = document.querySelector("#scissors");
const paperButton = document.querySelector("#paper");
const reset = document.querySelector("#reset");

rockButton.addEventListener("click", (e) => {
  humanChoice = e.target.value;
  if (humanScore < 5 && computerScore < 5) {
    playRound(humanChoice);
    updateResultsDisplay();
    updateScoreDisplay();
  } else if (humanScore === 5) {
    resultsDisplay.textContent = "YOU WIN!";
  } else if (computerScore === 5) {
    resultsDisplay.textContent = "YOU LOSE!";
  }
});

paperButton.addEventListener("click", (e) => {
  humanChoice = e.target.value;
  if (humanScore < 5 && computerScore < 5) {
    playRound(humanChoice);
    updateResultsDisplay();
    updateScoreDisplay();
  } else if (humanScore === 5) {
    resultsDisplay.textContent = "YOU WIN!";
  } else if (computerScore === 5) {
    resultsDisplay.textContent = "YOU LOSE!";
  }
});

scissorsButton.addEventListener("click", (e) => {
  humanChoice = e.target.value;
  if (humanScore < 5 && computerScore < 5) {
    playRound(humanChoice);
    updateResultsDisplay();
    updateScoreDisplay();
  } else if (humanScore === 5) {
    resultsDisplay.textContent = "YOU WIN!";
  } else if (computerScore === 5) {
    resultsDisplay.textContent = "YOU LOSE!";
  }
});

reset.addEventListener("click", () => {
  humanScore = 0;
  computerScore = 0;
  updateScoreDisplay();
  resultsDisplay.textContent = "";
});
