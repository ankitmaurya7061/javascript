// Async Functions
// async & await Keywords

// async fumction return promise
// async ek keyword hai jo function ko asynchronous bana
// deta hai. Iske andar await use kar sakte hain, jisse
// Promise complete hone tak function wait karta hai.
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


let demo = async() => {
    return 5;
}