// Find the place value of a digit in a 3-digit number
// Usage: node place-value.js <3-digit number>

let num = parseInt(process.argv[2]);
if (isNaN(num) || num < 100 || num > 999) {
    num = Math.floor(Math.random() * 900) + 100;
    console.log("Using random 3-digit number: " + num);
}

let hundreds = Math.floor(num / 100);
let tens = Math.floor((num % 100) / 10);
let ones = num % 10;

console.log("Number: " + num);
console.log("Hundreds place: " + hundreds);
console.log("Tens place: " + tens);
console.log("Ones place: " + ones);
