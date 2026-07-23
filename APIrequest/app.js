// let url = "https://catfact.ninja/fact"

// fetch(url)
// .then((res) =>{
//     return res.json();
// })
// .then((data)=>{
//     console.log(data.fact);
//     return fetch(url);
// })
// .then((res) =>{
//     return res.json();
// })
// .then((data2)=>{
//     console.log(data2.fact);
// })
// .catch((err) => {
//     console.log(err)
// })

// console.log("hello Ankit")


// USING ASYNC
let url = "https://catfact.ninja/fact"

async function getFacts(){
    try{
        let res = await fetch(url);
        let data = await res.json();
        console.log(res);
    }
    catch(err){
        console.log(err);
    }
    console.log("jii");
}