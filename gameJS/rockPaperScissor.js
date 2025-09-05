// Get elements from the DOM
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const resultMessageEl = document.getElementById("result-message");
const playerChoiceDisplayEl = document.getElementById("player-choice-display");
const computerChoiceDisplayEl = document.getElementById(
  "computer-choice-display"
);
const choiceBtns = document.querySelectorAll(".choice-btn");

// Initialize scores
let playerScore = 0;
let computerScore = 0;

// The game options
const options = ["rock", "paper", "scissors"];

/**
 * Determines the winner of the round.
 * @param {string} playerChoice The player's choice.
 * @param {string} computerChoice The computer's choice.
 * @returns {string} The result of the round ('win', 'lose', or 'tie').
 */
function determineWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "tie";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    return "win";
  } else {
    return "lose";
  }
}

/**
 * Updates the game state and displays the result.
 * @param {string} playerChoice The player's choice.
 */
function playGame(playerChoice) {
  // Get a random choice for the computer
  const computerChoice = options[Math.floor(Math.random() * options.length)];

  // Display the choices
  playerChoiceDisplayEl.textContent =
    playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1);
  computerChoiceDisplayEl.textContent =
    computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

  // Determine the winner and update the scores and message
  const result = determineWinner(playerChoice, computerChoice);

  if (result === "win") {
    playerScore++;
    resultMessageEl.textContent = "You Win!";
    resultMessageEl.classList.add("text-green-400");
    resultMessageEl.classList.remove("text-red-400", "text-gray-300");
  } else if (result === "lose") {
    computerScore++;
    resultMessageEl.textContent = "You Lose!";
    resultMessageEl.classList.add("text-red-400");
    resultMessageEl.classList.remove("text-green-400", "text-gray-300");
  } else {
    resultMessageEl.textContent = "It's a Tie!";
    resultMessageEl.classList.remove("text-green-400", "text-red-400");
    resultMessageEl.classList.add("text-gray-300");
  }

  // Update the score display
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
}

// Add event listeners to the buttons
choiceBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.id.replace("-btn", "");
    playGame(playerChoice);
  });
});
