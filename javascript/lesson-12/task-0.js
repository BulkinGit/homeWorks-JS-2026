"use strict";
if (confirm("Почати тестування?")) {
    // Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування бульбашкою
    // 1 генерування масиву з рандомних чисел
    function getRandomNum(minValue, maxValue) {
        return minValue + Math.floor(Math.random() * (maxValue - minValue + 1));
    }
    function getTable(arrCol, minValue, maxValue) {
        return Array.from({ length: arrCol }, () => getRandomNum(minValue, maxValue));
    }
    // Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування бульбашкою
    function getBoobleSort(arrNum) {
        let changePosition;
        let sortLastIndex = arrNum.length;
        let sortSum = 0;
        do {
            changePosition = false;
            for (let i = 1; i < sortLastIndex; i++) {
                if (arrNum[i - 1] > arrNum[i]) {
                    let substitute = arrNum[i - 1];
                    arrNum[i - 1] = arrNum[i];
                    arrNum[i] = substitute;
                    changePosition = true;
                }
            }
            sortSum++;
            sortLastIndex--;
        } while (changePosition);
        return [arrNum, sortSum];
    }
    // Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування змішуванням.
    function getShakerSort(arrNum) {
        let changePosition;
        let sortFirstIndex = 1;
        let sortLastIndex = arrNum.length;
        let sortSum = 0;
        do {
            changePosition = false;
            for (let i = sortFirstIndex; i < sortLastIndex; i++) {
                if (arrNum[i - 1] > arrNum[i]) {
                    let substitute = arrNum[i - 1];
                    arrNum[i - 1] = arrNum[i];
                    arrNum[i] = substitute;
                    changePosition = true;
                }
            }
            sortSum++;
            sortLastIndex--;
            if (changePosition === false)
                break;
            changePosition = false;
            for (let i = sortLastIndex; i >= sortFirstIndex; i--) {
                if (arrNum[i - 1] > arrNum[i]) {
                    let substitute = arrNum[i - 1];
                    arrNum[i - 1] = arrNum[i];
                    arrNum[i] = substitute;
                    changePosition = true;
                }
            }
            sortSum++;
            sortFirstIndex++;
        } while (changePosition);
        return [arrNum, sortSum];
    }
    // Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування включеннями.
    function getInsertionSort(arrNum) {
        let sortSum = 0;
        for (let k = 1; k < arrNum.length; k++) {
            const currentEl = arrNum[k];
            let preEl = k - 1;
            while (preEl >= 0 && arrNum[preEl] > currentEl) {
                arrNum[preEl + 1] = arrNum[preEl];
                sortSum++;
                preEl--;
            }
            arrNum[preEl + 1] = currentEl;
        }
        return [arrNum, sortSum];
    }
    // Задача 5. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я «Olga» і під яким індексом.
    const names = [
        "Oleksandr",
        "Mariia",
        "Dmytro",
        "Olena",
        "Ivan",
        "Nataliia",
        "Andrii",
        "Olga",
        "Iryna",
        "Volodymyr",
        "Svitlana",
        "Serhii",
        "Anna",
        "Mykola",
        "Kateryna",
        "Yurii",
    ];
    let sortArrName = [...names].sort((a, b) => a.localeCompare(b));
    document.write(`${names.join(" ")}<br>`);
    document.write(`${sortArrName.join(" ")}<br>`);
    function getBinarySEarch(arrName, searchEl) {
        let startIndex = 0;
        let endIndex = arrName.length - 1;
        while (startIndex <= endIndex) {
            const middleIndex = Math.floor((startIndex + endIndex) / 2);
            if (arrName[middleIndex] === searchEl)
                return middleIndex;
            if (arrName[middleIndex].localeCompare(searchEl) < 0)
                startIndex = middleIndex + 1;
            else
                endIndex = middleIndex - 1;
        }
        return -1;
    }
    // Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я довжиною 5 символів і під яким індексом.
    let sortLengthName = [...names].sort((a, b) => a.length - b.length);
    function getBinarySEarchLength(arrName, searchEl) {
        let startIndex = 0;
        let endIndex = arrName.length - 1;
        while (startIndex <= endIndex) {
            const middleIndex = Math.floor((startIndex + endIndex) / 2);
            let middleValue = arrName[middleIndex];
            if (middleValue.length === searchEl)
                return middleIndex;
            if (middleValue.length < searchEl)
                startIndex = middleIndex + 1;
            else
                endIndex = middleIndex - 1;
        }
        return -1;
    }
    // 2 вводимо дані
    let randTable = getTable(30, 1, 60);
    let [boobleSort, sortSum] = getBoobleSort([...randTable]);
    let [shakerSort, shakerSum] = getShakerSort([...randTable]);
    let [insertionSort, insertSum] = getInsertionSort([...randTable]);
    let searchNameIndex = getBinarySEarch(sortArrName, "Olga");
    let searchNameLength = getBinarySEarchLength(sortLengthName, 5);
    // 3 Виводимо результат
    document.write(`сформований масив: <br> ${randTable.join(" ")}<br>`);
    document.write(`відсортований за методом boobleSort масив: <br> ${boobleSort.join(" ")}<br>
  кількість обмінів: ${sortSum}<br>`);
    document.write(`відсортований за методом shakerSort масив: <br> ${shakerSort.join(" ")}<br>
  кількість обмінів: ${shakerSum}<br>`);
    document.write(`відсортований за методом InsertionSort масив: <br> ${insertionSort.join(" ")}<br>
  кількість обмінів: ${insertSum} <br>`);
    document.write(`Даний масив містить іммя Olga та знаходиться за індексом ${searchNameIndex}<br>`);
    document.write(`Даний масив містить імена довжиною 5 літер та починаються з індекса ${searchNameLength}<br>`);
    console.log(randTable);
}
