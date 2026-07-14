// // let btn = document.querySelector("button");
// let forr = document.querySelector("form");

// forr.addEventListener("submit", function(event){
//     event.preventDefault();

//     let inp = document.querySelector("input")
//     console.dir(inp)

// })


let forr = document.querySelector("form");

forr.addEventListener("submit", function(event) {
    event.preventDefault();
});

let user = document.querySelector("#user");

user.addEventListener("change", function() {
    console.log("Input changed");
    console.log("Final value:", this.value);
});

user.addEventListener("input", function() {
    console.log("Input event");
    console.log("Current value:", this.value);
});
