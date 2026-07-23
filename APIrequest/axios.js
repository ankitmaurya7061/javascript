// Axios is a library to make HTTP request
let btn = document.querySelector("button");

let url = "https://catfact.ninja/fact";

btn.addEventListener("click", async () => {
    let fact = await getFacts();
    console.log(fact);
});

async function getFacts() {
    try {
        let res = await axios.get(url);
        return res.data.fact;
    } catch (e) {
        console.log("Error:", e);
        return "No fact found!";
    }
}