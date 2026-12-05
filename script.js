var firstNumber = "";
var secondNumber = "";
var operator = "";
var isSecondNumber = false;

function updateScreen() {
    var inputText = firstNumber;

    if (operator !== "") {
        inputText = inputText + " " + operator + " " + secondNumber;
    }

    document.getElementById("input").innerText = inputText || "0";
}

function addNumber(number) {
    document.getElementById("message").innerText = "";

    if (isSecondNumber) {
        secondNumber = secondNumber + number;
    } else {
        firstNumber = firstNumber + number;
    }

    updateScreen();
    document.getElementById("result").innerText = "0";
}

function addDecimal() {
    var currentNumber;

    if (isSecondNumber) {
        currentNumber = secondNumber;
    } else {
        currentNumber = firstNumber;
    }

    if (currentNumber.indexOf(".") === -1) {
        if (isSecondNumber) {
            secondNumber = secondNumber + ".";
        } else {
            firstNumber = firstNumber + ".";
        }
    }

    updateScreen();
}

function chooseOperator(symbol) {
    if (firstNumber === "") {
        return;
    }

    if (operator !== "" && secondNumber !== "") {
        calculate();
    }

    operator = symbol;
    isSecondNumber = true;
    updateScreen();
}

function calculate() {
    if (firstNumber === "" || secondNumber === "" || operator === "") {
        return;
    }

    var num1 = parseFloat(firstNumber);
    var num2 = parseFloat(secondNumber);
    var answer;

    if (operator === "+") {
        answer = num1 + num2;
    } else if (operator === "-") {
        answer = num1 - num2;
    } else if (operator === "*") {
        answer = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            document.getElementById("result").innerText = "Error";
            document.getElementById("message").innerText = "Cannot divide by zero";
            return;
        }
        answer = num1 / num2;
    }

    if (!isFinite(answer)) {
        document.getElementById("result").innerText = "Error";
        document.getElementById("message").innerText = "Invalid calculation";
        return;
    }

    answer = Number(answer.toFixed(8));
    document.getElementById("result").innerText = answer;

    firstNumber = answer.toString();
    secondNumber = "";
    operator = "";
    isSecondNumber = false;
    updateScreen();
}

function deleteLast() {
    if (isSecondNumber) {
        secondNumber = secondNumber.slice(0, -1);
    } else {
        firstNumber = firstNumber.slice(0, -1);
    }

    document.getElementById("message").innerText = "";
    document.getElementById("result").innerText = "0";
    updateScreen();
}

function clearScreen() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    isSecondNumber = false;

    document.getElementById("input").innerText = "0";
    document.getElementById("result").innerText = "0";
    document.getElementById("message").innerText = "";
}
