function Student (name){
    this.name = name;
    // this.sayHello = function(){
    //     console.log("hello", + this.name);
    // }
}

Student.prototype.test = "this is a proto";
Student.prototype.sayHello = function(){
        console.log("hello", this.name);
    }

const s1 = new Student("John");
const s2 = new Student("Bob");
console.log(s1.sayHello());
console.log(s2.sayHello());
