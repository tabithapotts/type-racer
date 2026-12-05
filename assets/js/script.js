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
    resultLevel.textContent = difficultySelect.options[difficultySelect.selectedIndex].text;
}

// Timer elements and state
const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");
const resultTime = document.getElementById("result-time");

let startTime = null;

/**
 * Starts the test: records the start time and swaps which button is enabled.
 */
function startTest() {
    startTime = performance.now();
    startButton.disabled = true;
    stopButton.disabled = false;
}

/**
 * Ends the test: works out how long it took and shows it in the results area.
 */
function stopTest() {
    const endTime = performance.now();
    const elapsedSeconds = (endTime - startTime) / 1000;

    displayTime(elapsedSeconds);

    stopButton.disabled = true;
    startButton.disabled = false;
}

/**
 * Shows the test time in the results area, rounded to two decimal places.
 */
function displayTime(seconds) {
    resultTime.textContent = seconds.toFixed(2);
}

// Show a new text whenever the user changes the difficulty
difficultySelect.addEventListener("change", displayRandomText);

// Start and stop the timer when the buttons are clicked
startButton.addEventListener("click", startTest);
stopButton.addEventListener("click", stopTest);

// The test hasn't started yet, so there is nothing to stop
stopButton.disabled = true;

// Show a text as soon as the page loads
displayRandomText();
