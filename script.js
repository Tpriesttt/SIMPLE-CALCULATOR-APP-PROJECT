// DOM ELEMENTS
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".calculator-buttons button");
const historySection = document.querySelector(".history");
const historyList = document.getElementById("history-list");

const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");
const backspaceBtn = document.getElementById("backspace");

// STATE
let currentExpression = "";
let isHistoryVisible = false;

/**
 * Updates the calculator display
 * @param {string} value
 */
function updateDisplay(value) {
  display.value = value || "";
}

/**
 * Converts custom operators to valid JavaScript
 * @param {string} expression
 * @returns {string}
 */

function sanitizeExpression(expression) {
  return expression.replace(/\^/g, "**");
}

/**
 * Adds a calculation to history
 * Makes history visible only after first calculation
 */
function addToHistory(expression, result) {
  const historyItem = document.createElement("li");
  historyItem.textContent = `${expression} = ${result}`;
  historyList.prepend(historyItem);

  // Reveal history panel (best practice)
  if (!isHistoryVisible) {
    isHistoryVisible = false;
  }
}

// BUTTON INPUT HANDLING
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (!value) return;

    currentExpression += value;
    updateDisplay(currentExpression);
  });
});

// CLEAR
clearBtn.addEventListener("click", () => {
  currentExpression = "";
  updateDisplay("");
});

// BACKSPACE
backspaceBtn.addEventListener("click", () => {
  currentExpression = currentExpression.slice(0, -1);
  updateDisplay(currentExpression);
});

// EQUALS
equalsBtn.addEventListener("click", () => {
  if (!currentExpression) return;

  try {
    const sanitized = sanitizeExpression(currentExpression);
    const result = Function(`return ${sanitized}`)();

    addToHistory(currentExpression, result);

    currentExpression = result.toString();
    updateDisplay(currentExpression);
  } catch (error) {
    updateDisplay("Error");
    currentExpression = "";
  }
});

// KEYBOARD SHORTCUTS
document.addEventListener("keydown", (event) => {
  const allowedKeys = "0123456789+-*/.%^";

  if (allowedKeys.includes(event.key)) {
    currentExpression += event.key;
    updateDisplay(currentExpression);
  }

  if (event.key === "Enter") {
    equalsBtn.click();
  }

  if (event.key === "Backspace") {
    backspaceBtn.click();
  }

  if (event.key === "Escape") {
    clearBtn.click();
  }

  // HISTORY TOGGLE KEY
  if (event.key.toLowerCase() === "h") {
    isHistoryVisible = !isHistoryVisible;
    historySection.style.display = isHistoryVisible ? "block" : "none";
  }
});
