"use strict";
if (confirm("Почати тестування?")) {
    function getArrSubsets(prevArr, index, sourceArr) {
        if (index === sourceArr.length)
            return document.write(`[${prevArr.join(" ")}]<br>`);
        else {
            getArrSubsets([...prevArr], index + 1, sourceArr);
            getArrSubsets([...prevArr, sourceArr[index]], index + 1, sourceArr);
        }
    }
    const arrNum = [1, 2, 3];
    // 3 Виводимо результат
    getArrSubsets([], 0, arrNum);
}
