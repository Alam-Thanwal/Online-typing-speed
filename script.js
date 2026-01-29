let startTime;
let timerInterval;
let isTestActive = false;
let sampleText = "The quick brown fox jumps over the lazy dog. This is a sample text for you to type as fast and accurately as possible.";
let sampleSpans = [];
let userInput = document.getElementById('userInput');
let startButton = document.getElementById('startButton');
let resetButton = document.getElementById('resetButton');
let timeDisplay = document.getElementById('time');
let wpmDisplay = document.getElementById('wpm');
let accuracyDisplay = document.getElementById('accuracy');
let sampleTextDiv = document.getElementById('sampleText');

// Initialize sample text with spans
function initializeSampleText() {
    sampleTextDiv.innerHTML = '';
    sampleSpans = [];
    for (let char of sampleText) {
        const span = document.createElement('span');
        span.textContent = char;
        span.className = 'untouched';
        sampleTextDiv.appendChild(span);
        sampleSpans.push(span);
    }
}

initializeSampleText(); // Call on load

startButton.addEventListener('click', startTest);
resetButton.addEventListener('click', resetTest);
userInput.addEventListener('input', updateStats);

function startTest() {
    if (isTestActive) return;
    isTestActive = true;
    startTime = Date.now();
    userInput.disabled = false;
    userInput.value = '';
    userInput.focus();
    startButton.disabled = true;
    resetButton.disabled = false;
    timerInterval = setInterval(updateTime, 100);
}

function updateTime() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timeDisplay.textContent = elapsed;
}

function updateStats() {
    if (!isTestActive) return;
    const typedText = userInput.value;
    const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
    const wordsTyped = typedText.split(' ').length;
    const wpm = Math.round(wordsTyped / timeElapsed) || 0;
    wpmDisplay.textContent = wpm;

    // Update highlighting
    for (let i = 0; i < sampleSpans.length; i++) {
        if (i < typedText.length) {
            if (typedText[i] === sampleText[i]) {
                sampleSpans[i].className = 'correct';
            } else {
                sampleSpans[i].className = 'wrong';
            }
        } else {
            sampleSpans[i].className = 'untouched';
        }
    }

    // Calculate accuracy (only up to typed length, but based on sample)
    let correctChars = 0;
    const minLength = Math.min(typedText.length, sampleText.length);
    for (let i = 0; i < minLength; i++) {
        if (typedText[i] === sampleText[i]) {
            correctChars++;
        }
    }
    const accuracy = Math.round((correctChars / minLength) * 100) || 0;
    accuracyDisplay.textContent = accuracy;

    // End test if full text is typed
    if (typedText.length >= sampleText.length) {
        endTest();
    }
}

function endTest() {
    clearInterval(timerInterval);
    isTestActive = false;
    userInput.disabled = true;
    startButton.disabled = false;
}

function resetTest() {
    clearInterval(timerInterval);
    isTestActive = false;
    userInput.disabled = true;
    userInput.value = '';
    timeDisplay.textContent = '0';
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '0';
    startButton.disabled = false;
    resetButton.disabled = true;
    initializeSampleText(); // Reset highlighting
}