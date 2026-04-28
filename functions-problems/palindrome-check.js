// Check if a string or number is a palindrome
// Usage: node palindrome-check.js <word or number>

function isPalindrome(input) {
    let str = String(input).toLowerCase();
    let reversed = str.split("").reverse().join("");
    return str === reversed;
}

let input = process.argv[2] || "racecar";

if (isPalindrome(input)) {
    console.log('"' + input + '" is a Palindrome');
} else {
    console.log('"' + input + '" is NOT a Palindrome');
}
