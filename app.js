// Get computer's choice
const choices = ["Rock", "Paper", "Scissors"];

function getComputerChoice() {
  randomNumber = Math.floor(Math.random() * 3);
  computerChoice = choices[randomNumber];
}
