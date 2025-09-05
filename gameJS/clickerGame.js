// Get references to all the HTML elements
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const startButton = document.getElementById("startButton");
const clickButton = document.getElementById("clickButton");
const statusMessageDiv = document.getElementById("statusMessage");
const finalScoreElement = document.getElementById("finalScore");
const restartButton = document.getElementById("restartButton");

// Game state variables
const GAME_DURATION = 10; // seconds
let score = 0;
let timeLeft = GAME_DURATION;
let timerInterval;

// Function to handle a click on the main game button
function handleButtonClick() {
  // Check if the game is active (time > 0)
  if (timeLeft > 0) {
    score++;
    scoreElement.textContent = score;
  }
}

// Function to update the timer
function updateTimer() {
  timeLeft--;
  timerElement.textContent = timeLeft;

  if (timeLeft <= 0) {
    endGame();
  }
}

// Function to start the game
function startGame() {
  // Reset game state
  score = 0;
  timeLeft = GAME_DURATION;
  scoreElement.textContent = score;
  timerElement.textContent = timeLeft;

  // Hide the start button and show the click button
  startButton.classList.add("hidden");
  clickButton.classList.remove("hidden");
  statusMessageDiv.classList.add("hidden");

  // Enable the button and update its text
  clickButton.disabled = false;
  clickButton.textContent = "Click Me!";

  // Start the timer countdown
  timerInterval = setInterval(updateTimer, 1000);
}

// Function to end the game
function endGame() {
  clearInterval(timerInterval); // Stop the timer
  clickButton.disabled = true; // Disable the button
  clickButton.textContent = "Time's Up!";

  // Display the final score and status message
  finalScoreElement.textContent = `Your final score is ${score}!`;
  statusMessageDiv.classList.remove("hidden");
}

// Add event listeners to the buttons
startButton.addEventListener("click", startGame);
clickButton.addEventListener("click", handleButtonClick);
restartButton.addEventListener("click", startGame);
