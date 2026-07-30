function BankAccount(customerName, balance) {
    this.customerName = customerName;
    this.balance = Number(balance);
    this.accountNumber = Date.now();

    // this.deposit = function (amount) {
    //     this.balance += amount;

    // };

    // this.withdraw = function (amount) {
    //     this.balance -= amount;

    // };
}

BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
    };
BankAccount.prototype.withdraw = function (amount) {
        this.balance -= amount;
    };

const accounts = [];

const btn = document.getElementById("createBtn");

btn.addEventListener("click", function () {

    const name = document.getElementById("customerName").value;
    const balance = document.getElementById("createBalance").value;

    const account = new BankAccount(name, balance);

    accounts.push(account);

    console.clear();
    console.log(accounts);

    document.getElementById("customerName").value = "";
    document.getElementById("createBalance").value = "";
});

// deposite
const depo = document.getElementById("depositBtn");

depo.addEventListener("click", function () {

    const name = document.getElementById("depositAcc").value;
    const balance = document.getElementById("depositAmount").value;

    let account = acount[0];

    console.clear();
    console.log(accounts);

    document.getElementById("customerName").value = "";
    document.getElementById("createBalance").value = "";
});

// class BankAccount{
//     customerName;
//     accountNumber;
//     balance = 0;

//     constructor(customerName,balance=0){
//         this.customerName = customerName
//         this.accountNumber = Date.now();
//         this.balance = balance;
//     }
//     deposite(amount){
//         this.balance += amount;
//     }

//     withdraw(amount){
//         this.balance -= amount;
//     }

// }

// const emma = new  BankAccount("Emma", 1000);

// emma.deposite(500);
// emma.withdraw(200);
// console.log(emma);