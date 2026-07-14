// let btn = document.querySelector("button");
// console.log(btn);

// btn.onclick = function(){
//     console.log("button waas clicked");
// }


// Event listeners
// let bts = document.querySelectorAll("button");

// for(btn of bts){
//     // btn.addEventListener("click", sayHello);
//     // btn.addEventListener("click", sayName);
//     btn.addEventListener("dblclick", sayName);
// }

// function sayHello(){
//     alert("Hello");
// }

// function sayName(){
//     alert("Hey")
// }


// Activity 
let btn = document.querySelector("button");

btn.addEventListener("click", function(){
    let h1 = document.querySelector("h1");
    // console.log("generate random color");
    let random = getRandomColor();
    h1.innerText = random;
    console.log("Generate color");
    
    let div = document.querySelector("div");
    div.style.backgroundColor = random;
});

function getRandomColor(){
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}