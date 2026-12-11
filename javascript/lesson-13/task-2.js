"use strict";
if (confirm("Почати тестування?")) {
    function getSumNumbers(num1, num2) {
        let sum = num1 + num2;
        return sum;
    }
    function runExercise() {
        let x = 1 + Math.floor(Math.random() * 9);
        let y = 1 + Math.floor(Math.random() * 9);
        const rawInput = prompt(`порахуйте суму чисел ${x}+${y}`, "");
        let sumNumbers = getSumNumbers(x, y);
        if (rawInput === null || rawInput.trim() === "") {
            alert("Ви не ввели число або скасували ввід!");
        }
        else {
            const questionCount = Number(rawInput.trim());
            if (Number.isNaN(questionCount)) {
                alert("Будь ласка, введіть коректне число!");
            }
            else if (questionCount === sumNumbers) {
                alert(`Правильно! ${sumNumbers}`);
            }
            else {
                alert(`Неправильно! Правильна сума: ${sumNumbers}`);
            }
        }
        document.write(`X: ${x}<br> Y: ${y}<br> sum: ${sumNumbers}<br> ваша відповідь: ${rawInput}`);
    }
    runExercise();
    let intervalId = setInterval(() => runExercise(), 10000);
    setTimeout(() => clearInterval(intervalId), 50000);
}
