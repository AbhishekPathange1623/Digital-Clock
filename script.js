// Digital clock
const clock = document.getElementById("clock");

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString("en-GB");
}

updateClock();
setInterval(updateClock, 1000);

// Stopwatch
const display = document.getElementById("stopwatch");
const startStop = document.getElementById("startStop");
const reset = document.getElementById("reset");

let timer = null;
let startTime = 0;
let elapsed = 0;

const pad = (n) => String(n).padStart(2, "0");

function showTime() {
  const minutes = Math.floor(elapsed / 60000);
  const seconds = Math.floor(elapsed / 1000) % 60;
  const hundredths = Math.floor(elapsed / 10) % 100;
  display.textContent = `${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
}

startStop.addEventListener("click", () => {
  if (timer === null) {
    startTime = Date.now() - elapsed;
    timer = setInterval(() => {
      elapsed = Date.now() - startTime;
      showTime();
    }, 10);
    startStop.textContent = "Stop";
  } else {
    clearInterval(timer);
    timer = null;
    elapsed = Date.now() - startTime;
    showTime();
    startStop.textContent = "Start";
  }
});

reset.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  elapsed = 0;
  showTime();
  startStop.textContent = "Start";
});
