// Get computer's choice
const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  randomNumber = Math.floor(Math.random() * 3);
  pcChoice = choices[randomNumber];
  // console.log(`Computer: ${pcChoice}`);
  return pcChoice;
}

// Get human choice
function getHumanChoice() {
  const userChoice = prompt('"Rock", "Paper", "Scissors": ').toLowerCase();
  // console.log(`Player: ${userChoice}`);
  return userChoice;
}

////////// RESUME AT STEP 6 //////////

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let humanSelection = getHumanChoice();
  let computerSelection = getComputerChoice();
  console.log(`Player score: ${humanScore}\nComputer score: ${computerScore}`);

  // Play round
  function playRound(humanChoice, computerChoice) {
    console.log(`Player: ${humanSelection}\nComputer: ${computerSelection}`);

    if (humanChoice === "rock" && computerChoice === "scissors") {
      console.log("You win! Rock beats Scissors");
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      console.log("You lose! Paper beats Rock!");
      computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      console.log("You win! Paper beats rock!");
      humanScore++;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      console.log("You lose! Scissors beats paper!");
      computerScore++;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      console.log("You win! Scissors beats Paper!");
      humanScore++;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
      console.log("You lose! Scissors beats Paper!");
      computerScore++;
    } else if (humanChoice === computerChoice) {
      console.log("Tie!");
    }
    console.log(
      `Player score: ${humanScore}\nComputer score: ${computerScore}`
    );
    console.log(`******************************************`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(
      `Player score: ${humanScore}\nComputer score: ${computerScore}`
    );
  }

  for (let i = 0; i < 5; i++) {
    console.log(`**************** ROUND ${i} ****************`);
    playRound(humanSelection, computerSelection);
  }
}

playGame();
