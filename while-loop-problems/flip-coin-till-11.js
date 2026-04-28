// Flip a coin until you get 11 heads in a row
// Count total flips needed

let heads = 0;
let totalFlips = 0;

while (heads < 11) {
    let flip = Math.floor(Math.random() * 2); // 0 = tails, 1 = heads
    totalFlips++;
    if (flip === 1) {
        heads++;
        console.log("Flip " + totalFlips + ": Heads (streak: " + heads + ")");
    } else {
        heads = 0;
        console.log("Flip " + totalFlips + ": Tails (streak reset)");
    }
}

console.log("\nGot 11 heads in a row after " + totalFlips + " total flips!");
