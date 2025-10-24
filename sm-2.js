// BankAccount Constructor Function
function BankAccount(accountNumber, balance) {
  this.accountNumber = accountNumber;
  this.balance = balance;

  this.deposit = function(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`₹${amount} deposited. New balance: ₹${this.balance}`);
    } else {
      console.log("Deposit amount must be positive.");
    }
  };


  this.withdraw = function(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(`₹${amount} withdrawn. New balance: ₹${this.balance}`);
    } else {
      console.log("Insufficient balance or invalid amount.");
    }
  };


  this.checkBalance = function() {
    console.log(`Current balance: ₹${this.balance}`);
  };
}

const myAccount = new BankAccount("ACC123456", 5000);

myAccount.checkBalance();
myAccount.deposit(1500);     
myAccount.withdraw(2000);     
myAccount.withdraw(6000);     
