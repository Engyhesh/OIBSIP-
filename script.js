
const temperatureInput = document.getElementById("temperature");
const category = document.getElementById("category");
const convertBtn = document.getElementById("convertBtn");

const fahrenheitResult = document.getElementById("fahrenheitResult");
const celsiusResult = document.getElementById("celsiusResult");
const kelvinResult = document.getElementById("kelvinResult");

const error = document.querySelector(".error");
const note = document.querySelector(".note");

function convertTemperature() {

    const temperature = parseFloat(temperatureInput.value);
    const unit = category.value;

    error.textContent = "";
    note.textContent = "";

    if (temperatureInput.value.trim() === "" || isNaN(temperature)) {
        error.textContent = "Please enter a temperature!";
        return;
    }

    let celsius, fahrenheit, kelvin;

   
    if (unit === "celsius") {
        celsius = temperature;
    } 
    else if (unit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } 
    else if (unit === "kelvin") {
        celsius = temperature - 273.15;
    }

  
    if (celsius < -273.15) {
        error.textContent = "Temperature cannot be below absolute zero!";
        return;
    }


    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

  
    fahrenheitResult.textContent = fahrenheit.toFixed(2) + " °F";
    celsiusResult.textContent = celsius.toFixed(2) + " °C";
    kelvinResult.textContent = kelvin.toFixed(2) + " K";

    note.textContent = "Temperature converted successfully!";
}

convertBtn.addEventListener("click", convertTemperature);


temperatureInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        convertTemperature();
    }
});
