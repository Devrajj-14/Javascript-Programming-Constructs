// Temperature conversion functions
// Usage: node temperature-conversion.js <value> <unit: c or f>

function celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}

let value = parseFloat(process.argv[2]);
let unit = (process.argv[3] || "c").toLowerCase();

if (isNaN(value)) value = 100;

if (unit === "c") {
    console.log(value + "°C = " + celsiusToFahrenheit(value).toFixed(2) + "°F");
} else if (unit === "f") {
    console.log(value + "°F = " + fahrenheitToCelsius(value).toFixed(2) + "°C");
} else {
    console.log("Use unit 'c' for Celsius or 'f' for Fahrenheit");
}
