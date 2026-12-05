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

// Show a new text whenever the user changes the difficulty
difficultySelect.addEventListener("change", displayRandomText);

// Show a text as soon as the page loads
displayRandomText();
