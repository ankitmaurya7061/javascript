// Q1. Reference Copy (=)
let student = {
    name: "Ankit",
    age: "20"
};

let student2 = student;
student2.name = "Golu";
console.log(student);
console.log(student2);

// Q2. Shallow Copy
let employee = {
    name : "asdf",
    department: "Btech"
};

let emp = {...employee};
emp.name = "qwerty"
console.log(employee)
console.log(emp)


// Q3. Shallow Copy with Nested Object
let user = {
    name: "hello",

    address : {
        city: "delhi",
        pincode: "1234"
    }
}

let users = {...user}
users.city = "dd"
console.log(users)
console.log(user)

// Q4. Deep Copy
let user1 = structuredcopy(user)
console.log(user1)



// Q5. Bank Account
let Bank = {
    accountHolder : "Ankti",
    balance : "1234567890"

    deposit(amount){

    }
};

this.balance = "123213"



// Q1. Reference Copy (=)
// ----------------------
// Create an object student1 with:
// - name
// - age

// Assign it to student2 using (=).

// Tasks:
// 1. Change student2.name.
// 2. Print both objects.
// 3. Explain why both objects changed.


// Q2. Shallow Copy
// ----------------
// Create an object employee with:
// - name
// - department

// Tasks:
// 1. Create a shallow copy using the spread operator (...).
// 2. Change the department in the copied object.
// 3. Print both objects.
// 4. Explain why the original object did or did not change.


// Q3. Shallow Copy with Nested Object
// -----------------------------------
// Create an object user with:
// - name
// - address
//     - city
//     - pincode

// Tasks:
// 1. Create a shallow copy using the spread operator.
// 2. Change address.city in the copied object.
// 3. Print both objects.
// 4. Explain why both objects show the same city.


// Q4. Deep Copy
// -------------
// Using the same user object:

// Tasks:
// 1. Create a deep copy using structuredClone().
// 2. Change address.pincode in the copied object.
// 3. Print both objects.
// 4. Explain why the original object did not change.

// Q5. Bank Account
// ----------------
// Create an object with:
// - accountHolder
// - balance

// Create methods:
// 1. deposit(amount)
// 2. withdraw(amount)

// Requirements:
// - Update balance using this.balance.
// - Print balance after every transaction.
