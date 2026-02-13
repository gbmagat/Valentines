"use strict";

const titleElement = document.querySelector(".title");
const buttonsContainer = document.querySelector(".buttons");
const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const beebyImg = document.querySelector(".beeby-img");
const sunflower = document.querySelector(".sunflower");

const MAX_IMAGES = 4;

let play = true;
let noCount = 0;

// ✅ attach listeners
yesButton.addEventListener("click", handleYesClick);
noButton.addEventListener("click", handleNoClick);

function handleYesClick() {
  titleElement.innerHTML = "See you tomorrow at Beeby's House!";
  buttonsContainer.classList.add("hidden");
  changeImage("beeby-1.png");

  sunflowerRain(4000); // 🌻 rain for 4 seconds
}

function handleNoClick() {
  if (!play) return;

  noCount++;
  const messageData = generateMessage(noCount);
  changeImage(messageData.image);
  updateNoButtonText(messageData.text);
  resizeYesButton();

  if (noCount === MAX_IMAGES) {
    play = false;
  }
}

function sunflowerRain(durationMs = 5000) {
  const end = Date.now() + durationMs;

  const sunflower = confetti.shapeFromText({
    text: "🌻",
    scalar: 1.6
  });

  (function frame() {
    confetti({
      particleCount: 1,        // fewer = softer
      opacity: 0.25,
      startVelocity: 4,        // gentle drop
      ticks: 400,              // stays longer on screen
      gravity: 1,           // slow fall
      drift: (Math.random() - 0.5) * 0.6, // soft side sway
      scalar: 2.1 + Math.random() * 0.3,
      shapes: [sunflower],
      origin: {
        x: Math.random(),
        y: -0.05               // start slightly above screen
      }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}



function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesButton);
  const fontSize = parseFloat(computedStyle.getPropertyValue("font-size"));
  const newFontSize = fontSize * 1.6;
  yesButton.style.fontSize = `${newFontSize}px`;
}

function generateMessage(noCount) {
  const messages = [
    { text: "No", image: "beeby-1.png" },
    { text: "Are you sure?", image: "beeby-2.png" },
    { text: "Beeby noooo", image: "beeby-3.png" },
    { text: "You don't love beeby na", image: "beeby-5.png" },
  ];

  const messageIndex = Math.min(noCount, messages.length - 1);
  return messages[messageIndex];
}

function changeImage(imagePath) {
  beebyImg.src = `img/${imagePath}`;
}

function updateNoButtonText(message) {
  noButton.innerHTML = message;
}
