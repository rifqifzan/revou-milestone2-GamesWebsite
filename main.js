const dropdownBtn = document.getElementById("games-dropdown-btn");
const dropdownMenu = document.getElementById("games-dropdown-menu");

// Function to toggle the hidden class
function toggleDropdown() {
  dropdownMenu.classList.toggle("hidden");
}

// Add a click event listener to the button
dropdownBtn.addEventListener("click", toggleDropdown);

// Close the dropdown if the user clicks outside of it
document.addEventListener("click", (event) => {
  if (
    !dropdownBtn.contains(event.target) &&
    !dropdownMenu.contains(event.target)
  ) {
    dropdownMenu.classList.add("hidden");
  }
});
