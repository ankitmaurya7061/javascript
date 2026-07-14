let q = document.querySelector("h1");
q.addEventListener("click", function(){
    console.log(this.innerText);
    this.style.backgroundColor = "blue";
})