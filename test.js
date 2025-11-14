function updateClock(){
  const now = new Date();
  let hours = now.getHours();
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2,  0)
  const miuntes = now.getMinutes().toString().padStart(2,  0);
  const seconds = now.getSeconds().toString().padStart(2,  0);
  const timeString = `${hours}: ${miuntes}: ${seconds}`;
  document.getElementById("Clock").textContent = timeString;
}

updateClock()
setInterval(updateClock, 1000)


const quotes = [
  "What is better? To be born good or to overcome your evil nature through great effort?",
  "Bring me a bucket, and I'll show you a bucket!",
  "Wanting something does not give you the right to have it.",
  "Even in dark times, we cannot relinquish the things that make us human.",
  "A hero need not speak. When he is gone, the world will speak for him.",
  "Who are you, that do not know your history?",
  "Trust me."
];

let quoteIndex = 0;
const quoteTextElement = document.getElementById("breakquote");
const quoteContainerElement = document.querySelector(".quote-container");

function displayNewQuote() {
  
  quoteContainerElement.classList.remove("show");
  setTimeout(() => {

    quoteTextElement.textContent = quotes[quoteIndex];

    quoteContainerElement.classList.add("show");

    quoteIndex = (quoteIndex + 1) % quotes.length;
  }, 500);
}

setInterval(displayNewQuote, 5000);
