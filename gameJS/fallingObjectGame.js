// --- Game Logic ---

// Get canvas and context
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Get UI elements
const scoreDisplay = document.getElementById("score");
const messageBox = document.getElementById("messageBox");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const startButton = document.getElementById("startButton");

// --- Game State Variables ---
let score = 0;
let isGameOver = false;
let isGameRunning = false;
let animationFrameId;

// --- Player ---
const player = {
  x: canvas.width / 2 - 25,
  y: canvas.height - 60,
  width: 50,
  height: 50,
  speed: 7,
  dx: 0, // Delta x, for movement
  color: "#34d399", // Emerald green
};

// --- Falling Objects ---
const objects = [];
const objectWidth = 30;
const objectHeight = 30;
const objectSpeed = 3;
const objectColors = ["#f87171", "#fbbf24", "#60a5fa", "#a78bfa"]; // Red, Amber, Blue, Purple
const spawnInterval = 1500; // Time in milliseconds between object spawns
let lastSpawnTime = 0;
let objectInterval;

// --- Keyboard Input ---
const keys = {};

function movePlayer() {
  player.x += player.dx;

  // Prevent player from moving off the screen
  if (player.x < 0) {
    player.x = 0;
  }
  if (player.x + player.width > canvas.width) {
    player.x = canvas.width - player.width;
  }
}

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function spawnObject() {
  const x = Math.random() * (canvas.width - objectWidth);
  const color = objectColors[Math.floor(Math.random() * objectColors.length)];
  const speedModifier = Math.floor(score / 50) * 0.5; // Increase speed every 50 points
  objects.push({
    x,
    y: -objectHeight, // Start above the canvas
    width: objectWidth,
    height: objectHeight,
    speed: objectSpeed + speedModifier,
    color,
  });
}

function moveObjects() {
  for (let i = 0; i < objects.length; i++) {
    const obj = objects[i];
    obj.y += obj.speed;
  }
  // Remove objects that have fallen off the screen
  objects.filter((obj) => obj.y < canvas.height);
}

function drawObjects() {
  objects.forEach((obj) => {
    ctx.fillStyle = obj.color;
    ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
  });
}

function checkCollisions() {
  for (let i = 0; i < objects.length; i++) {
    const obj = objects[i];
    // Simple collision detection
    if (
      player.x < obj.x + obj.width &&
      player.x + player.width > obj.x &&
      player.y < obj.y + obj.height &&
      player.y + player.height > obj.y
    ) {
      // Collision detected!
      isGameOver = true;
      showGameOver();
      return;
    }
  }
}

function updateScore() {
  score++;
  scoreDisplay.textContent = score;
}

function showGameOver() {
  cancelAnimationFrame(animationFrameId);
  clearInterval(objectInterval);
  messageTitle.textContent = "Game Over!";
  messageText.textContent = `You survived for ${score} points. Try again!`;
  startButton.textContent = "Play Again";
  messageBox.style.opacity = "1";
  messageBox.style.pointerEvents = "auto"; // Re-enable interaction
  isGameRunning = false;
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function gameLoop() {
  if (isGameOver || !isGameRunning) {
    return;
  }

  // Update game state
  movePlayer();
  moveObjects();
  checkCollisions();

  // Draw everything
  clearCanvas();
  drawPlayer();
  drawObjects();

  // Update score
  if (Date.now() - lastSpawnTime > spawnInterval) {
    updateScore();
    lastSpawnTime = Date.now();
  }

  // Request next frame
  animationFrameId = requestAnimationFrame(gameLoop);
}

function resetGame() {
  score = 0;
  objects.length = 0;
  isGameOver = false;
  player.x = canvas.width / 2 - 25;
  player.dx = 0;
  scoreDisplay.textContent = score;
}

function startGame() {
  if (isGameRunning) return;
  isGameRunning = true;
  messageBox.style.opacity = "0";
  messageBox.style.pointerEvents = "none"; // Disable interaction with the message box
  resetGame();
  lastSpawnTime = Date.now();

  // Start spawning objects at a regular interval
  objectInterval = setInterval(spawnObject, 500); // Shorter interval for a bit of a challenge!
  gameLoop();
}

// --- Event Listeners ---
document.addEventListener("keydown", (e) => {
  if (isGameRunning) {
    if (e.key === "ArrowLeft") {
      player.dx = -player.speed;
    } else if (e.key === "ArrowRight") {
      player.dx = player.speed;
    }
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    player.dx = 0; // Stop movement when key is released
  }
});

startButton.addEventListener("click", startGame);
