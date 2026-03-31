let input = "0";

function updateDisplay() {
    document.getElementById("inputValue").innerText = input;
}

function append(num) {
    if (input === "0") input = "";
    input += num;
    updateDisplay();
}

function clearAll() {
    input = "0";
    document.getElementById("resultValue").innerText = "0";
    updateDisplay();
}

function toggleSign() {
    input = (parseFloat(input) * -1).toString();
    updateDisplay();
}

function percent() {
    input = (parseFloat(input) / 100).toString();
    updateDisplay();
}

function convert() {
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;
    let value = parseFloat(input);

    let result = value;

    if (from === "deg" && to === "rad") {
        result = value * (Math.PI / 180);
    } else if (from === "rad" && to === "deg") {
        result = value * (180 / Math.PI);
    }

    document.getElementById("resultValue").innerText = result.toFixed(4);
}