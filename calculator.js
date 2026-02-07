/* Reset current operation */
let currentOperation = null;

/* Functions that assign current operation to the chosen operation */
function addition() {
    currentOperation = "addition";
}

function subtract() {
    currentOperation = "subtract";
}

function multiply() {
    currentOperation = "multiply";
}

function divide() {
    currentOperation = "divide";
}

function power() {
    currentOperation = "power";
}

/* Function to clear all inputs and output */
function clearInput() {
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    document.getElementById("answer").innerHTML="";
    currentOperation = null;
}

/* Function that calculates the result based on inputs and current operation */
function calculate() {
/* Initializes variables */
    let x = Number(document.getElementById("first-number").value);
    let y = Number(document.getElementById("second-number").value);
    let result = null;

/* Performs chosen operation on input variables */
    if (currentOperation === "addition") {
        result = x + y;
    }

    if (currentOperation === "subtract") {
        result = x - y;
    }

    if (currentOperation === "multiply") {
        result = x * y;
    }

    if (currentOperation === "divide") {
        result = x / y;
    }

    if (currentOperation === "power") {
        result = 1;
        if (y<0) {
            for (let i = y; i < 0; i++) {
                result *= (1/x);
            }
        }
        else {
            for (let i = 0; i < y; i++) {
                result *= x;
            }
        }
    }
/* Changes text to red if result is negative */
    if (result < 0){
        document.getElementById("answer").style.color="red";
    }
/* Outputs answer */
    document.getElementById("answer").innerHTML=(result);
}





