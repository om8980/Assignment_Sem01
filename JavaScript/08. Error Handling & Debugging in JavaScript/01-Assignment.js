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


// Section 3

// Q1

// Error Type: ReferenceError
// Problem: discount is not defined.
// Line Number: 9


// Q2

// We should read the full error message because it helps
// us find and fix the mistake.
//
// Three important things:
// 1. Error type
// 2. Error description
// 3. File name and line number


// Q3

console.log(username);

// ReferenceError: username is not defined
// Type: ReferenceError
// Description: username is not defined
// Location: script.js, line 1


// Q4

let user = null;
console.log(user.name);

// TypeError: Cannot read properties of null (reading 'name')
// Type: TypeError
// Problem: Trying to access a property of null.


// Q5

// Wrong
console.log(studentAge);

// ReferenceError: studentAge is not defined

// Correct
let studentAge = 18;
console.log(studentAge);


// Section 4

// Q1

try {
    console.log(studentName);
    console.log("This line will not run");
} catch (error) {
    console.log("Something went wrong");
}

console.log("Program continues");

// Something went wrong
// Program continues


// Q3

try {
    console.log(username);
} catch (error) {
    console.log("Username is not defined");
}


// Q4

try {
    let a = null;
    console.log(a.name);
} catch (error) {
    console.log(error.message)
    console.log(error.name)
    console.log(error.stack)
}

// Q5  nice

try {
    let result = parseInt("Hello");

    if (isNaN(result)) {
        throw new Error("Please enter a valid number");
    }

    console.log(result);

} catch (error) {
    console.log(error.message);
}

console.log("Program continues");


// Section 5

// Q1

function test() {
    try {
        return "From try";
    } finally {
        console.log("Finally runs");
    }
}

console.log(test());

// Finally runs
// From try

// Q2

// Finally block is used to execute code whether an error occurs or not.
// If return is used inside try, finally runs before the function returns.
// If an error is re-thrown, finally still runs before the error moves to the outer catch.

// Q3

function test2() {
    try {
        return "Hello";
    } finally {
        console.log("Cleanup done");
    }
}
test2();

// Cleanup done

// Q4

try {
  let num = "om"
  
  if(isNaN(num)) {
    throw new Error ("Please write a number")
  }

} catch (error) {
  console.log(error.message);
  throw error

} finally {
  console.log("Done");
}

// Q5

try {
    console.log("Task started");
    throw new Error("Task failed");
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Task finished");
}
