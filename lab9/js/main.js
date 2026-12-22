// Лабораторна робота #9. Ініціалізація змінних. Робота з JavaScript в консолі браузера
// Виконав: Алімов Максим, ТК-41
//
// Рядки з помилками стоять у try...catch, інакше скрипт зупинився б на першому з них.

// ============ Завдання 1. Hoisting ============
console.log("Завдання 1");

console.log(a); // undefined: оголошення var піднялося, а значення ще не присвоєно
var a = 7;

try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization
    let b = 14;     // до цього рядка b перебуває в "тимчасовій мертвій зоні"
} catch (error) {
    console.log(String(error));
}

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization
    const c = 21;   // const поводиться так само, як let
} catch (error) {
    console.log(String(error));
}

// ============ Завдання 2. Область видимості ============
console.log("Завдання 2");

function testScope() {
    if (true) {
        var x = 8;
        let y = 16;
        const z = 24;
    }
    console.log(x); // 8: var видно в усій функції
    try {
        console.log(y); // ReferenceError: y is not defined (let живе лише в блоці)
    } catch (error) {
        console.log(String(error));
    }
    try {
        console.log(z); // ReferenceError: z is not defined (const живе лише в блоці)
    } catch (error) {
        console.log(String(error));
    }
}
testScope();

// ============ Завдання 3. Приведення типів ============
console.log("Завдання 3");

console.log(7 + "3");       // "73": число стало рядком, рядки склеїлися
console.log("9" - 4);       // 5: віднімання перетворює "9" на число
console.log(true + true);   // 2: це 1 + 1
console.log(null + 5);      // 5: null перетворюється на 0
console.log(undefined + 5); // NaN: undefined не має числового значення
console.log(0 == false);    // true: == спочатку приводить false до 0
console.log(0 === false);   // false: === порівнює ще й типи, а вони різні

// ============ Завдання 4. const та Object.freeze() ============
console.log("Завдання 4");

const student = {
    name: "Maksym",
    age: 19
};

student.age = 20;
student.city = "Lviv";
console.log(student); // { name: 'Maksym', age: 20, city: 'Lviv' }
// const захищає саму змінну, але не властивості об'єкта

try {
    student = { name: "Olena", age: 22 }; // не спрацює
} catch (error) {
    console.log(String(error)); // TypeError: Assignment to constant variable.
}

Object.freeze(student); // тепер об'єкт незмінний
student.age = 21;       // ігнорується
student.email = "m@example.com"; // ігнорується
delete student.city;    // ігнорується
console.log(student); // { name: 'Maksym', age: 20, city: 'Lviv' }
console.log(Object.isFrozen(student)); // true

// ============ Завдання 5. checkType ============
console.log("Завдання 5");

function checkType(value) {
    return typeof value;
}

console.log(checkType(42));        // "number"
console.log(checkType("Привіт"));   // "string"
console.log(checkType(null));      // "object" (давня особливість мови)
console.log(checkType(undefined)); // "undefined"
console.log(checkType(false));     // "boolean"
console.log(checkType(["кабель", "роутер", "антена"])); // "object": масив теж є об'єктом
console.log(checkType(checkType)); // "function"
