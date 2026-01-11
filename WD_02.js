let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStop');
const lapBtn = document.getElementById('lap');
const resetBtn = document.getElementById('reset');
const lapsDiv = document.getElementById('laps');
const themeToggle = document.getElementById('themeToggle');

// Format time
function formatTime(time) {
    const ms = Math.floor(time % 1000).toString().padStart(3, '0');
    const secs = Math.floor((time / 1000) % 60).toString().padStart(2, '0');
    const mins = Math.floor((time / 60000) % 60).toString().padStart(2, '0');
    const hrs = Math.floor(time / 3600000).toString().padStart(2, '0');
    return `${hrs}:${mins}:${secs}.${ms}`;
}

// Update display
function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

// Start / Stop
function startStop() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
        startStopBtn.textContent = 'Stop';
        lapBtn.disabled = false;
        isRunning = true;
    } else {
        clearInterval(timerInterval);
        startStopBtn.textContent = 'Start';
        isRunning = false;
    }
}

// Lap
function lapTime() {
    lapCount++;
    const lapItem = document.createElement('div');
    lapItem.className = 'lap-item';
    lapItem.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span class="lap-time">${formatTime(elapsedTime)}</span>
    `;
    lapsDiv.appendChild(lapItem);
}

// Reset
function reset() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;
    startStopBtn.textContent = 'Start';
    lapBtn.disabled = true;
    lapsDiv.innerHTML = '<strong>Laps:</strong>';
    updateDisplay();
}

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeToggle.textContent =
        document.body.classList.contains('light') ? '🌞' : '🌙';
});

// Auto theme (system)
if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.body.classList.add('light');
    themeToggle.textContent = '🌞';
}

// Events
startStopBtn.addEventListener('click', startStop);
lapBtn.addEventListener('click', lapTime);
resetBtn.addEventListener('click', reset);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        startStop();
    } else if (e.code === 'KeyL' && !lapBtn.disabled) {
        lapTime();
    } else if (e.code === 'KeyR') {
        reset();
    }
});
