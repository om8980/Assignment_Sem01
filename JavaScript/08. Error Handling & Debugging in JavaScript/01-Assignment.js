// Section 1

// Q1

console.log("Start");
console.log(studentName);
console.log("End");

// Start
// Referr: studentName is not defined


// Q2

// Error is a problem in code that stops the program
// from working properly. Learning to fix errors helps
// us find mistakes and write better code.


// Q3

console.log("Application started");
console.log(score);
console.log("Application ended");

// Application started
// Referr: score is not defined


// Q4

let myName = "Om Vaniya";

// Wrong spelling
console.log(myNmae); // Referr

// Correct spelling
console.log(myName);


// Q5

// Wrong
displayResult(); // Referr

// Correct
function displayResult() {
    console.log("Result displayed successfully");
}

displayResult();

// Section 2

// Q1

let a = 10;
let b = 20;
let average = a + b / 2;
console.log(average); // 20


// Q2

// Syntax Error: Mistake in writing code.
// Example: console.log("Hello"

// Runtime Error: Error while running code.
// Example: console.log(x);

// Logical Error: Code runs but gives wrong output.
// Example: let sum = 10 - 5;


// Q3

// Syntax Error
// console.log("Hello"

// ReferenceError
console.log(studentName);

// Syntax Error: Missing closing bracket.
// ReferenceError: studentName is not defined.


// Q4

// TypeError
let value = null;
value.toString();

// RangeError
let num = 10.567;
console.log(num.toFixed(200));


// Q5

let numbers = [10, 20, 30, 40];

// Wrong
for (let i = 1; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// 20, 30, 40

// Correct
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// 10, 20, 30, 40
