// Find all numbers in a range that are both prime AND palindrome
// Usage: node prime-palindrome.js <start> <end>

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function isPalindrome(n) {
    let str = String(n);
    return str === str.split("").reverse().join("");
}

let start = parseInt(process.argv[2]) || 1;
let end = parseInt(process.argv[3]) || 100;

console.log("Prime Palindromes between " + start + " and " + end + ":");

let results = [];
for (let i = start; i <= end; i++) {
    if (isPrime(i) && isPalindrome(i)) {
        results.push(i);
    }
}

console.log(results.length > 0 ? results.join(", ") : "None found");
