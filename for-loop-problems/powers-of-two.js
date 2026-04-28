// Print powers of 2 up to n using for loop
// Usage: node powers-of-two.js <n>

let n = parseInt(process.argv[2]) || 10;

console.log("Powers of 2 up to 2^" + n + ":");
for (let i = 0; i <= n; i++) {
    console.log("2^" + i + " = " + Math.pow(2, i));
}
