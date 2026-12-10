"use strict";
if (confirm("Почати тестування?")) {
    function generatePlace(currentName, notSelected, placeArr) {
        if (notSelected.length === 0) {
            const combinationPlace = currentName.map((name, ind) => `${name} - ${placeArr[ind]}`);
            document.write(`[${combinationPlace.join(" ")}]<br>`);
        }
        else {
            for (let i = 0; i < notSelected.length; i++) {
                const nextSelected = [...currentName, notSelected[i]];
                const notNextSelected = notSelected.filter((_, index) => index !== i);
                generatePlace(nextSelected, notNextSelected, placeArr);
            }
        }
    }
    const nameArr = ["Jon", "Tom", "Don"];
    const place = ["1-місце", "2-місце", "3-місце"];
    // 3 Виводимо результат
    generatePlace([], nameArr, place);
}
