h1 = document.querySelector("h1");

// setTimeout(() =>{
//     h1.style.color = "red";
// }, 1000);

// setTimeout(() =>{
//     h1.style.color = "green";
// }, 3000);

// setTimeout(() =>{
//     h1.style.color = "green";
// }, 6000);


// function changeColor(color, delay){
//     setTimeout(() => {
//         h1.style.color = color;
//     }, delay);
// }
// changeColor("red" , 1000);
// changeColor("green" , 2000);
// changeColor("blue" , 3000);


// function changeColor(color, delay, nextColorChange){
//     setTimeout(() => {
//         h1.style.color = color;
//         nextColorChange();
//     }, delay);
// }
// //CallBackHell
// changeColor("red" , 1000, () =>{
//     changeColor("green" , 2000, () =>{
//         changeColor("blue" , 3000);
//     });
// });


// this is very commplex to understand so that here 
//  wee are using promises where have two situation success, faliure
// function savetoDb(data,success, failure){
//     let internetSpeed  = Math.floor(Math.random()*10) +1;
//     if(internetSpeed > 4){
//         success();
//     }else{
//         faliure();
//     }
// }

// savetoDb0("Ankit",
//     () => {
//         console.log("success: your was saved");
//         savetoDb("Golu",
//             () => {
//                 console.log("success2: data 2 saved");
//             },
//             () => {
//                 console.log("Faliure: weak connection");
//             }
//         );
//     },
//     () => {
//         console.log("faliure : weak connection");
//     }
// );


// this the real use of promise
function savetoDb(data){
    return new Promise((success, faliure) =>{
        let internetSpeed = Math.floor(Math.random()*10) +1;
        if(internetSpeed > 4){
            success("success: data was saved");
        }
        else{
            faliure("faliure: weak connection");
        }
    });
}


let req = savetoDb("Ankit"); //promise is a object
request
.then(() => {
    console.log("promise was resolve");
    console(request);
})
.catch(() =>{
    console.log("promise was rejected");
    console(request);
});