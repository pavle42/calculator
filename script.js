shouldClear = false;
let calculation = {
    num1: "",
    operator: "",
    num2: "",
}

function operate(calc) {
    switch (calc.operator) {
        case "+":
            calc.num1 = add(calc.num1, calc.num2);
            break;
        case "-":
            calc.num1 = subtract(calc.num1, calc.num2);
            break;
        case "*":
            calc.num1 = multiply(calc.num1, calc.num2);
            break;
        case "/":
            calc.num1 = divide(calc.num1, calc.num2);
            break;
    }

    calc.operator = "";
    calc.num2 = "";
    updateBar();
}

function add(a, b) {
    return Number(a) + Number(b);
}

function subtract(a, b) {
    return Number(a) - Number(b);
}

function multiply(a, b) {
    return parseFloat((Number(a) * Number(b)).toFixed(2));
}

function divide(a, b) {
    if (b == 0) {
        calculation.num1 = "";
        calculation.num2 = "";
        calculation.operator = "";
        alert("Don't devide with 0!")
        
        return "";
    }

    return parseFloat((Number(a) / Number(b)).toFixed(2));
}

function write(char) {
    if (/^[0-9]$/.test(char)) {
        if (shouldClear) {
            shouldClear = false;
            calculation.num1 = "";
        }

        if (!calculation.operator) {
            calculation.num1 += char;
        } else {
            calculation.num2 += char;
        }
    } else {
        if (calculation.operator) {
            operate(calculation);
            calculation.operator = char;
        } else {
            calculation.operator = char;
        }
    }

    updateBar();
}

function clear() {
    calculation.num1 = "";
    calculation.num2 = "";
    calculation.operator = "";
    updateBar();
}

const numButtons = [];
for (let i = 0; i < 10; i++) {
    numButtons[i] = document.getElementById(i.toString());
    numButtons[i].addEventListener("click", () => {
        write(i.toString());
    })
}

const nonNumButtons = Array.from(document.querySelectorAll(".non-number"));
for (let i = 0; i < nonNumButtons.length; i++) {
    if (nonNumButtons[i].id == "clear") {
        nonNumButtons[i].addEventListener("click", clear);
    } else if (nonNumButtons[i].id == "equals") {
        nonNumButtons[i].addEventListener("click", () => {
            shouldClear = true;
            operate(calculation);
        })
    } else {
        nonNumButtons[i].addEventListener("click", () => {
            write(nonNumButtons[i].textContent);
        })
    }
}

const barDiv = document.getElementById("calculation-bar");
function updateBar() {
    barDiv.textContent = (calculation.num1 || "") + (calculation.operator || "") + (calculation.num2 || "");
}