let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    if (num === '.' && expression.includes('.')) {
        return; // Prevent multiple decimal points
    }
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '') return;
    if (['+', '-', '×', '/', '*'].some(o => expression.endsWith(o))) {
        return; // Prevent consecutive operators
    }
    expression += op;
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with * and − with -
        let evalExpression = expression.replace(/×/g, '*').replace(/−/g, '-');
        let result = eval(evalExpression);
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.textContent = 'Error';
        expression = '';
    }
}

function updateDisplay() {
    display.textContent = expression || '0';
}
