// Generate two random numbers and find min and max
let a = Math.floor(Math.random() * 100) + 1;
let b = Math.floor(Math.random() * 100) + 1;

let min = a < b ? a : b;
let max = a > b ? a : b;

console.log("Number 1: " + a);
console.log("Number 2: " + b);
console.log("Min: " + min);
console.log("Max: " + max);
