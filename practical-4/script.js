// Practical 4: Interactive Simple Calculator
// Separate functions handle each math operation, and event listeners connect buttons.

function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

function divideNumbers(a, b) {
  return a / b;
}

// Get references to inputs and the output element from the DOM
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultOutput = document.getElementById("resultOutput");

// Helper function to show a message or error in the DOM
function showResult(message, isError) {
  resultOutput.textContent = message;
  if (isError) {
    resultOutput.classList.add("error");
  } else {
    resultOutput.classList.remove("error");
  }
}

// Read and validate both inputs before running an operation
function getValidatedNumbers() {
  const rawFirst = num1Input.value.trim();
  const rawSecond = num2Input.value.trim();

  if (rawFirst === "" || rawSecond === "") {
    showResult("Please enter both numbers first.", true);
    return null;
  }

  const first = Number(rawFirst);
  const second = Number(rawSecond);

  if (Number.isNaN(first) || Number.isNaN(second)) {
    showResult("Please enter valid numbers.", true);
    return null;
  }

  return { first: first, second: second };
}

// Attach click event listeners (no inline onclick attributes)
document.getElementById("addBtn").addEventListener("click", function () {
  const values = getValidatedNumbers();
  if (values === null) {
    return;
  }
  const answer = addNumbers(values.first, values.second);
  showResult(values.first + " + " + values.second + " = " + answer, false);
});

document.getElementById("subBtn").addEventListener("click", function () {
  const values = getValidatedNumbers();
  if (values === null) {
    return;
  }
  const answer = subtractNumbers(values.first, values.second);
  showResult(values.first + " - " + values.second + " = " + answer, false);
});

document.getElementById("mulBtn").addEventListener("click", function () {
  const values = getValidatedNumbers();
  if (values === null) {
    return;
  }
  const answer = multiplyNumbers(values.first, values.second);
  showResult(values.first + " × " + values.second + " = " + answer, false);
});

document.getElementById("divBtn").addEventListener("click", function () {
  const values = getValidatedNumbers();
  if (values === null) {
    return;
  }

  // Conditional check prevents division by zero
  if (values.second === 0) {
    showResult("Cannot divide by zero. Please enter a non-zero second number.", true);
    return;
  }

  const answer = divideNumbers(values.first, values.second);
  showResult(values.first + " ÷ " + values.second + " = " + answer, false);
});
