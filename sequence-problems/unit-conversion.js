// Unit conversion: miles to kilometers
// Usage: node unit-conversion.js <miles>

let miles = parseFloat(process.argv[2]) || 5;
let km = miles * 1.60934;

console.log(miles + " miles = " + km.toFixed(4) + " kilometers");
