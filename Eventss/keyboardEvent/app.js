let btn = document.querySelector("button");

btn.addEventListener("click", function(event){
    console.log("button clicked")
})


// let inp = document.querySelector("input")
// inp.addEventListener("keydown", function(){
//     console.log("key was pressed")
// })


// let inp = document.querySelector("input")
// inp.addEventListener("keyup", function(){
//     console.log("key was pressed")
// })

let inp = document.querySelector("input")
inp.addEventListener("keyup", function(event){
    console.log("code =", event.code);
    if(event.code == "ArrowUp"){
        console.log("character moves forward")
    }
    else if(event.code == "ArrowDown"){
        console.log("Character moves arrow down")
    }
    else if(event.code == "ArrowRight"){
        console.log("Character moves right")
    }
    else{
        console.log("character moves left")
    }
})

