// # 1

// Create an array of 3 colors. Use push() to add two more colors and print the final array.
// Start with an empty array. Use push() three times to add the numbers 5, 10 and 15. Print the array.
// Create an array ["Pen", "Book"]. Add "Eraser" and "Scale" using a single push() call and print the result.
// Where does push() add the new element(s) in the array?
// Does push() change the original array? Explain in one sentence.

// 1.

let color = ["red","blue","green"]
color.push("black","white");
console.log(color);

// 2.

let num = []
num.push(5,10,15);

// 3.
// Already done

// 4. in the last

// 5. Yes

// # 2

// Create an array of 5 numbers. Use pop() twice and print the modified array and the two removed values.
// Create an array ["Red", "Blue", "Green"]. Remove the last element using pop() and print both the array and the removed element.
// Start with [100, 200, 300, 400]. Call pop() once and store the returned value in a variable. Print the variable and the array.
// What does pop() return?
// What happens if you call pop() on an empty array?

// 1

let num1 = [1,2,3,4,5];
num1.pop();
num1.pop();
console.log(num1)

// 2. 

let arr = ["Red", "Blue", "Green"]
arr.pop();
console.log(arr);

// 3.

let arr2 = [100, 200, 300, 400];
arr2.pop();
arr2.push(500);

// 4. pop bassicaly removed last element in the array.

// 5. output => []

let arr3 = [];
arr3.pop();
console.log(arr3);

// # 3

// Start with ["CSS", "JavaScript"]. Use unshift() to add "HTML" at the beginning and print the array.
// Create an array [20, 30]. Add 5 and 10 at the beginning using unshift() and print the result.
// Create an empty array. Use unshift() to add three city names one by one and print the final array.
// Where does unshift() add the new element(s)?
// Can unshift() add more than one element at the same time? Give a short explanation.

// 1.

let array4 = ["CSS", "JavaScript"];
array4.unshift("HTML");
console.log(array4);

// 2.

let array5 = [20,30];
array5.unshift(5,10);
console.log(array5);

// 3.

let array6 = [];
array6.unshift("surat");
array6.unshift("gandhinagar");
array6.unshift("ahemdabad");
console.log(array6);

// 4. firat in the array

// 5. Yes the example given in 2nd question.


// # 4

// Create an array of 4 city names. Remove the first city using shift() and print the remaining array and the removed city.
// Create [10, 20, 30, 40]. Call shift() twice and print the final array and both removed values.
// Start with ["Apple", "Banana", "Mango"]. Remove the first element and store it in a variable. Print the variable and the array.
// How is shift() different from pop()?
// What does shift() return?

// 1.

let city = ["surat", "ahemdabad", "vadodara", "dahod"];
let a1 = city.shift();
console.log(city);
console.log(a1);

// 2.

let array7 = [10, 20, 30, 40];
let a = array7.shift();
let b = array7.shift();
console.log(array7,a,b);

// 3.

let fruit1 = ["Apple", "Banana", "Mango"];
let f = fruit1.shift();
console.log(fruit1, "&", f);

// 4. shift() removed 1st element in the array & pop() removed last element in the array.

// 5. shift() returns removed values.


// # 5

// Create an array of 6 fruits. Find the index of a fruit that exists and one that does not exist using indexOf().
// Create an array ["A", "B", "C", "B", "D"]. Print the index of "B" using indexOf().
// Create an array of 4 student names. Check the index of your name (or any name) and print the result.
// What does indexOf() return if the element is not found?
// What will indexOf() return if the element appears more than once in the array?


// 1.

let fruit2 = ["Apple", "Banana", "Mango", "Grapes"];
console.log(fruit2.indexOf("Banana"));     // 1
console.log(fruit2.indexOf("Watermelon")); // -1

// 2. check it nice question.

let abc = ["A", "C", "B", "B", "D"];
console.log(abc.indexOf("B"));

// 3.

let name1 = ["raju","jay","om"]
console.log(name1.indexOf("om"));

// 4. -1

// 5. print the first element's index.

// # 6

// Create an array where one element is repeated 3 times. Use lastIndexOf() to find the last occurrence of that element.
// Create ["X", "Y", "Z", "Y", "X"]. Print the last index of "Y" and "X".
// Create an array of 5 numbers with one number repeated. Find its last index using lastIndexOf().
// How is lastIndexOf() different from indexOf()?
// When would you prefer lastIndexOf() over indexOf()?

