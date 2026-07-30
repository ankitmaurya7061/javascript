let q = document.querySelector("h1");
q.addEventListener("click", function(){
    console.log(this.innerText);
    this.style.backgroundColor = "blue";
})

//Window object
console.log(this)  


// Window object (non strict mode)
function abc(){
  console.log(this)
}

abc()

// Strict mode removes the default window binding
// "use strict"
function xyz(){
  console.log(this)
}

xyz()


// this = object name
const student = {
  name : "Rahul",
  showName: function(){
    console.log(this)
  }
}

student.showName()


function showCity(){
  console.log(this.city)
}

const u1 = {
  city: "Indore",
  show: ()=>{
    console.log(this)
  }
}

u1.show()

const u2 = {
  city: "Noida",
  showCity 
}

// u1.showCity()   //Indore
u2.showCity()  //Noida


const u3 = {
  name : "Shreyansh",
  address:{
    city: "Indore",
    show(){
      console.log(this.city)
    }
  }
}


{/* <button id="btn"></button> */}

const btn = document.getElementById("btn")
btn.addEventListener("click",function(){
  console.log(this)
})

// this = new object 
function Employee(){
  this.name = name
}

const e1 = new Employee("John")
console.log(e1)

const e2 = new Employee("Bob")
console.log(e2)

// Employee{
//   name : "John"
// }

// Employee{
//   name : "Bob"
// }



const User = {
  fname:"Shreyansh",
  lname:"Sahu",
  printFullName : function(){
    console.log(this)
  }
}

User.printFullName()

const printname = User.printFullName
printname()




// globally this -> Window Object 
// function normally call -> Window Object 
// Object -> Object 
// Constructor function  -> Object 
// Object -> normal function -> Window Object