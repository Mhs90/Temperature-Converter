const celsiusInputEl = document.querySelector(".Celsius");
const fahrenheitInputEl = document.querySelector(".Fahrenheit");
const kelvinInputEl = document.querySelector(".Kelvin");

const celsiusInputHandler = () => {
    const celsius = Number(celsiusInputEl.value);
    fahrenheitInputEl.value = (celsius * 1.8) + 32;
    kelvinInputEl.value = celsius + 273.15;
}

celsiusInputEl.addEventListener('input', celsiusInputHandler);

const fahrenheitInputHandler = () => {
    const fahrenheit = Number(fahrenheitInputEl.value);
    celsiusInputEl.value = (fahrenheit - 32) / 1.8;
    kelvinInputEl.value = ((fahrenheit - 32) / 1.8) + 273.15;
}

fahrenheitInputEl.addEventListener('input', fahrenheitInputHandler);

const kelvinInputHandler = () => {
    const kelvin = Number(kelvinInputEl.value);
    celsiusInputEl.value = kelvin - 273.15;
    fahrenheitInputEl.value = ((kelvin - 273.15) * 1.8) + 32;
}

kelvinInputEl.addEventListener('input', kelvinInputHandler);