// 1.

let array8 = [1,3,5,3,2,6,3];
console.log(array8.lastIndexOf(3));

// 2.

let array9 = ["X", "Y", "Z", "Y", "X"];
console.log(array9.lastIndexOf("X"));
console.log(array9.lastIndexOf("Y"));

// 3.

let array10 = [1,3,5,3,2,6,3];
console.log(array10.lastIndexOf(3));

// 4.

// indexOf gives the first elements index number,
// and lastIndexOf gives the elements last index number.

// 5.

// when i want element's first index number at that time i used indexOf.
// and when i want element's last index number at that time i used lastIndexOf.


// # 7

// Create an array of your friends’ names. Check whether a particular name is present using includes() and print a suitable message.
// Create an array of numbers [11, 22, 33, 44]. Check if 33 and 55 are present using includes().
// Create an array of 4 subjects. Use includes() to check for one subject that exists and one that does not.
// What does includes() return?
// Does includes() work the same way for both numbers and strings?


// 1.

let name = ["om", "raju", "jay"];
console.log(name.includes("om"));  // true

// 2.

let number12 = [11, 22, 33, 44];
console.log(number12.includes(33));  // true
console.log(number12.includes(55));  // false

// 3.

let subjects = ["Maths", "Science", "English", "Physics"];
console.log(subjects.includes("Maths"));

// 4.

// so includes returns boolean values, if element is present in the array answer given is true.
// but element is not in the array element given is false.

// 5.

// No JS do not work same for string and number.

// Example :

let name10 = "JavaScript";

console.log(name10.includes("Java")); // true
console.log(name10.includes("Python")); // false


// # 8.

// Create an array of 5 numbers and reverse it. Print the array before and after reversing.
// Create ["A", "B", "C", "D"]. Reverse the array and print the result.
// Create an array of 4 city names, reverse it, and print the final array.
// Does reverse() create a new array or modify the original one?
// What is the meaning of “in-place” when we say reverse() works in-place?


// 1.

let array11 = [1,2,3,4,5];
console.log(array11);
array11.reverse();
console.log(array11);

// 2.

let array12 = ["A", "B", "C", "D"];
array12.reverse();
console.log(array12);

// 3.

let city01 = ["surat", "ahemdabad", "kalol"];
city01.reverse();
console.log(city01);

// 4.

// Yes reverse is only modify the array not to give new array.

// 5. 

// in JS in place means modify the same array do not create new array for reverse.


// # 9.

// Sort an array of 5 student names alphabetically and print the result.
// Create an array ["Dog", "Cat", "Elephant", "Ant"] and sort it. Print the sorted array.
// Create the array [40, 100, 5, 25] and sort it. Print the result.
// Why does sort() give an incorrect order for the numbers [40, 100, 5, 25]?
// Does sort() change the original array?


// 1.

let student01 = ["om", "raju", "jay"];
student01.sort();
console.log(student01);

// 2.

let animal =  ["Dog", "Cat", "Elephant", "Ant"];
animal.sort();
console.log(animal);

// 3.

let num02 = [40, 100, 5, 25];
num02.sort();
console.log(num02);

// 4.

// because in JS sort convert the number to string that's why it gives the wrong number.

// 5.

// No sort just arrange the elements as it can do it not create a new array.


// # 10.

// Convert an array of 4 programming languages into a string separated by " | ".
// Create ["HTML", "CSS", "JavaScript"]. Join them with " - " and print the string.
// Create an array of 3 of your favorite subjects and join them using " / ".
// What happens if you do not pass any separator to join()?
// What does join() return – an array or a string?


// 1.

var subjects22 = ["HTML", "CSS", "JavaScript", "Java"];
var s = subjects22.join("|");
console.log(s);

// 2.

var subjects01 = ["HTML", "CSS", "JavaScript"];
var s1 = subjects01.join("-");
console.log(s1);

// 3.

var favoriteSubject = ["Maths", "Science", "Physics"];
var fs = favoriteSubject.join("/");
console.log(fs);

// 4.

var sg = [1,2,3,4];
var sp = sg.join();
console.log(sp); // only removes the brackets.

// 5.

// In JS join() return a string.


// # 11.

