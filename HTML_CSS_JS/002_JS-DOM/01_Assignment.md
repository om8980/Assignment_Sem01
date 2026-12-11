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

    <!-- Q.1 -->

    <p id="para">Hello World</p>

    <button id="btn">Click</button>
    

    <!-- Q.2 -->

    <h1 id="heading">Hello</h1>

    <button id="btn1">Click</button><br><br>


    <!-- Q.3 -->

    <!-- already written in question no.1 -->


    <!-- Q.4 -->

    <input type="text" id="text">

    <p id="count01">Characters : 0</p>


    <!-- Q.5 -->

    <form id="myForm">
        <input type="text" id="submit" placeholder="Enter your name">

        <button type="submit">submit</button>
    </form>

    <p id="message"></p>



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

```
