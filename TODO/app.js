let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function(){
    let item = document.createElement("li")
    item.innerText = inp.value

    let delbtn  = document.createElement("button");
    delbtn.innerText = "delete"
    delbtn.classList.add("delete");

    item.appendChild(delbtn)
    ul.appendChild(item)
    inp.value = ""
});

// let delbtn = document.querySelectorAll("delete");
// for(delbt of delbtn){
//     delbtn.addEventListener("click", function(){
          
//     })
// }

ul.addEventListener("click", function(){
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("delete")
    }
})