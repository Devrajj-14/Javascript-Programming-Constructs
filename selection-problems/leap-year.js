// Check if a year is a leap year
// Usage: node leap-year.js <year>

let year = parseInt(process.argv[2]) || 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log(year + " is a Leap Year");
} else {
    console.log(year + " is NOT a Leap Year");
}
