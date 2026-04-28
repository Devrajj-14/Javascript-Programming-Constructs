// Convert day number to weekday name using switch-case
// Usage: node weekday-case.js <1-7>

let day = parseInt(process.argv[2]);
if (isNaN(day)) day = Math.floor(Math.random() * 7) + 1;

switch (day) {
    case 1: console.log("Day " + day + " => Monday"); break;
    case 2: console.log("Day " + day + " => Tuesday"); break;
    case 3: console.log("Day " + day + " => Wednesday"); break;
    case 4: console.log("Day " + day + " => Thursday"); break;
    case 5: console.log("Day " + day + " => Friday"); break;
    case 6: console.log("Day " + day + " => Saturday"); break;
    case 7: console.log("Day " + day + " => Sunday"); break;
    default: console.log("Invalid day. Enter 1-7.");
}
