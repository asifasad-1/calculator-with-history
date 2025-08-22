let inputBox = document.getElementById('InputBox');
let buttons = Array.from(document.getElementsByTagName('button'));

let currentExpression = "";

window.onload = function () {
    let savedValues = localStorage.getItem('calculatorValues');
    if (savedValues) {
        inputBox.value = savedValues;
    } else {
        inputBox.value = "0";
    }

    updateHistoryPanel();
};

document.addEventListener("DOMContentLoaded", function () {
    const clearBtn = document.getElementById('clearHistoryBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearHistory);
    }
});

function updateInput(value) {
    if (value === "x") {
        value = "*";
    }

    let current = inputBox.value;
    let lastChar = current.slice(-1);

    if (value === "(") {
        if (/\d|\)/.test(lastChar)) {
            inputBox.value += "(";
            currentExpression += "*(";
        } else {
            inputBox.value += "(";
            currentExpression += "(";
        }
        return;
    }

    if (value === ")") {
        inputBox.value += ")";
        currentExpression += ")";
        return;
    }

    if (current === "0" && value !== "=" && value !== "AC" && value !== "DEL") {
        inputBox.value = value;
    } else {
        inputBox.value += value;
    }

    currentExpression += value;
}

function clearInput() {
    inputBox.value = "0";
    currentExpression = "";
}

function deleteLastCharacter() {
    inputBox.value = inputBox.value.slice(0, -1);
    currentExpression = currentExpression.slice(0, -1);
    if (inputBox.value === "") {
        inputBox.value = "0";
    }
}

function calculate() {
    try {
        let displayValue = inputBox.value; 
        let expressionToEvaluate = currentExpression || displayValue;
        let result = eval(expressionToEvaluate);

        inputBox.value = result;

        let savedValues = localStorage.getItem('calculatorValues') || "";
        savedValues += (savedValues ? "\n" : "") + result;
        localStorage.setItem('calculatorValues', savedValues);

        let savedHistory = JSON.parse(localStorage.getItem('calculationHistory')) || [];
        savedHistory.push({
            expression: displayValue,
            result: result
        });

        localStorage.setItem('calculationHistory', JSON.stringify(savedHistory));

        updateHistoryPanel();
        currentExpression = ""; // Reset after calculation
    } catch (error) {
        inputBox.value = "Error";
        currentExpression = "";
    }
}

function toggleSign() {
    if (inputBox.value !== "0") {
        inputBox.value = inputBox.value[0] === '-' ? inputBox.value.slice(1) : '-' + inputBox.value;
    }
}

function displayHistory() {
    let savedHistory = JSON.parse(localStorage.getItem('calculationHistory')) || [];
    if (savedHistory.length > 0) {
        let historyText = savedHistory.map(item => `${item.result}`).join(" | ");
        inputBox.value = historyText;
    } else {
        inputBox.value = "No history available";
    }
}

function updateHistoryPanel() {
    let savedHistory = JSON.parse(localStorage.getItem('calculationHistory')) || [];
    let historyList = document.getElementById('historyList');
    if (!historyList) return;

    historyList.innerHTML = '';

    savedHistory.slice().reverse().forEach(item => {
        let li = document.createElement('li');
        li.textContent = `${item.expression} = ${item.result}`;
        historyList.appendChild(li);
    });
}

function clearHistory() {
    let confirmClear = confirm("You will clear all the history.");
    if (confirmClear) {
        localStorage.removeItem('calculationHistory');
        updateHistoryPanel();
        clearInput();  
    } else {
        inputBox.value = "0";       
        currentExpression = "";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", function () {
        let buttonValue = button.innerText;

        if (buttonValue === "AC") {
            clearInput();
        } else if (buttonValue === "DEL") {
            deleteLastCharacter();
        } else if (buttonValue === "=") {
            calculate();
        } else if (buttonValue === "±") {
            displayHistory();
        } else {
            updateInput(buttonValue);
        }
    });
});
