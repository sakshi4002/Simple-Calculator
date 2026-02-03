var sub_val = document.getElementById('subval');
var input_val = document.getElementById('inputval');
var h_div = document.getElementById('hDiv');

function getvalue(val) {

    var current = input_val.value;
    var lastChar = current[current.length - 1];

    // do not allow operator at start except -
    if (current == "0") {
        if (val == "+" || val == "*" || val == "/") {
            return;
        }
        input_val.value = val;
        return;
    }

    // do not allow repeated operators
    if (
        (lastChar == "+" || lastChar == "-" || lastChar == "*" || lastChar == "/") &&
        (val == "+" || val == "-" || val == "*" || val == "/")
    ) {
        return;
    }

    input_val.value = current + val;
}

function clearall() {
    input_val.value = "0";
    sub_val.value = "";
}

function solve() {

    var equation = input_val.value;
    var lastChar = equation[equation.length - 1];

    // do not solve if last is operator
    if (lastChar == "+" || lastChar == "-" || lastChar == "*" || lastChar == "/") {
        return;
    }

    var ans = eval(equation);
    sub_val.value = equation + "=";
    input_val.value = ans;

    showHistory(equation, ans);
}

function removeLastdigit() {

    if (input_val.value.length > 1) {
        input_val.value = input_val.value.slice(0, -1);
    } else {
        input_val.value = "0";
    }
}

function percentage() {

    var lastChar = input_val.value[input_val.value.length - 1];

    if (lastChar == "+" || lastChar == "-" || lastChar == "*" || lastChar == "/") {
        return;
    }

    input_val.value = (parseFloat(input_val.value) / 100).toString();
}

function Temphistory() {
    input_val.value = sub_val.value;
}

function showHistory(equ, ans) {

    h_div.innerHTML += `
        <div class="his">
            <p>${equ} =</p>
            <p>${ans}</p>
        </div>
    `;
}
