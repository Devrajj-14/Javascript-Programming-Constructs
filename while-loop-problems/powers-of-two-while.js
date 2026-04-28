// Print powers of 2 up to n using while loop
// Usage: node powers-of-two-while.js <n>

let n = parseInt(process.argv[2]) || 10;
let i = 0;

console.log("Powers of 2 up to 2^" + n + ":");
while (i <= n) {
    console.log("2^" + i + " = " + Math.pow(2, i));
    i++;
}
