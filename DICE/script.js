const dice = document.getElementById("dice");
const rollBtn = document.getElementById("rollBtn");
const result = document.getElementById("result");
const count = document.getElementById("count");
const history = document.getElementById("history");


let rollCount = 0;


const diceFaces = [
    "⚀",
    "⚁",
    "⚂",
    "⚃",
    "⚄",
    "⚅"
];


rollBtn.addEventListener("click",()=>{


    // random number 1-6
    let random = Math.floor(Math.random()*6);


    // change dice
    dice.innerHTML = diceFaces[random];


    // show result
    result.innerHTML = 
    `Result: ${random+1}`;


    // increase count
    rollCount++;

    count.innerHTML =
    `Rolls: ${rollCount}`;


    // history
    let li = document.createElement("li");

    li.innerHTML =
    `Roll ${rollCount}: ${random+1}`;


    history.appendChild(li);


});