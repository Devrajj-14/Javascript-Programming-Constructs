// Find all prime factors of a number
// Usage: node prime-factors.js <number>

let num = parseInt(process.argv[2]);
if (isNaN(num) || num < 2) num = 60;

let original = num;
let factors = [];

for (let i = 2; i <= num; i++) {
    while (num % i === 0) {
        factors.push(i);
        num = num / i;
    }
}

console.log("Prime factors of " + original + ": " + factors.join(" x "));
