// Unit conversion using switch-case
// Usage: node unit-conversion-case.js <value> <unit>
// Units: km, miles, kg, lbs, c, f

let value = parseFloat(process.argv[2]) || 10;
let unit = (process.argv[3] || "km").toLowerCase();

switch (unit) {
    case "km":
        console.log(value + " km = " + (value * 0.621371).toFixed(4) + " miles");
        break;
    case "miles":
        console.log(value + " miles = " + (value * 1.60934).toFixed(4) + " km");
        break;
    case "kg":
        console.log(value + " kg = " + (value * 2.20462).toFixed(4) + " lbs");
        break;
    case "lbs":
        console.log(value + " lbs = " + (value * 0.453592).toFixed(4) + " kg");
        break;
    case "c":
        console.log(value + "°C = " + ((value * 9/5) + 32).toFixed(2) + "°F");
        break;
    case "f":
        console.log(value + "°F = " + (((value - 32) * 5) / 9).toFixed(2) + "°C");
        break;
    default:
        console.log("Unknown unit. Use: km, miles, kg, lbs, c, f");
}
