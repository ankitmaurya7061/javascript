function BankAccount(customerName, balance, branch) {
    this.customerName = customerName;
    this.balance = Number(balance);
    this.branch = branch;
    this.accountNumber = Date.now();

    // this.deposit = function (amount) {
    //     this.balance += amount;

    // };

    // this.withdraw = function (amount) {
    //     this.balance -= amount;

    // };
    BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
    };
    BankAccount.prototype.withdraw = function (amount) {
        this.balance -= amount;
    };

}

function CurrentAccount(customerName, balance) {
    // this.customerName = customerName;
    // this.balance = Number(balance);
    // this.accountNumber = Date.now();
    BankAccount.call(this, customerName, balance);
    this.transctionlimit = 5000

    this.takeBusinessLoan = function(amount){
        console.log("loan of: "+ amount)
    };
}

CurrentAccount.prototype.takeBusinessLoan = function(amount){
    console.log("Loan"+ amount)
}

const raju = new CurrentAccount("raju", 1000);
console.log(raju)

raju.takeBusinessLoan(100000)
const shayam = new CurrentAccount("shayam", 1000);
console.log(shayam)
shayam.takeBusinessLoan(500000)



function SavingAccount(customerName, balance) {
    // this.customerName = customerName;
    // this.balance = Number(balance);
    // this.accountNumber = Date.now();
    BankAccount.call(this, customerName, balance);
    this.transctionlimit = 5000
}

SavingAccount.prototype.takeBusinessLoan = function(amount){
    console.log("Loan"+ amount)
}

const raam = new SavingAccount("Ram", 1000)
console.log(raam)

// 
function SavingAccount(customerName, balance, branch) {
    transictionLimit = 1000

    constructor(customerName, balance, branch){
        super(customerName, balance)
        this.accountNumber
        this.branch = branch
    }
    takingPersonal(amount){
        console.log("Taking Personal loan"+ amount)
    }
}

const raam = new SavingAccount("Ram", 1000)
console.log(raam)