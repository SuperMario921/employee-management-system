// Coding Challenge 06

//Step 2
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    
    describe() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

//Step 3
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }

    describe() {
        return `${this.name} manages ${this.teamSize} people in the ${this.department} department.`;
    }
}

//Step 4
const e1 = new Employee("Jillian", "HR");
const e2 = new Employee("Edward", "Engineering");
const e3 = new Employee("Daniel", "Customer Service")
const m1 = new Manager("Andrew", "Billing", 8);
const m2 = new Manager("Peter", "Insurance", 5)

//Step 5
class Company {
    constructor() {
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee); 
    }

    listEmployees() {
        this.employees.forEach(emp => console.log(emp.describe()));
    }
}

//Step 6
const marioshop = new Company();
marioshop.addEmployee(e1);
marioshop.addEmployee(e2);
marioshop.addEmployee(e3);
marioshop.addEmployee(m1);
marioshop.addEmployee(m2);

marioshop.listEmployees();
