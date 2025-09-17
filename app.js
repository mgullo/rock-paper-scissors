// Get computer's choice
const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  randomNumber = Math.floor(Math.random() * 3);
  computerChoice = choices[randomNumber];
  return computerChoice;
}

// Get human choice
function getHumanChoice() {
  const userChoice = prompt('"Rock", "Paper", "Scissors": ').toLowerCase();
  return userChoice;
}

let humanScore = 0;
let computerScore = 0;
