// Convert a single digit number to its word
// Usage: node number-to-word.js <number>

let num = parseInt(process.argv[2]);
if (isNaN(num)) num = Math.floor(Math.random() * 10);

let words = ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"];

if (num >= 0 && num <= 9) {
    console.log(num + " => " + words[num]);
} else {
    console.log("Please enter a single digit (0-9)");
}
