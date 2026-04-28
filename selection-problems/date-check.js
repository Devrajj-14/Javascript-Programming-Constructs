// Check if a given date is valid
// Usage: node date-check.js <day> <month> <year>

let day = parseInt(process.argv[2]) || 15;
let month = parseInt(process.argv[3]) || 6;
let year = parseInt(process.argv[4]) || 2024;

let date = new Date(year, month - 1, day);

// Check if date components match (catches invalid dates like Feb 30)
if (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
) {
    console.log(day + "/" + month + "/" + year + " is a VALID date");
} else {
    console.log(day + "/" + month + "/" + year + " is an INVALID date");
}
