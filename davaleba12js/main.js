class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  getAge() {
    return this.age;
  }

  getInfo() {
    return `სახელი გვარი: ${this.getFullName()}, ასაკი: ${this.getAge()} წელი`;
  }
}

class Employee extends Person {
  #salary;

  constructor(firstName, lastName, age, position, salary) {
    super(firstName, lastName, age);
    this.position = position;
    this.#salary = salary;
  }

  getSalary() {
    return this.#salary;
  }

  getSalaryInfo() {
    return `ხელფასი: ${this.#salary} ლარი`;
  }

  getInfo() {
    return `${super.getInfo()}, პოზიცია: ${this.position}, ${this.getSalaryInfo()}`;
  }
}

class Manager extends Employee {
  constructor(firstName, lastName, age, position, salary) {
    super(firstName, lastName, age, position, salary);
    this.team = [];
  }

  addEmployee(employee) {
    this.team.push(employee);
  }

  getSalaryInfo() {
    return `${super.getSalaryInfo()}, გუნდის ზომა: ${this.team.length}`;
  }

  getAverageSalary() {
    if (this.team.length === 0) {
      return 0;
    }

    let total = 0;

    this.team.forEach((employee) => {
      total += employee.getSalary();
    });

    return total / this.team.length;
  }
}

function printPersonInfo(person) {
  console.log(person.getInfo());
}

const person = new Person("საბა", "შირინოვი", 18);

const employee = new Employee(
  "გიორგი",
  "ბერიძე",
  25,
  "Frontend Developer",
  2500,
);

const employee2 = new Employee(
  "ნიკა",
  "მაისურაძე",
  24,
  "Backend Developer",
  3500,
);

const manager = new Manager("დავით", "გელაშვილი", 35, "Manager", 5000);

manager.addEmployee(employee);
manager.addEmployee(employee2);

printPersonInfo(person);
printPersonInfo(employee);
printPersonInfo(manager);

console.log(`გუნდის საშუალო ხელფასი: ${manager.getAverageSalary()} ლარი`);
