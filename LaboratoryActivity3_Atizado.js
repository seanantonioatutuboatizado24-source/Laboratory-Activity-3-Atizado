/* Laboratory Activity 3: JavaScript Fundamentals 1
   Name: Atizado
   Base Number: 6
*/

// Problem 1: Grade Calculator
function calculateGrade(score) {
    if (score >= 90 && score <= 100) return "A";
    else if (score >= 80) return "B";
    else if (score >= 70) return "C";
    else if (score >= 60) return "D";
    else return "F";
}

let base_number = 6;
let score = base_number * 10 + 5;
console.log("Problem 1: Grade Calculator");
console.log(`Score: ${score} → Grade: ${calculateGrade(score)}`);
console.log("--------------------------------------------");

// Problem 2: Star Pattern
function showStars(rows) {
    for (let i = 1; i <= rows; i++) {
        console.log("*".repeat(i));
    }
}

let rows = base_number + 2;
console.log("Problem 2: Star Pattern");
showStars(rows);
console.log("--------------------------------------------");

// Problem 3: Prime Number Checker
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

let numToCheck = base_number + 10;
console.log("Problem 3: Prime Number Checker");
console.log(`${numToCheck} is ${isPrime(numToCheck) ? "a prime number." : "not a prime number."}`);
console.log("--------------------------------------------");

// Problem 4: Multiplication Table
function multiplicationTable(n) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
}

console.log("Problem 4: Multiplication Table");
multiplicationTable(base_number);
