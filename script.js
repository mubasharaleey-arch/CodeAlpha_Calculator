// ===============================
// Modern Calculator JavaScript
// ===============================

const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

// ===============================
// Button Click Events
// ===============================

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        switch (value) {

            case "AC":
                expression = "";
                display.value = "";
                break;

            case "DEL":
                expression = expression.slice(0, -1);
                display.value = expression;
                break;

            case "=":
                calculate();
                break;

            default:
                expression += value;
                display.value = expression;
        }

    });

});

// ===============================
// Calculate Function
// ===============================

function calculate() {

    try {

        let result = eval(expression);

        if (result === undefined) {
            display.value = "";
            expression = "";
            return;
        }

        display.value = result;
        expression = result.toString();

    } catch (error) {

        display.value = "Error";

        setTimeout(() => {

            display.value = "";
            expression = "";

        }, 1200);

    }

}

// ===============================
// Keyboard Support
// ===============================

document.addEventListener("keydown", (e) => {

    const key = e.key;

    // Numbers
    if (!isNaN(key)) {

        expression += key;
        display.value = expression;
    }

    // Operators
    else if (["+", "-", "*", "/", "%", "."].includes(key)) {

        expression += key;
        display.value = expression;
    }

    // Enter
    else if (key === "Enter") {

        e.preventDefault();
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression;
    }

    // Escape
    else if (key === "Escape") {

        expression = "";
        display.value = "";
    }

});