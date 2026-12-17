console.log("Calculator System")

const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");
const equalsBtn = document.getElementById("equalsBtn");

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetDisplay = false;

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentValue = "";
        shouldResetDisplay = false;
    }

    if (number === "." && currentValue.includes(".")) {
        return;
    }

    if (number === "." && currentValue === "") {
        currentValue = "0.";
    }

    else if (currentValue === "0" && number !== ".") {
        currentValue = number;
    }

    else {
        currentValue += number;
    }

    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

function chooseOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousValue = currentValue;
    operator = op;
    shouldResetDisplay = true;

    previousDisplay.textContent = `${previousValue} ${operator}`;

    operatorButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.operator === op);
    });
}

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

function calculate() {
    if (operator === null || previousValue === "") {
        return;
    }

    operatorButtons.forEach(btn => btn.classList.remove("active"));

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    if ((operator === "/" || operator === "%") && current === 0) {
        currentValue = "0";
        previousValue = "";
        operator = null;
        shouldResetDisplay = true;
        previousDisplay.textContent = "";
        currentDisplay.textContent = "Error";
        return;
    }

    let result;
    switch (operator) {
        case "+":
            result = prev + current;
            break;
        case "-":
            result = prev - current;
            break;
        case "*":
            result = prev * current;
            break;
        case "/":
            result = prev / current;
            break;
        case "%":
            result = prev % current;
            break;
        default:
            return;
    }

    result = parseFloat(result.toPrecision(12));
    currentValue = result.toString();
    operator = null;
    previousValue = "";
    shouldResetDisplay = true;
    previousDisplay.textContent = "";

    updateDisplay();
}

equalsBtn.addEventListener("click", calculate);


// ============================================
// TODO 6: Handle Edge Cases
// ============================================
// 1. Division by zero: show "Error" or "Cannot divide by zero"
// 2. Very long numbers: limit display to ~12 characters
// 3. Decimal results: limit to reasonable decimal places (use toFixed or similar)
// 4. Clear button: reset ALL state variables and display
// 5. Backspace: remove last character from currentValue
//
// Implement the clear and backspace functions:

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetDisplay = false;
    operatorButtons.forEach(btn => btn.classList.remove("active"));
    previousDisplay.textContent = "";

    updateDisplay();

}

function backspace() {
    if (shouldResetDisplay) {
        return;
    }

    currentValue = currentValue.slice(0, -1);

    if (currentValue === "" || currentValue === "-") {
        currentValue = "0";
    }

    updateDisplay();
}

clearBtn.addEventListener("click", clearCalculator);
backspaceBtn.addEventListener("click", backspace);

document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    const key = event.key;

    if (/^[0-9]$/.test(key) || key === ".") {
        appendNumber(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        calculate();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "Backspace") {
        backspace();
    } else {
        return;
    }

    event.preventDefault();
});

function updateDisplay() {
    let displayValue = currentValue;

    if (displayValue.length > 12) {
        displayValue = parseFloat(displayValue).toExponential(6);
    }

    currentDisplay.textContent = displayValue;
}
