// Q1. Student Result Processing (reduce + Classes)

class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        if (this.marks.length === 0) {
            throw new Error("Marks list cannot be empty.");
        }

        const total = this.marks.reduce((sum, mark) => sum + mark, 0);
        const average = total / this.marks.length;

        let grade;
        if (average >= 80) grade = "A";
        else if (average >= 60) grade = "B";
        else if (average >= 40) grade = "C";
        else grade = "F";

        return { average: average.toFixed(2), grade };
    }
}

const students = [
    new Student("Aarav", [85, 90, 88, 92]),
    new Student("Meera", [70, 65, 75, 68]),
    new Student("Kabir", [30, 42, 35, 38])
];

students.forEach(student => {
    const result = student.calculateAverage();
    console.log(`${student.name}: Average = ${result.average}, Grade = ${result.grade}`);
});
