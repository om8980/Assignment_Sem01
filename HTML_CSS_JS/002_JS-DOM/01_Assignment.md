```html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="script.js" defer></script>
    
    <style>

        #box{
            border: 2px solid black;
            height: 30px;
            width: 120px;
        }

        #num{
            border: 2px solid black;
            height: 30px;
            width: 30px;
        }

        #alertbtn{
            border: 2px solid black;
            height: 20px;
            width: 20px;
            border-radius: 50px;
        }

        #dark{
            border: 2px solid black;
            height: 30px;
            width: 80px;
            border-radius: 10px;
        }

    </style>


</head>
<body>

        <p>Q.1</p>

    <p id="para">Hello World</p>

    <button id="btn">Click</button>
    

    <p>Q.2</p>

    <h1 id="heading">Hello</h1>

    <button id="btn1">Click</button><br><br>


    <p>Q.3</p>

    <!-- already written in question no.1 -->


    <p>Q.4</p>

    <input type="text" id="text">

    <p id="count01">Characters : 0</p>


    <p>Q.5</p>

    <form id="myForm">
        <input type="text" id="submit" placeholder="Enter your name">

        <button type="submit">submit</button>
    </form>

    <p id="message"></p>


    <p>Q.6</p>

    <p>In class</p>
    <!-- <div id="box">Press Space Key</div> -->


    <p>Q.7</p>

    <div id="num"></div><br>
    <div id="alertbtn"></div><br>
    <button id="plus">+</button>
    <button id="minus">-</button>

    <p>Q.8</p>

    <button id="dark">Dark</button>

</body>
</html>

```

--

```js

// 1.

const p = document.getElementById("para");
const b = document.getElementById("btn");
let c = 0
let count = 0


p.innerHTML = "Hello World"


b.addEventListener("click", function(){

    if(count>=5) {
        p.innerHTML = "Blocked";
        return
    }

    if (c==0) {
        p.innerHTML = "Text is Successfully Show";
        c=1;
    }
    else{
        p.innerHTML = "Hello World";
        c=0
    }
    count++
})


// 2.

let heading = document.getElementById("heading");
let btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function() {
    heading.style.backgroundColor = "red";
    heading.style.color = "yellow";
    heading.style.fontSize = "30px";
})


// 3.

// already written in question no.1

// 4.

let text = document.getElementById("text");
let count01 = document.getElementById("count01")

text.addEventListener("input", function(){

    let a = text.value.length;

    count01.innerHTML = "Characters: " + a;

    if(a>=4){
        count01.innerHTML = "Blocked";
        count01.style.color = "red";
    }
    else{
        count01.style.color = "black"
    }

})


// 5. Imp

let sub = document.getElementById("submit");
let form = document.getElementById("myForm");
let message = document.getElementById("message");

form.addEventListener("submit", function(){

    event.preventDefault(); // Stop the Relode Page

    let name = sub.value;

    message.innerHTML = "Thank You! " + name;

    sub.value = "";
})


// // 6. In The  Class

// let box = document.getElementById("box");

// box.addEventListener("keydown", function(event){

// })


// 7.

let number = document.getElementById("num");
let button1 = document.getElementById("plus");
let button2 = document.getElementById("minus");
let alert = document.getElementById("alertbtn");


let i = 0

button1.addEventListener("click", function(){
    i++
    number.innerHTML = i;
    if(i>=0){
    alert.style.backgroundColor = "green";
    }
    else{
    alert.style.backgroundColor = "red";
    }
})

button2.addEventListener("click", function(){
    i--
    number.innerHTML = i;
    if(number.innerHTML>=0){
    alert.style.backgroundColor = "green";
    }
    else{
        alert.style.backgroundColor = "red";
    }
})

// 9.

let mode = document.getElementById("dark");
let whole = document.body;
let counta = 0

mode.addEventListener("click", function(){
    if(mode.innerHTML === "Dark"){
        whole.style.backgroundColor = "black";
        whole.style.borderColor = "red"
        mode.innerHTML = "Light";
    }
    else{
        whole.style.backgroundColor = "white";
        mode.innerHTML = "Dark";
    }
})

```
