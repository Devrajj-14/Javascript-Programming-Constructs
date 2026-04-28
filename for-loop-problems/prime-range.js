// Print all prime numbers in a range
// Usage: node prime-range.js <start> <end>

let start = parseInt(process.argv[2]) || 1;
let end = parseInt(process.argv[3]) || 50;

console.log("Prime numbers between " + start + " and " + end + ":");

let primes = [];
for (let num = start; num <= end; num++) {
    if (num < 2) continue;
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) { isPrime = false; break; }
    }
    if (isPrime) primes.push(num);
}

console.log(primes.join(", "));
