// Sample texts for each difficulty level
const sampleTexts = {
    easy: [
        "The cat sat on the mat in the sun.",
        "I like to read a good book at night.",
        "We went to the park to play with the dog."
    ],
    medium: [
        "The library was quiet except for the soft rustle of pages turning in the afternoon light.",
        "She packed her bag the night before, making sure nothing important was left behind.",
        "A gentle breeze carried the smell of fresh bread from the bakery down the street."
    ],
    hard: [
        "Despite the unexpected thunderstorm, the determined cyclists persevered, navigating treacherous, rain-slicked roads with remarkable composure.",
        "The archaeologist's meticulous excavation revealed an extraordinary collection of artefacts, including ceramics, jewellery and weathered bronze coins.",
        "Quantum physics challenges our intuition: particles can exist in multiple states simultaneously until they're observed, measured or otherwise disturbed."
    ]
};

const difficultySelect = document.getElementById("difficulty");
const sampleTextDiv = document.getElementById("sample-text");
const resultLevel = document.getElementById("result-level");

/**
 * Returns a random text from the given difficulty level.
 */
function getRandomText(level) {
    const texts = sampleTexts[level];
    const randomIndex = Math.floor(Math.random() * texts.length);
    return texts[randomIndex];
}

/**
 * Shows a random text for the currently selected difficulty level.
 */
function displayRandomText() {
    const level = difficultySelect.value;
    sampleTextDiv.textContent = getRandomText(level);
}

// Timer elements and state
const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");
const resultTime = document.getElementById("result-time");
const userInput = document.getElementById("user-input");
const resultWpm = document.getElementById("result-wpm");

let startTime = null;

/**
 * Starts the test: records the start time and swaps which button is enabled.
 */
function startTest() {
    startTime = performance.now();
    startButton.disabled = true;
    stopButton.disabled = false;
    enableTextArea();
}

/**
 * Ends the test: works out how long it took and shows it in the results area.
 */
function stopTest() {
    const endTime = performance.now();
    const elapsedSeconds = (endTime - startTime) / 1000;

    const correctWords = countCorrectWords(sampleTextDiv.textContent, userInput.value);
    const wpm = calculateWpm(correctWords, elapsedSeconds);

    displayTime(elapsedSeconds);
    displayWpm(wpm);
    displayLevel();

    stopButton.disabled = true;
    startButton.disabled = false;
    userInput.disabled = true;
}

/**
 * Clears any text from the last test, lets the user type, and puts the cursor in the box.
 */
function enableTextArea() {
    userInput.value = "";
    userInput.disabled = false;
    userInput.focus();
}

/**
 * Shows the test time in the results area, rounded to two decimal places.
 */
function displayTime(seconds) {
    resultTime.textContent = seconds.toFixed(2);
}

/**
 * Splits text into a list of words, ignoring extra spaces and line breaks.
 */
function splitIntoWords(text) {
    return text.trim().split(/\s+/).filter(word => word !== "");
}

/**
 * Counts how many words the user typed correctly. Each typed word is compared
 * with the word in the same position in the sample text, so "dog." only counts
 * if it matches exactly, including capitals and punctuation.
 */
function countCorrectWords(sampleText, typedText) {
    const sampleWords = splitIntoWords(sampleText);
    const typedWords = splitIntoWords(typedText);
    let correctCount = 0;

    for (let i = 0; i < typedWords.length; i++) {
        if (typedWords[i] === sampleWords[i]) {
            correctCount++;
        }
    }

    return correctCount;
}

/**
 * Works out words per minute from the number of correct words and the time
 * taken in seconds, rounded to a whole number.
 */
function calculateWpm(correctWords, seconds) {
    if (seconds <= 0) {
        return 0;
    }
    const minutes = seconds / 60;
    return Math.round(correctWords / minutes);
}

/**
 * Shows the WPM score in the results area.
 */
function displayWpm(wpm) {
    resultWpm.textContent = wpm;
}

/**
 * Shows the difficulty level of the test in the results area, e.g. "Medium".
 */
function displayLevel() {
    resultLevel.textContent = difficultySelect.options[difficultySelect.selectedIndex].text;
}

// Show a new text whenever the user changes the difficulty
difficultySelect.addEventListener("change", displayRandomText);

// Start and stop the timer when the buttons are clicked
startButton.addEventListener("click", startTest);
stopButton.addEventListener("click", stopTest);

// The test hasn't started yet, so there is nothing to stop
stopButton.disabled = true;

// Users can only type while a test is running
userInput.disabled = true;

// Show a text as soon as the page loads
displayRandomText();
