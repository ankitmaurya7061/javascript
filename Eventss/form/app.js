let forr = document.querySelector("form");

// form.addEventListener("submit", function(){
//     alert("form submit sucessfully")
// })



// Extract form data
forr.addEventListener("button", function(event){
    event.preventDefault();

    let inp = document.querySelector("input");
    console.dir(inp);
    console.log(inp.value);
})
