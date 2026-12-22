// Лабораторна робота #10. Цикли та розгалуження в JavaScript
// Виконав: Алімов Максим, ТК-41

// Відповіді для перевірки через node, де немає вікна prompt
const testAnswers = ["5", "2", "3", "5",
    "+", "20", "6", "-", "20", "6", "*", "20", "6", "/", "20", "6", "%", "20", "6",
    "/", "20", "0", "^", "20", "6", "end"];

function input(question) {
    if (typeof window === "undefined") {
        return testAnswers.shift();
    }
    return window.prompt(question);
}

function output(message) {
    console.log(message);
    if (typeof window !== "undefined") {
        window.alert(message);
    }
}

// ============ Завдання 1. Шахова дошка n x n ============
console.log("Завдання 1");
const n = Number(input("Введіть розмір дошки n:"));

for (let i = 0; i < n; i++) {
    let row = "";
    let isDark = i % 2 === 0; // парні рядки починаються з темної клітинки
    for (let j = 0; j < n; j++) {
        row += isDark ? "■ " : "□ ";
        isDark = !isDark; // кольори чергуються
    }
    console.log(row.trim());
}
// n = 5:
// ■ □ ■ □ ■
// □ ■ □ ■ □
// ■ □ ■ □ ■
// □ ■ □ ■ □
// ■ □ ■ □ ■
// o # o # o #
// # o # o # o
// o # o # o #
// # o # o # o

// ============ Завдання 2. Сума геометричної прогресії ============
console.log("Завдання 2");
const a = Number(input("Перший член прогресії a:"));
const r = Number(input("Знаменник прогресії r:"));
const count = Number(input("Кількість членів:"));

const terms = [];
for (let i = 0, term = a; i < count; i++, term *= r) {
    terms.push(term);
}

let sum = 0;
for (const term of terms) {
    sum += term;
}
output(`${terms.join(" + ")} = ${sum}`);
// a = 2, r = 3, 5 членів: 2 + 6 + 18 + 54 + 162 = 242

// ============ Завдання 3. Калькулятор ============
console.log("Завдання 3");
let isRunning = true;

while (isRunning) {
    const operation = input("Операція +, -, *, /, % (або end, щоб вийти):");

    if (operation === null || operation.trim() === "end") {
        isRunning = false;
        continue;
    }

    const x = Number(input("Перше число:"));
    const y = Number(input("Друге число:"));
    let result;

    switch (operation.trim()) {
        case "+":
            result = x + y;
            break;
        case "-":
            result = x - y;
            break;
        case "*":
            result = x * y;
            break;
        case "/":
            result = x / y;
            break;
        case "%":
            result = x % y;
            break;
    }

    if (result === undefined) {
        output("Невідома операція: " + operation);
    } else if (!Number.isFinite(result)) {
        output("Неможливо обчислити: ділення на нуль або введено не число");
    } else {
        output(`${x} ${operation.trim()} ${y} = ${result}`);
    }
}
// 20 + 6 = 26
// 20 - 6 = 14
// 20 * 6 = 120
// 20 / 6 = 3.3333333333333335
// 20 % 6 = 2
// Неможливо обчислити: ділення на нуль або введено не число
// Невідома операція: ^
