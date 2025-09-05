const gameBoard = document.getElementById("game-board");
const statusDisplay = document.getElementById("status");
const restartButton = document.getElementById("restart-button");

const images = ["🍎", "🍊", "🍇", "🍉", "🍌", "🍓", "🍒", "🍑"];

const cardPairs = [...images, ...images];
let flippedCards = [];
let matchedPairs = 0;
let isProcessing = false;

// Function to shuffle the card array
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Function to create and render the cards
function createCards() {
  shuffle(cardPairs);
  gameBoard.innerHTML = ""; // Clear previous cards
  flippedCards = []; // Reset flipped cards
  matchedPairs = 0; // Reset matched pairs
  isProcessing = false; // Reset processing state
  statusDisplay.textContent = "Flip a card!";

  cardPairs.forEach((image, index) => {
    const card = document.createElement("div");
    card.classList.add(
      "card",
      "w-20",
      "h-20",
      "sm:w-24",
      "sm:h-24",
      "md:w-32",
      "md:h-32",
      "bg-gray-700",
      "rounded-lg",
      "flex",
      "items-center",
      "justify-center",
      "text-4xl",
      "sm:text-5xl",
      "md:text-6xl",
      "cursor-pointer",
      "transform",
      "transition-transform",
      "duration-500",
      "hover:scale-105"
    );
    card.dataset.image = image;
    card.dataset.index = index;
    card.textContent = "❓"; // Hidden state
    card.addEventListener("click", handleCardClick);
    gameBoard.appendChild(card);
  });
}

// Handle a card click
function handleCardClick(event) {
  if (isProcessing) return;

  const clickedCard = event.target;

  // Do nothing if the card is already flipped or matched
  if (clickedCard.textContent !== "❓" || flippedCards.includes(clickedCard)) {
    return;
  }

  clickedCard.textContent = clickedCard.dataset.image;
  clickedCard.classList.remove("bg-gray-700");
  clickedCard.classList.add("bg-gray-400");
  flippedCards.push(clickedCard);

  if (flippedCards.length === 2) {
    isProcessing = true;
    setTimeout(checkMatch, 1000);
  }
}

// Check if the two flipped cards match
function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.image === card2.dataset.image) {
    // It's a match!
    statusDisplay.textContent = "Match Found! 🎉";
    card1.classList.add("bg-green-600", "text-white", "cursor-default");
    card2.classList.add("bg-green-600", "text-white", "cursor-default");
    matchedPairs++;
  } else {
    // No match, flip them back
    statusDisplay.textContent = "Try Again...";
    card1.textContent = "❓";
    card2.textContent = "❓";
    card1.classList.remove("bg-gray-400");
    card2.classList.remove("bg-gray-400");
    card1.classList.add("bg-gray-700");
    card2.classList.add("bg-gray-700");
  }

  flippedCards = [];
  isProcessing = false;

  // Check for a win condition
  if (matchedPairs === images.length) {
    statusDisplay.textContent = "You Win! 🏆";
  }
}

// Restart the game by calling createCards()
restartButton.addEventListener("click", createCards);

// Initial game start
createCards();
