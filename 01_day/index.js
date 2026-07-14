
// console.log("hello")
// alert("hello")
// var a = 10
// var b = 29

// variables container(var, let, const)

// variable decclaration
// var a

// Intialization
// a = 12
// console.log(a)

// Using var keyword we can re-initialization the variable
// var b= 15
// x = 12
// console.log(x)

// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return true
//     }
//     return false
// }

// // Test cases
// console.log(isLeapYear(2024))  // true
// console.log(isLeapYear(2023))  // false
// console.log(isLeapYear(2000))  // true
// console.log(isLeapYear(1900))  // false


// s = "Ankit"
// for(let i=0; i<5;i++){
//     console.log(s)
// }



// String

// let str1 = "Ankit"
// // let str2 = new String("abc")
// let str2 = `parul`

// console.log(str1)



// let name = "Ankit";
// let age = 100
// let course = "Btech"

// console.log("Welcome " +name+ " My age is " +age+ " and my course is" +course)
// console.log(`Welcome  ${name}  My age is  ${age}  and my course is ${course}`)


// Methods

// let name = "Ankit"
// console.log(name.length)


// Concate
// let name = "Ankit"
// let lname = "Maurya"
// console.log(name+lname)

// charAt()
let name= "Ankit Maurya"
console.log(name.charAt(3))
// Common JavaScript String methods (examples)
const s = "  Hello, World!  "

console.log("1"+ s.length)
console.log(s.charAt(1))
console.log(s.concat(' Nice to meet you'))
console.log(s.includes('World'))
console.log(s.indexOf('l'))

console.log(s.slice(2,-4))

// Substrin(start, end) -> start: inclusive; end: exclusive
// we  can't include negative
console.log(s.substring(2,9))

console.log(s.substr(2,3))

console.log(s.trim())

console.log(s.replace('Hello','Hi'))

// console.log(s.toLowerCase())
// console.log(s.toUpperCase())
// console.log(s.trimStart())
// console.log(s.trimEnd())
// console.log(s.split(','))
// console.log(s.search('World'))
// console.log(s.trim().repeat(2))
// console.log('padStart(20, "*") ->', s.trim().padStart(20,'*'))
// console.log('padEnd(20, "-") ->', s.trim().padEnd(20,'-'))
// console.log('valueOf ->', s.valueOf())
// console.log('toString ->', s.toString())
