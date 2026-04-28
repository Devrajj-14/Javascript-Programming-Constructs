// Convert day number to weekday name using if-else
// Usage: node weekday.js <1-7>  (1=Monday ... 7=Sunday)

let day = parseInt(process.argv[2]);
if (isNaN(day)) day = Math.floor(Math.random() * 7) + 1;

if (day === 1)      console.log("Day " + day + " => Monday");
else if (day === 2) console.log("Day " + day + " => Tuesday");
else if (day === 3) console.log("Day " + day + " => Wednesday");
else if (day === 4) console.log("Day " + day + " => Thursday");
else if (day === 5) console.log("Day " + day + " => Friday");
else if (day === 6) console.log("Day " + day + " => Saturday");
else if (day === 7) console.log("Day " + day + " => Sunday");
else                console.log("Invalid day number. Enter 1-7.");
