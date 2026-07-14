// document.getElementById("title").innerHTML = "PU";
// console.log("hello g")

// let h1 = document.querySelector("h1");
// h1.innerHTML = "PU"

// h1.addEventListener("click", function(event){
//     console.log("hello")
//     h1.innerHTML = "hellow"
// });


let button = document.querySelector("button");
button.innerHTML = "Push"

button.addEventListener("click", function(){
    let h1 = document.querySelector("h1");
    h1.innerHTML = Math.random()*10;
})