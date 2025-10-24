function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("Alice", 25);
const person2 = new Person("Bob", 30);
const person3 = new Person("Charlie", 22);

console.log(person1); 
console.log(person2); 
console.log(person3); 


function Person(name, age) {
  this.name = name;
  this.age = age;


  this.greet = function() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  };
}

const person4 = new Person("Alice", 25);
const person5 = new Person("Bob", 30);


console.log(person4.greet()); 
console.log(person5.greet()); 


function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;

  this.getDetails = function() {
    return `Car: ${this.brand} ${this.model} (${this.year})`;
  };
}

const car1 = new Car("Toyota", "Camry", 2020);
const car2 = new Car("Tesla", "Model S", 2023);

console.log(car1.getDetails());
console.log(car2.getDetails()); 

function Product(name, quantity) {
  this.name = name;
  this.quantity = quantity;

  this.updateQuantity = function(amount) {
    this.quantity += amount;
    console.log(`${this.name} updated quantity: ${this.quantity}`);
  };
}

const item1 = new Product("Notebook", 10);
const item2 = new Product("Pen", 20);

item1.updateQuantity(5);  
item2.updateQuantity(-3);  

function BankAccount(accountNumber, balance) {
  this.accountNumber = accountNumber;
  this.balance = balance;

  this.deposit = function(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited ₹${amount}. New balance: ₹${this.balance}`);
    } else {
      console.log("Deposit amount must be positive.");
    }
  };


  this.withdraw = function(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrew ₹${amount}. New balance: ₹${this.balance}`);
    } else {
      console.log("Invalid withdrawal amount or insufficient funds.");
    }
  };
}

const myAccount = new BankAccount("1234567890", 5000);

myAccount.deposit(1500); 
myAccount.withdraw(2000);
myAccount.withdraw(6000);   

function User(name = "Guest", age = 18) {
  this.name = name;
  this.age = age;

  this.introduce = function() {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  };
}

const user1 = new User("Alice", 25);   
const user2 = new User();              

console.log(user1.introduce()); 
console.log(user2.introduce()); 

function Student(name, grades) {
  this.name = name;
  this.grades = grades;

  this.getAverage = function() {
    if (this.grades.length === 0) return 0;
    const total = this.grades.reduce((sum, grade) => sum + grade, 0);
    return total / this.grades.length;
  };
}

const student1 = new Student("Anjali", [85, 90, 78, 92]);
const student2 = new Student("Ravi", [70, 65, 80]);
console.log(`${student1.name}'s average grade: ${student1.getAverage()}`); 
console.log(`${student2.name}'s average grade: ${student2.getAverage()}`); 

function Book(title, author, price) {
  this.title = title;
  this.author = author;
  this.price = price;
}

const books = [
  new Book("The Alchemist", "Paulo Coelho", 350),
  new Book("Atomic Habits", "James Clear", 499),
  new Book("Ikigai", "Héctor García", 299),
  new Book("Deep Work", "Cal Newport", 550)
];

function filterBooksByPrice(maxPrice) {
  return books.filter(book => book.price <= maxPrice);
}

const affordableBooks = filterBooksByPrice(400);

console.log(" Books priced at ₹400 or less:");
affordableBooks.forEach(book => {
  console.log(`- "${book.title}" by ${book.author} — ₹${book.price}`);
});

function Employee(name, department) {
  this.name = name;
  this.department = department;
}

Employee.prototype.getDetails = function() {
  return `${this.name} works in the ${this.department} department.`;
};

function Manager(name, department, teamSize) {
  Employee.call(this, name, department);
  this.teamSize = teamSize;
}

Manager.prototype = Object.create(Employee.prototype);

Manager.prototype.constructor = Manager;

Manager.prototype.getTeamInfo = function() {
  return `${this.name} manages a team of ${this.teamSize} people.`;
};


const emp1 = new Employee("Ravi", "Sales");
const mgr1 = new Manager("Priya", "Marketing", 8);

console.log(emp1.getDetails());  
console.log(mgr1.getDetails());       
console.log(mgr1.getTeamInfo());      


function ShoppingCart() {
  this.products = [];

  this.addProduct = function(name, price) {
    this.products.push({ name, price });
    console.log(`Added: ${name} - ₹${price}`);
  };

  this.removeProduct = function(name) {
    const index = this.products.findIndex(product => product.name === name);
    if (index !== -1) {
      const removed = this.products.splice(index, 1)[0];
      console.log(`Removed: ${removed.name}`);
    } else {
      console.log(`Product not found: ${name}`);
    }
  };

  this.getTotalPrice = function() {
    return this.products.reduce((total, product) => total + product.price, 0);
  };

  this.showCart = function() {
    console.log(" Shopping Cart:");
    this.products.forEach(product => {
      console.log(`- ${product.name}: ₹${product.price}`);
    });
    console.log(` Total: ₹${this.getTotalPrice()}`);
  };
}

const cart = new ShoppingCart();
cart.addProduct("Notebook", 120);
cart.addProduct("Pen", 30);
cart.addProduct("Bag", 850);
cart.removeProduct("Pen");
cart.showCart();


function Vehicle(type, brand, year) {
  this.type = type;
  this.brand = brand;
  this.year = year;
}

function createVehicle(type, brand, year) {
  const newVehicle = new Vehicle(type, brand, year); 
  return newVehicle;
}

const vehicle1 = createVehicle("Car", "Hyundai", 2022);
const vehicle2 = createVehicle("Bike", "Royal Enfield", 2020);

console.log(vehicle1);
console.log(vehicle2); 
