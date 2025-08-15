document.getElementById("convertBtn").addEventListener("click", convertTemperature);

function convertTemperature() {
    const tempInput = document.getElementById("tempInput").value;
    const unit = document.getElementById("unitSelect").value;
    const resultEl = document.getElementById("result");
    const errorEl = document.getElementById("errorMsg");

    // Reset messages
    resultEl.textContent = "";
    errorEl.textContent = "";

    // Validate input
    if (tempInput === "" || isNaN(tempInput)) {
        errorEl.textContent = "Please enter a valid number.";
        return;
    }

    const temp = parseFloat(tempInput);
    let celsius, fahrenheit, kelvin;

    // Convert based on selected unit
    if (unit === "C") {
        celsius = temp;
        fahrenheit = (temp * 9/5) + 32;
        kelvin = temp + 273.15;
    } else if (unit === "F") {
        celsius = (temp - 32) * 5/9;
        fahrenheit = temp;
        kelvin = celsius + 273.15;
    } else if (unit === "K") {
        kelvin = temp;
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
    }

    // Display results
    resultEl.innerHTML = `
        ${celsius.toFixed(2)} °C <br>
        ${fahrenheit.toFixed(2)} °F <br>
        ${kelvin.toFixed(2)} K
    `;
}