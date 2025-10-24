function Employee(name, position, salary) {
  this.name = name;
  this.salary = salary;

  this.increaseSalary = function(amount) {
    if (amount > 0) {
      this.salary += amount;
      console.log(`${this.name}'s salary increased by ₹${amount}. New salary: ₹${this.salary}`);
    } else {
      console.log("Increase amount must be positive.");
    }
  };
}

const employees = [
  new Employee("Aarav", "Software Engineer", 60000),
  new Employee("Divya", "Project Manager", 85000),
  new Employee("Kiran", "UI/UX Designer", 50000)
];

employees[0].increaseSalary(5000);

console.log("Employee Records:");
console.table(employees);
