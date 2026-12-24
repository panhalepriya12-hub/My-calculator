const display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "Error") display.value = "";
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value === "") return;

    try {
        // 10% ko (10/100) banata hai
        const expression = display.value.replace(/(\d+\.?\d*)%/g, "($1/100)");
        const result = eval(expression);
        display.value = Number.isFinite(result) ? result : "Error";
    } catch (error) {
        display.value = "Error";
    }
}