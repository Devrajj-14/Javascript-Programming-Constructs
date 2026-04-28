// Check if a number is prime
// Usage: node prime-check.js <number>

let num = parseInt(process.argv[2]);
if (isNaN(num)) num = Math.floor(Math.random() * 50) + 2;

let isPrime = true;

if (num < 2) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

console.log(num + " is " + (isPrime ? "a PRIME number" : "NOT a prime number"));
