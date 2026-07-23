let display = document.getElementById("display");

let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("reset");

let mm = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// Start Stopwatch
startBtn.addEventListener("click", () => {
  if (timer !== null) {
    return;
  }

  timer = setInterval(updateTimer, 18);
});

// Stop Stopwatch
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

// Reset Stopwatch
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  mm = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;

  timer = null;

  display.innerHTML = "00:00:00:00";
});

// Update Time
function updateTimer() {
  mm++;

  if (mm == 60) {
    mm = 0;
    seconds++;
  }

  if (seconds == 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes == 60) {
    minutes = 0;
    hours++;
  }

  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let mn = mm < 10 ? "0" + mm : mm;


  display.innerHTML = `${h}:${m}:${s}:${mn}`;
}
