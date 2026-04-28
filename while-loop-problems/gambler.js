// Gambler simulation: start with $100, bet $10 each round
// Win or lose based on coin flip, stop at $0 or $200

let money = 100;
let rounds = 0;
const BET = 10;
const WIN_GOAL = 200;

console.log("Starting money: $" + money);

while (money > 0 && money < WIN_GOAL) {
    let flip = Math.floor(Math.random() * 2); // 0 = lose, 1 = win
    rounds++;
    if (flip === 1) {
        money += BET;
        console.log("Round " + rounds + ": Won! Money = $" + money);
    } else {
        money -= BET;
        console.log("Round " + rounds + ": Lost. Money = $" + money);
    }
}

if (money <= 0) {
    console.log("\nBroke after " + rounds + " rounds. Game over!");
} else {
    console.log("\nReached $" + WIN_GOAL + " after " + rounds + " rounds. You win!");
}
