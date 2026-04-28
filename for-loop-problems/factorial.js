// Compute factorial of n using for loop
// Usage: node factorial.js <n>

let n = parseInt(process.argv[2]);
if (isNaN(n) || n < 0) n = 5;

let result = 1;
for (let i = 2; i <= n; i++) {
    result *= i;
}

console.log(n + "! = " + result);
