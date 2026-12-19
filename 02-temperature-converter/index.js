const celsiusToFahrenheit = celsius => {
    return ((celsius * 1.8 ) + 32)
}

const fahrenheitToCelsius = fahrenheit => {
    return (fahrenheit - 32) / 1.8
}

const formatTemperature = (value, unit) => {
    let result = Math.round(value);
    
    return `${result} ${unit}`
}

const fahrenheit = celsiusToFahrenheit(25);
console.log(formatTemperature(fahrenheit, 'F'));
const celsius = fahrenheitToCelsius(68);
console.log(formatTemperature(celsius, 'C'));
const freezingFahrenheit = celsiusToFahrenheit(0);
console.log(formatTemperature(freezingFahrenheit, 'F'));
const freezingCelsius = fahrenheitToCelsius(32);
console.log(formatTemperature(freezingCelsius, 'C'));