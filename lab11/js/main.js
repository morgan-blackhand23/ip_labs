// Лабораторна робота #11, варіант 1
// Робота з функціями та функціональними виразами у JavaScript
// Виконав: Алімов Максим, ТК-41

// ============ Завдання 1. Сума чисел від 1 до n ============
console.log("Завдання 1: calculateSum");

function calculateSum(n) {
    let total = 0;
    while (n > 0) {
        total += n;
        n--;
    }
    return total;
}

console.log(calculateSum(10)); // 55
console.log(calculateSum(100)); // 5050
console.log(calculateSum(3));   // 6

// ============ Завдання 2. Функціональний вираз ============
console.log("Завдання 2: multiply");

const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(9, 14));  // 126
console.log(multiply(-5, 6));  // -30

// ============ Завдання 3. Стрілкова функція ============
console.log("Завдання 3: power");

const power = (a, b) => Math.pow(a, b);

console.log(power(5, 3));  // 125
console.log(power(9, 0));  // 1
console.log(power(4, -2)); // 0.0625

// ============ Завдання 4. Рекурсія ============
console.log("Завдання 4: harmonicSeries");

// 1 + 1/2 + 1/3 + ... + 1/n
function harmonicSeries(n) {
    if (n === 1) {
        return 1; // найпростіший випадок, на ньому рекурсія завершується
    }
    return harmonicSeries(n - 1) + 1 / n;
}

console.log(harmonicSeries(1)); // 1
console.log(harmonicSeries(3)); // 1.8333333333333333
console.log(harmonicSeries(10).toFixed(3)); // 2.929

// ============ Завдання 5. Замикання ============
console.log("Завдання 5: createMultiplier");

function createMultiplier(multiplier) {
    return (number) => multiply(number, multiplier); // multiplier береться із замикання
}

const quadruple = createMultiplier(4);
const daysToHours = createMultiplier(24);

console.log(quadruple(11));  // 44
console.log(daysToHours(3)); // 72

// ============ Завдання 6*. Колбек для множини Set ============
console.log("Завдання 6*: processSet");

function processSet(set, callback) {
    const processed = new Set();
    for (const value of set.values()) {
        processed.add(callback(value));
    }
    return processed;
}

const courseDays = new Set([1, 5, 8]); // тривалість курсів у днях
console.log(processSet(courseDays, daysToHours));     // Set(3) { 24, 120, 192 }
console.log(processSet(courseDays, calculateSum));    // Set(3) { 1, 15, 36 }
console.log(processSet(courseDays, (d) => power(d, 2))); // Set(3) { 1, 25, 64 }

const devices = new Set(["роутер", "комутатор", "антена"]);
console.log(processSet(devices, (name) => name.toUpperCase())); // Set(3) { 'РОУТЕР', 'КОМУТАТОР', 'АНТЕНА' }
