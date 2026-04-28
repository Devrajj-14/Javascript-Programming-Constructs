// Find min and max of three random numbers
let a = Math.floor(Math.random() * 100) + 1;
let b = Math.floor(Math.random() * 100) + 1;
let c = Math.floor(Math.random() * 100) + 1;

let min = a;
if (b < min) min = b;
if (c < min) min = c;

let max = a;
if (b > max) max = b;
if (c > max) max = c;

console.log("Numbers: " + a + ", " + b + ", " + c);
console.log("Min: " + min);
console.log("Max: " + max);
