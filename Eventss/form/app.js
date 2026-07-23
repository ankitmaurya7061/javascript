// let forr = document.querySelector("form");

// form.addEventListener("submit", function(){
//     alert("form submit sucessfully")
// })



// Extract form data
// forr.addEventListener("button", function(event){
//     event.preventDefault();

//     let inp = document.querySelector("input");
//     console.dir(inp);
//     console.log(inp.value);
// })

// What is forms?
// typing  --> values change, rset

// submit - form submit
// reset - form reset
// input for every character it will type or live values
// change - final values
// focus - when u click input box



// const form = document.getElementById('form')

// form.addEventListener('submit' , (e)=>{
//     e.preventDefault();
//     let name = document.getElementById('name')
//     console.log(name)
// })


// const box = document.getElementById('box')

// box.addEventListener('input',()=>{
// document.getElementById('result').innerText = box.value
// })


// // focus
// const box = document.getElementById('box')
// box.addEventListener('focus', ()=>{
//     box.style.background = "yellow"
// })

// // blur
// const box = document.getElementById('box')
// box.addEventListener('blur', ()=>{
//     box.style.background = "black"
// })

// invalid
// const name = document.getElementById('name')
// name.addEventListener('invalid', ()=>{
//     alert("Name is required")
// })

// // select

document.querySelector("input").addEventListener('select', ()=>{
    alert('Text selected')
})