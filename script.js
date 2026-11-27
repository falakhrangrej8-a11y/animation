const text = "Welcome to Our Site!";
const textElement = document.getElementById("animatedText");
let index = 0;

function typeText() {
  if (index < text.length) {
    textElement.textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 100); // typing speed
  }
}

window.onload = typeText;