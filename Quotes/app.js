let quotes = [
    "Success is not final, failure is not fatal.",
    "Believe in yourself.",
    "Never stop learning.",
    "Dream big and work hard.",
    "Consistency beats motivation.",
    "The best time to start was yesterday. The next best time is today.",
    "Code. Learn. Repeat.",
    "Small progress is still progress."
];

let btn = document.querySelector("button");

btn.addEventListener("click", function(){
    let h2 = document.querySelector("h2");

    let randomIndex = Math.floor(Math.random() * quotes.length);

    h2.innerHTML = quotes[randomIndex];
})

