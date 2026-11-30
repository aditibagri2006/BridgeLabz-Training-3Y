// Q4. Employee Inheritance + Runtime Polymorphism

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} is completing general ${this.department} tasks.`;
    }
}

class Manager extends Employee {
    work() {
        return `${this.name} is managing the ${this.department} team and planning work.`;
    }
}

const employees = [
    new Employee("Riya", "Development"),
    new Manager("Arjun", "Development"),
    new Employee("Neha", "Human Resources"),
    new Manager("Karan", "Sales")
];

// Same method call, different behavior depending on the object's class.
employees.forEach(employee => console.log(employee.work()));
