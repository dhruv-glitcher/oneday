// ================================
// DOM REFERENCES
// ================================
const form = document.getElementById("onedayForm");
const lockedPlan = document.getElementById("lockedPlan");

const mainGoalInput = document.getElementById("mainGoal");
const task1Input = document.getElementById("task1");
const task2Input = document.getElementById("task2");
const task3Input = document.getElementById("task3");

const slider = document.getElementById("focusTime");
const sliderValue = document.getElementById("sliderValue");

const lockButton = document.getElementById("lockButton");
const finishButton = document.getElementById("finishButton");
const resetButton = document.getElementById("resetButton");

const timerDisplay = document.getElementById("timerDisplay");
const quoteDisplay = document.getElementById("quote");

// ================================
// TIMER STATE
// ================================
let timerInterval = null;
let remainingSeconds = 0;

// ================================
// QUOTES (POST-COMPLETION)
// ================================
const quotes = [
    "Small steps, done daily, beat big plans that never start.",
    "Focus is saying no to everything else.",
    "You didn’t plan the day. You executed it.",
    "Momentum is built by finishing, not planning.",
    "One focused day is better than ten distracted ones.",
    "Discipline creates freedom."
];

// ================================
// SLIDER DISPLAY
// ================================
slider.addEventListener("input", () => {
    sliderValue.textContent = `${slider.value} hours`;
});

// ================================
// COMMIT BUTTON ANIMATION
// ================================
function animateCommitButton() {
    lockButton.classList.add("loading");
    lockButton.querySelector(".btn-text").textContent = "Locking…";

    setTimeout(() => {
        lockButton.classList.remove("loading");
        lockButton.querySelector(".btn-text").textContent = "Day Locked";
    }, 800);
}

// ================================
// TIMER FUNCTIONS
// ================================
function startTimer(hours) {
    clearInterval(timerInterval);

    remainingSeconds = hours * 60 * 60;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        remainingSeconds--;
        updateTimerDisplay();

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = "00:00:00";
            finishSession();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hrs = String(Math.floor(remainingSeconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
    const secs = String(remainingSeconds % 60).padStart(2, "0");
    timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

// ================================
// FINISH SESSION
// ================================
function finishSession() {
    clearInterval(timerInterval);
    finishButton.disabled = true;

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteDisplay.textContent = `"${randomQuote}"`;
}

// ================================
// RESET DAY
// ================================
function resetDay() {
    if (!confirm("Reset your day? This will clear the current plan.")) return;

    clearInterval(timerInterval);

    // Clear inputs
    mainGoalInput.value = "";
    task1Input.value = "";
    task2Input.value = "";
    task3Input.value = "";

    // Reset slider
    slider.value = 4;
    sliderValue.textContent = "4 hours";

    // Enable inputs
    mainGoalInput.disabled = false;
    task1Input.disabled = false;
    task2Input.disabled = false;
    task3Input.disabled = false;
    slider.disabled = false;

    // Reset buttons
    lockButton.disabled = false;
    lockButton.querySelector(".btn-text").textContent = "Lock My Day";
    finishButton.disabled = true;

    // Clear output
    timerDisplay.textContent = "00:00:00";
    quoteDisplay.textContent = "";

    // Hide locked plan
    lockedPlan.classList.remove("active");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ================================
// FORM SUBMIT (LOCK DAY)
// ================================
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validation
    if (
        !mainGoalInput.value.trim() ||
        !task1Input.value.trim() ||
        !task2Input.value.trim() ||
        !task3Input.value.trim()
    ) {
        alert("Please fill all fields before locking your day.");
        return;
    }

    // Animate commit button
    animateCommitButton();

    // Display locked values
    document.getElementById("displayGoal").textContent = mainGoalInput.value;
    document.getElementById("displayTask1").textContent = task1Input.value;
    document.getElementById("displayTask2").textContent = task2Input.value;
    document.getElementById("displayTask3").textContent = task3Input.value;
    document.getElementById("displayFocusTime").textContent = `${slider.value} hours`;

    // Lock inputs
    mainGoalInput.disabled = true;
    task1Input.disabled = true;
    task2Input.disabled = true;
    task3Input.disabled = true;
    slider.disabled = true;

    lockButton.disabled = true;

    // Start timer & enable finish
    startTimer(parseInt(slider.value, 10));
    finishButton.disabled = false;

    // Show locked plan
    lockedPlan.classList.add("active");
    lockedPlan.scrollIntoView({ behavior: "smooth" });
});

// ================================
// BUTTON EVENTS
// ================================
finishButton.addEventListener("click", finishSession);
resetButton.addEventListener("click", resetDay);
