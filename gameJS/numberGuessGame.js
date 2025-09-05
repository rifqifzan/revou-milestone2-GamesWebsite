// Game variables
let secretNumber;
let attemptsLeft;
const maxAttempts = 10;

// Get DOM elements
const guessInput = document.getElementById("guessInput");
const checkButton = document.getElementById("checkButton");
const resetButton = document.getElementById("resetButton");
const attemptsCountSpan = document.getElementById("attemptsCount");
const hintDiv = document.getElementById("hint");
const messageModal = document.getElementById("messageModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalResetBtn = document.getElementById("modalResetBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

/*   * Initializes the game     */
function startGame() {
  // Generate a random number between 1 and 100
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = maxAttempts;

  // Update the UI
  attemptsCountSpan.textContent = attemptsLeft;
  hintDiv.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  checkButton.disabled = false;
  checkButton.classList.remove("hidden");
  resetButton.classList.add("hidden");
}

function showModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  messageModal.classList.remove("hidden");
}

function closeModal() {
  messageModal.classList.add("hidden");
}

function checkGuess() {
  // Get the user's guess and validate it
  const userGuess = parseInt(guessInput.value, 10);
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    hintDiv.textContent = "Please enter a valid number between 1 and 100.";
    return;
  }

  attemptsLeft--;
  attemptsCountSpan.textContent = attemptsLeft;

  if (userGuess === secretNumber) {
    // Correct guess
    hintDiv.textContent = "Congratulations! You guessed the correct number!";
    hintDiv.classList.add("text-green-600");
    endGame(true);
  } else if (attemptsLeft === 0) {
    // Out of attempts
    hintDiv.textContent = "You have no attempts left. The game is over!";
    hintDiv.classList.add("text-red-600");
    endGame(false);
  } else if (userGuess < secretNumber) {
    // Guess is too low
    hintDiv.textContent = "Too low!";
    hintDiv.classList.remove("text-green-600", "text-red-600");
    hintDiv.classList.add("text-blue-600");
  } else {
    // Guess is too high
    hintDiv.textContent = "Too high!";
    hintDiv.classList.remove("text-green-600", "text-red-600");
    hintDiv.classList.add("text-blue-600");
  }
  guessInput.value = ""; // Clear the input field for the next guess
}

function endGame(hasWon) {
  guessInput.disabled = true;
  checkButton.disabled = true;
  checkButton.classList.add("hidden");
  resetButton.classList.remove("hidden");

  if (hasWon) {
    showModal(
      "You Win!",
      `You guessed the number ${secretNumber} with ${
        maxAttempts - attemptsLeft
      } attempts left!`
    );
  } else {
    showModal("Game Over!", `The correct number was ${secretNumber}.`);
  }
}

// Add event listeners
checkButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", startGame);
modalResetBtn.addEventListener("click", () => {
  closeModal();
  startGame();
});
closeModalBtn.addEventListener("click", closeModal);

// Allow pressing 'Enter' to check guess
guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkGuess();
  }
});

// Start the game when the page loads
document.addEventListener("DOMContentLoaded", startGame);
