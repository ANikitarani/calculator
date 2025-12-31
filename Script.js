const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let firstValue = null;
let operator = null;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (!isNaN(value) || value === ".") {
            if (value === "." && currentInput.includes(".")) return;
            currentInput += value;
            display.textContent = currentInput;
        }

        else if (value === "C") {
            currentInput = "";
            firstValue = null;
            operator = null;
            display.textContent = "0";
        }

        else if (value === "=") {
            if (firstValue !== null && operator && currentInput !== "") {
                let result;

                const num1 = parseFloat(firstValue);
                const num2 = parseFloat(currentInput);

                if (operator === "+") result = num1 + num2;
                else if (operator === "-") result = num1 - num2;
                else if (operator === "*") result = num1 * num2;
                else if (operator === "/") {
                    if (num2 === 0) {
                        display.textContent = "Error";
                        currentInput = "";
                        firstValue = null;
                        operator = null;
                        return;
                    } else {
                        result = num1 / num2;
                    }
                }

                display.textContent = result;
                currentInput = result.toString();
                firstValue = null;
                operator = null;
            }
        }

        else {
            if (currentInput === "") return;
            firstValue = currentInput;
            operator = value;
            currentInput = "";
        }
    });
});
