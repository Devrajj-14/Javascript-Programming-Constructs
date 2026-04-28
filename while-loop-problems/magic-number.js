// Magic number: keep summing digits until single digit
// Usage: node magic-number.js <number>

let num = parseInt(process.argv[2]);
if (isNaN(num)) num = Math.floor(Math.random() * 1000) + 10;

let original = num;

while (num >= 10) {
    let sum = 0;
    while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
    }
    num = sum;
}

console.log("Magic number of " + original + " is: " + num);
if (num === 1) console.log(original + " is a Magic Number!");
else console.log(original + " is NOT a Magic Number.");
