"use strict";
if (confirm("Почати тестування?")) {
    const dataParams = {
        day: 19,
        month: 5,
        year: 2025,
    };
    function getDataValue({ month, year }, value) {
        const addMonth = year * 12 + (month - 1) + Math.floor(value);
        return Math.floor(addMonth / 12);
    }
    let userValue = Math.floor(prompt("введіть кількість місяців:", 2));
    // вивід даних
    let calculationData = getDataValue(dataParams, userValue);
    document.write(`
    дано дату ${dataParams.day}-${dataParams.month}-${dataParams.year}<br>
    користувач ввів кількість місяців: ${userValue}<br>
    при сумуванні введених місяців буде ${calculationData} рік
    `);
}
