// await works only with Promises.
// await can be used only inside an async function (or top-level in ES modules).
// It pauses that async function, not the entire JavaScript program.
// It makes asynchronous code look and read like synchronous code.
// It returns the resolved value of the Promise.

// One important clarification: await does not block the
//  whole browser or Node.js. While the async function is
// her events, timers, or user interactions.//  paused, JavaScript can continue handling ot

// With await
// Order Pizza → Wait until it arrives
// Order Burger → Wait until it arrives
// Order Coke → Wait until it arrives

// function getNum(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() =>{
//             let num = Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();

//         },1000);
//     })
// }

// async function demo(){
//     await getNum();
//     await getNum();
//     await getNum();
//     getNum();
//     getNum();
// }

let h1 = document.querySelector("h1");

function changeColor(color, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let num = Math.floor(Math.random() * 5) + 1;

      if (num > 3) {
        return reject("Promise Rejected");
      }

      h1.style.color = color;
      console.log(`Color changed to ${color}`);
      resolve("Color Changed");
    }, delay);
  });
}

async function demo() {
  try {
    await changeColor("red", 1000);
    await changeColor("orange", 1000);
    await changeColor("yellow", 1000);
    await changeColor("green", 1000);

    console.log("All colors changed successfully!");
  } catch (err) {
    console.log(err);
    alert(err);
  }
}
