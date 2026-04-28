// Generate 5 random numbers, compute sum and average
let sum = 0;
let numbers = [];

for (let i = 0; i < 5; i++) {
    let n = Math.floor(Math.random() * 100) + 1;
    numbers.push(n);
    sum += n;
}

let average = sum / 5;

console.log("5 Random Numbers: " + numbers.join(", "));
console.log("Sum: " + sum);
console.log("Average: " + average.toFixed(2));
