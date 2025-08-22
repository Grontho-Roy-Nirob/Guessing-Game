// Initializing some values
let totalAttempts = 5;
let attempts = 0;
let totalWons = 0;
let totalLosts = 0;

// Finding Elements
const form = document.querySelector("form");
const cardBody = document.querySelector(".card-body");
const guessingNumber = form.querySelector("#guessingNumber");
const checkButton = form.querySelector("#check");
const resultText = cardBody.querySelector(".resultText");
const lostWonMessage = document.createElement("p");
const remainingAttempts = cardBody.querySelector(".remainingAttempts");

// Form submit event
form.addEventListener("submit", function (event) {
  event.preventDefault();
  attempts++;

  if (attempts === totalAttempts) {
    guessingNumber.disabled = true;
    checkButton.disabled = true;
  }

  if (attempts <= totalAttempts) {
    let guessNumber = Number(guessingNumber.value);
    checkResult(guessNumber);
    remainingAttempts.innerHTML = `Remaining Attempts: ${totalAttempts - attempts}`;
  }

  // clear the input properly
  guessingNumber.value = "";

});

// Function to check the result
function checkResult(guessNumber) {
  const randomNumber = getRandomNumber(5);

  if (guessNumber === randomNumber) {
    resultText.innerHTML = `🎉 You have won!`;
    totalWons++;
  } else {
    resultText.innerHTML = `❌ You lost. Random number was: ${randomNumber}`;
    totalLosts++;
  }

  lostWonMessage.innerHTML = `Won: ${totalWons}, Lost: ${totalLosts}`;
  lostWonMessage.classList.add("large-text");
  cardBody.appendChild(lostWonMessage);
}

// Generate a random number between 1 and limit
function getRandomNumber(limit) {
  return Math.floor(Math.random() * limit) + 1;
}