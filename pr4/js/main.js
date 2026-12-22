// Практична робота #4, варіант 1: "Система управління курсами"
// Робота з об'єктами в JavaScript. Прототипне наслідування
// Виконав: Алімов Максим, ТК-41
// Приклад: онлайн-академія цифрового малювання

// ============ Базовий прототип зі спільними методами ============
const academyBase = {
    // повертає імена зі списку одним рядком
    listNames(items) {
        return items.length ? items.map((item) => item.name).join("; ") : "поки що нічого";
    },
    // коротка візитівка об'єкта
    describe() {
        console.log(`[${this.kind}] ${this.name}`);
    }
};

// ============ Course ============
function Course(name) {
    this.name = name;
    this.students = [];
}
Course.prototype = Object.create(academyBase);
Course.prototype.constructor = Course;
Course.prototype.kind = "Курс";

Course.prototype.enroll = function (student) {
    this.students.push(student);
    student.courses.push(this); // зв'язок працює в обидва боки
};

Course.prototype.enrollMany = function (...students) {
    students.forEach((student) => this.enroll(student));
};

Course.prototype.printRoster = function () {
    console.log(`Курс «${this.name}», учасників ${this.students.length}: ${this.listNames(this.students)}`);
};

// ============ Teacher ============
function Teacher(name) {
    this.name = name;
    this.courses = [];
}
Teacher.prototype = Object.create(academyBase);
Teacher.prototype.constructor = Teacher;
Teacher.prototype.kind = "Викладач";

Teacher.prototype.assign = function (course) {
    this.courses.push(course);
};

Teacher.prototype.printCourses = function () {
    console.log(`${this.name} веде курси: ${this.listNames(this.courses)}`);
};

// ============ Student ============
function Student(name) {
    this.name = name;
    this.courses = [];
}
Student.prototype = Object.create(academyBase);
Student.prototype.constructor = Student;
Student.prototype.kind = "Студент";

Student.prototype.printCourses = function () {
    console.log(`${this.name} навчається на курсах: ${this.listNames(this.courses)}`);
};

// ============ Тестові об'єкти ============
const sketching = new Course("Основи скетчингу");
const procreate = new Course("Цифровий портрет");
const concept = new Course("Концепт-арт для ігор");

const teacherOne = new Teacher("Ірина Мельник");
const teacherTwo = new Teacher("Тарас Бондар");
teacherOne.assign(sketching);
teacherOne.assign(procreate);
teacherTwo.assign(concept);

const marta = new Student("Марта Кравець");
const danylo = new Student("Данило Шевчук");
const ruslana = new Student("Руслана Гнатів");
sketching.enrollMany(marta, danylo, ruslana);
procreate.enrollMany(marta, ruslana);
concept.enroll(danylo);

console.log("=== Візитівки ===");
concept.describe();    // [Курс] Концепт-арт для ігор
teacherTwo.describe(); // [Викладач] Тарас Бондар
danylo.describe();     // [Студент] Данило Шевчук

console.log("=== Склад курсів ===");
sketching.printRoster(); // Курс «Основи скетчингу», учасників 3: Марта Кравець; Данило Шевчук; Руслана Гнатів
procreate.printRoster(); // Курс «Цифровий портрет», учасників 2: Марта Кравець; Руслана Гнатів
concept.printRoster();   // Курс «Концепт-арт для ігор», учасників 1: Данило Шевчук

console.log("=== Курси викладачів ===");
teacherOne.printCourses(); // Ірина Мельник веде курси: Основи скетчингу; Цифровий портрет
teacherTwo.printCourses(); // Тарас Бондар веде курси: Концепт-арт для ігор

console.log("=== Курси студентів ===");
marta.printCourses();   // Марта Кравець навчається на курсах: Основи скетчингу; Цифровий портрет
danylo.printCourses();  // Данило Шевчук навчається на курсах: Основи скетчингу; Концепт-арт для ігор

console.log("=== Прототипне наслідування ===");
console.log(academyBase.isPrototypeOf(sketching));  // true
console.log(academyBase.isPrototypeOf(teacherOne)); // true
console.log(ruslana instanceof Student);            // true
console.log(ruslana instanceof Course);             // false
console.log("describe" in ruslana);                 // true: метод знайдено в ланцюжку прототипів
console.log(Object.hasOwn(ruslana, "describe"));    // false: у самому об'єкті його немає
console.log(Object.getPrototypeOf(Student.prototype) === academyBase); // true
