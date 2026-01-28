// is odd basic check
const isOdd = (num) => num % 2 !== 0;

console.log(isOdd(3)); // true
console.log(isOdd(4)); // false

// One-liner without a function
if (number % 2 !== 0) {
  // it's odd
}

// Important edge case (negative numbers)

// JavaScript keeps the sign of the remainder, so this still works:

// -3 % 2 !== 0 // true

// Only if you know the value is an integer

// If there’s any chance the value isn’t an integer, you may want to guard:
// const isOdd = (num) => Number.isInteger(num) && num % 2 !== 0;