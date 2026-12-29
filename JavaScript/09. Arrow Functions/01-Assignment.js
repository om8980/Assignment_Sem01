
// Section 1

// Q1
{
    const greet = () => {
        console.log("Hello Students!");
    };
    greet();
}

// Q2
{
    const welcome = () => {
        console.log("Welcome to JavaScript");
    };
    welcome();
}

// Q3
// Arrow function is a shorter way to write a function.
// It uses => instead of the function keyword.

// Q4
{
    const sayHello = () => {
        console.log("Hello Students!");
    };
    sayHello();
}

// Q5
{
    const introduce = () => {
        console.log("I am learning arrow functions");
    };
    introduce();
}

// Section 2

// Q1
{
    const add = (a, b) => {
        console.log(a + b);
    };
    add(15, 25);
}

// Q2
{
    const multiply = (a, b) => {
        console.log(a * b);
    };
    multiply(4, 5);
}

// Q3
// const is used to declare the function.
// Parameters are the inputs.
// => is the arrow function symbol.
// {} contains the function body.

// Q4
{
    const subtract = (a, b) => {
        console.log(a - b);
    };
    subtract(20, 10);
}

// Q5
{
    const sum = (a, b, c) => {
        console.log(a + b + c);
    };
    sum(10, 20, 30);
}


// Section 3

// Q1
{
    const square = num => {
        console.log(num * num);
    };
    square(6);
}

// Q2
{
    const greet = name => {
        console.log("Hello " + name);
    };
    greet("Rahul");
}

// Q3
// Parentheses are optional for one parameter.
// They are compulsory for zero or multiple parameters.

// Q4
{
    const message = () => {
        console.log("Learning JavaScript is fun!");
    };
    message();
}

// Q5
{
    const welcome = () => {
        console.log("Welcome!");
    };

    const cube = num => {
        return num * num * num;
    };

    const product = (a, b) => {
        return a * b;
    };

    welcome();
    console.log(cube(3));
    console.log(product(4, 5));
}


// Section 4

// Q1

{
    const multiply = (a, b) => {
        return a * b;
    };
    console.log(multiply(7, 8));
}

// Q2

{
    const divide = (a, b) => {
        return a / b;
    };
    console.log(divide(20, 5));
}

// Q3

// return sends a value back from the function.
// Without return inside {}, the function returns undefined.

// Q4

{
    const square = num => {
        return num * num;
    };
    console.log(square(5));
}

// Q5

{
    const checkMarks = marks => {
        if (marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    };

    console.log(checkMarks(75));
}


// Section 5

// Q1
{
    const double = num => num * 2;
    console.log(double(12));
}

// Q2
{
    const add = (a, b) => a + b;
    console.log(add(10, 15));
}

// Q3
// Implicit return means returning a value without writing return.
// It is used without curly braces for a single expression.

// Q4
{
    const square = num => num * num;
    console.log(square(5));
}

// Q5
{
    const average = (a, b) => (a + b) / 2;
    console.log(average(10, 20));
}