// Create two arrays of numbers and combine them using concat(). Print the new array and both original arrays.
// Create arr1 = [1, 2] and arr2 = [3, 4]. Use concat() and print the result.
// Create three small arrays and combine all of them using a single concat() call.
// Does concat() change the original arrays?
// Can you combine more than two arrays using one concat() call?

// 1.

let num001 = [1,2];
let num002 = [3,4];
console.log(num001.concat(num002));

// 2.

let num0001 = [1,2];
let num0002 = [3,4];
console.log(num0001.concat(num0002));

// 3. IMP

let num0011 = [1,2];
let num0022 = [3,4];
let num003 = ["om", "raju", "jay"]
console.log(num0011.concat(num0022).concat(num003));

// 4.

// No in JS concat do not change the array it creates a new array.

// 5.

// Yes yopu can also combine the multiple arrays in one single line.


// # 12.

// From the array [5, 10, 15, 20, 25, 30], extract elements from index 2 to 5 using slice().
// Create [10, 20, 30, 40, 50]. Use slice(1, 4) and print both the new array and the original array.
// Create an array of 6 numbers. Extract the first 3 elements using slice() and print them.
// Does slice() modify the original array?
// What happens if you omit the second argument in slice()?


// 1.

let f1 = [5, 10, 15, 20, 25, 30];
let f2 = f.slice(2,5);
console.log(f2);
console.log(f1);

// 2.

let h1 = [10, 20, 30, 40, 50];
let h2 = h1.slice(1,4);
console.log(h1);
console.log(h2);

// 3.

let k = [1,2,3,4,5,6];
let k1 = k.slice(0,4);
console.log(k);
console.log(k1);

// 4.

// No slice do not modify the array. it just get a part of the array, based on requirment.

// 5.

// if you omit the second argument in slice(), it copies elements frome starting to go last index.


// # 13.

// Start with ["Jenil", "Mahir", "Arjun"]. Use splice() to insert "Krishna" between Jenil and Mahir.
// Create [10, 20, 30, 40, 50]. Remove two elements starting from index 1 and insert a new number at that position. Print the final array.
// Create [100, 200, 300]. Use splice() to replace 200 with 250 and print the array.
// What is the main difference between slice() and splice()?
// Does splice() change the original array?


// 1.

let nameA = ["Jenil", "Mahir", "Arjun"];
nameA.splice(1,0,"Krishna");
console.log(nameA);

// 2.

let nameB = [10, 20, 30, 40, 50];
nameB.splice(1,2,22);
console.log(nameB);

// 3.

let nameC = [100,200,300];
nameC.splice(1,1,250);
console.log(nameC);

// 4.

// slice bassically extract elements from index.
// & the splice bassically remove and add both work are doing in one time.

// 5.

// Yes splice the original array.


// # 14.

// Convert an array of your 4 favorite movies into a string using toString() and print it.
// Create [1, 2, 3, 4] and convert it to a string using toString(). Print the result.
// Create an array of 3 subject names and convert it using toString().
// How is toString() different from join()?
// What separator does toString() use by default?


// 1.

let movies = ["dhol", "ironman", "marvel", "one"];
console.log(movies.toString())

// 2.

let num00 = [1,2,3,4];
console.log(num00.toString());

// 3.

let sub = ["Maths", "HTML", "CSS"];
console.log(sub.toString());

// 4.

// toString have default separator ",".
// but join need a separator from them that point is different.

// 5.

// separator => ","


// # 15.

// Create an array of 6 numbers and fill the entire array with the value 10.
// Create [1, 2, 3, 4, 5] and fill it with 0. Print the result.
// Create an array of 4 elements and fill it with the string "Hello".
// Does fill() change the original array?
// Can fill() change only a part of the array?


// 1.

var arrA = [1, 2, 3, 4];
arrA.fill(10);
console.log(arrA);

// 2.

var arrB = [1, 2, 3, 4];
arrB.fill(0);
console.log(arrB); // [0, 0, 0, 0]

// 3.

var arrC = [1, 2, 3, 4];
arrC.fill("Hello");
console.log(arrC);

// 4.

// Yes the fill is change the original array.

// 5.

// Yes let me show you examples.

var arrD = [1, 2, 3, 4];
arrD.fill(0,0,2);
console.log(arrD);

// Thnks!
