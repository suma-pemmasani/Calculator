// ===============================
// GET ELEMENTS
// ===============================

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".number, .operator");
const deleteButton = document.getElementById("delete");
const resetButton = document.getElementById("reset");
const equalsButton = document.getElementById("equals");
const themeSwitch = document.getElementById("theme-switch");


// ===============================
// CALCULATOR VARIABLES
// ===============================

let currentInput = "";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;


// ===============================
// UPDATE DISPLAY
// ===============================

function updateDisplay() {
  display.value = currentInput || "0";
}


// ===============================
// NUMBER BUTTONS
// ===============================

document.querySelectorAll(".number").forEach(button => {

  button.addEventListener("click", () => {

    const value = button.dataset.value;

    // Decimal
    if (value === ".") {
      if (currentInput.includes(".")) {
        return;
      }

      if (currentInput === "") {
        currentInput = "0.";
      } else {
        currentInput += ".";
      }

      updateDisplay();
      return;
    }

    // If waiting for second number
    if (waitingForSecondNumber) {
      currentInput = value;
      waitingForSecondNumber = false;
    } else {
      currentInput += value;
    }

    updateDisplay();
  });

});


// ===============================
// OPERATOR BUTTONS
// ===============================

document.querySelectorAll(".operator").forEach(button => {

  button.addEventListener("click", () => {

    const selectedOperator = button.dataset.value;

    if (currentInput === "") {
      return;
    }

    const inputNumber = parseFloat(currentInput);

    if (firstNumber === null) {
      firstNumber = inputNumber;
    } else if (operator) {
      const result = calculate(
        firstNumber,
        inputNumber,
        operator
      );

      firstNumber = result;
      currentInput = String(result);

      updateDisplay();
    }

    operator = selectedOperator;
    waitingForSecondNumber = true;
  });

});


// ===============================
// CALCULATE
// ===============================

function calculate(first, second, operation) {

  switch (operation) {

    case "+":
      return first + second;

    case "-":
      return first - second;

    case "*":
      return first * second;

    case "/":
      if (second === 0) {
        return "Error";
      }
      return first / second;

    default:
      return second;
  }
}


// ===============================
// EQUALS BUTTON
// ===============================

equalsButton.addEventListener("click", () => {

  if (
    firstNumber === null ||
    operator === null ||
    currentInput === ""
  ) {
    return;
  }

  const secondNumber = parseFloat(currentInput);

  const result = calculate(
    firstNumber,
    secondNumber,
    operator
  );

  currentInput = String(result);

  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;

  updateDisplay();
});


// ===============================
// DELETE BUTTON
// ===============================

deleteButton.addEventListener("click", () => {

  if (waitingForSecondNumber) {
    return;
  }

  currentInput = currentInput.slice(0, -1);

  updateDisplay();
});


// ===============================
// RESET BUTTON
// ===============================

resetButton.addEventListener("click", () => {

  currentInput = "";
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;

  updateDisplay();
});


// ===============================
// THEME SYSTEM
// ===============================

function applyTheme(theme) {

  document.body.classList.remove(
    "theme-2",
    "theme-3"
  );

  if (theme === 2) {
    document.body.classList.add("theme-2");
  }

  if (theme === 3) {
    document.body.classList.add("theme-3");
  }

  themeSwitch.value = theme;

  localStorage.setItem(
    "calculator-theme",
    theme
  );
}


// ===============================
// THEME SWITCH
// ===============================

themeSwitch.addEventListener("input", () => {

  const selectedTheme = Number(themeSwitch.value);

  applyTheme(selectedTheme);

});


// ===============================
// LOAD SAVED THEME
// ===============================

const savedTheme = localStorage.getItem(
  "calculator-theme"
);

if (savedTheme) {

  applyTheme(Number(savedTheme));

} else {

  // Detect system theme
  const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  if (prefersDark) {
    applyTheme(1);
  } else {
    applyTheme(2);
  }

}


// ===============================
// KEYBOARD SUPPORT
// ===============================

document.addEventListener("keydown", (event) => {

  const key = event.key;

  // Numbers
  if (key >= "0" && key <= "9") {

    if (waitingForSecondNumber) {
      currentInput = key;
      waitingForSecondNumber = false;
    } else {
      currentInput += key;
    }

    updateDisplay();
  }

  // Decimal
  if (key === ".") {

    if (!currentInput.includes(".")) {

      if (currentInput === "") {
        currentInput = "0.";
      } else {
        currentInput += ".";
      }

      updateDisplay();
    }
  }

  // Operators
  if (
    key === "+" ||
    key === "-" ||
    key === "*" ||
    key === "/"
  ) {

    if (currentInput === "") {
      return;
    }

    const inputNumber = parseFloat(currentInput);

    if (firstNumber === null) {
      firstNumber = inputNumber;
    } else if (operator) {

      firstNumber = calculate(
        firstNumber,
        inputNumber,
        operator
      );

      currentInput = String(firstNumber);

      updateDisplay();
    }

    operator = key;
    waitingForSecondNumber = true;
  }

  // Enter = calculate
  if (key === "Enter" || key === "=") {
    equalsButton.click();
  }

  // Backspace = delete
  if (key === "Backspace") {
    deleteButton.click();
  }

  // Escape = reset
  if (key === "Escape") {
    resetButton.click();
  }

});
