let humanScore = 0;
let computerScore = 0;

// Get computer's choice
const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  randomNumber = Math.floor(Math.random() * 3);
  pcChoice = choices[randomNumber];
  console.log(`Computer: ${pcChoice}`);
  return pcChoice;
}

// Get human choice
function getHumanChoice() {
  const userChoice = prompt('"Rock", "Paper", "Scissors": ').toLowerCase();
  console.log(`Player: ${userChoice}`);
  return userChoice;
}

// Play round
function playRound(humanChoice, computerChoice) {
  if (humanChoice === "rock" && computerChoice === "scissors") {
    humanScore++;
    console.log("You win! Rock beats Scissors");
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    computerScore++;
    console.log("You lose! Paper beats Rock!");
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++;
    console.log("You win! Paper beats rock!");
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    computerScore++;
    console.log("You lose! Scissors beats paper!");
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    humanScore++;
    console.log("You win! Scissors beats Paper!");
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    computerScore++;
    console.log("You lose! Scissors beats Paper!");
  } else if (humanChoice === computerChoice) {
    console.log("Tie!");
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
