// Convert single digit to word using switch-case
// Usage: node number-to-word-case.js <0-9>

let num = parseInt(process.argv[2]);
if (isNaN(num)) num = Math.floor(Math.random() * 10);

switch (num) {
    case 0: console.log(num + " => Zero"); break;
    case 1: console.log(num + " => One"); break;
    case 2: console.log(num + " => Two"); break;
    case 3: console.log(num + " => Three"); break;
    case 4: console.log(num + " => Four"); break;
    case 5: console.log(num + " => Five"); break;
    case 6: console.log(num + " => Six"); break;
    case 7: console.log(num + " => Seven"); break;
    case 8: console.log(num + " => Eight"); break;
    case 9: console.log(num + " => Nine"); break;
    default: console.log("Please enter a single digit (0-9)");
}
