let timer;
let isRunning = false;
let totalSeconds = 25 * 60;
let sessionCount = 0;
let currentMode = 'Focus';

function updateDisplay() {
  let mins = Math.floor(totalSeconds / 60);
  let secs = totalSeconds % 60;

  document.getElementById('minutes').textContent = 
  mins < 10 ? '0' + mins : mins;

  document.getElementById('seconds').textContent = 
  secs < 10 ? '0' + secs : secs;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timer = setInterval(function() {
    if (totalSeconds <= 0) {
      clearInterval(timer);
      isRunning = false;
      sessionCount++;
      document.getElementById('sessionCount').textContent = sessionCount;
      alert(currentMode + ' session complete!');
      return;
    }
    totalSeconds--;
    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  setMode(25, 'Focus');
}

function setMode(minutes, mode) {
  clearInterval(timer);
  isRunning = false;
  currentMode = mode;
  totalSeconds = minutes * 60;
  document.getElementById('modeName').textContent = mode;
  updateDisplay();
}