// Async Functions
// async & await Keywords

// async fumction return promise
async function greet(){
    return "hello"
}

greet()
.then((result) =>{
    console.log("promise was resolved")
})
.catch((err)=>{
    console.log("promise was rejercted")
})