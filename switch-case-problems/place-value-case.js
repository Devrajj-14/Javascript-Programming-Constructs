// Find place value of digits in a 3-digit number using switch-case
// Usage: node place-value-case.js <3-digit number>

let num = parseInt(process.argv[2]);
if (isNaN(num) || num < 100 || num > 999) {
    num = Math.floor(Math.random() * 900) + 100;
    console.log("Using random 3-digit number: " + num);
}

let digits = String(num).split("").map(Number);

for (let i = 0; i < digits.length; i++) {
    switch (i) {
        case 0: console.log("Hundreds place: " + digits[i]); break;
        case 1: console.log("Tens place: " + digits[i]); break;
        case 2: console.log("Ones place: " + digits[i]); break;
    }
}
