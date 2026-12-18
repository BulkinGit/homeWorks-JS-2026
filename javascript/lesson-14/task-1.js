"use strict";
if (confirm("Почати тестування?")) {
    const webpages = [
        {
            nameCompany: "ІнноваПлюс",
            owner: "Марко Ткаченко",
            sponsors: [
                {
                    lastName: "Сидоренко",
                    firstName: "Ганна",
                    investment: 30000,
                },
                {
                    lastName: "Кравець",
                    firstName: "Дмитро",
                    investment: 45000,
                },
            ],
            releaseYear: 2000,
            websiteCost: 9000,
        },
        {
            nameCompany: "ВекторІТ",
            owner: "Ольга Шевченко",
            sponsors: [
                {
                    lastName: "Мельник",
                    firstName: "Денис",
                    investment: 55000,
                },
                {
                    lastName: "Романенко",
                    firstName: "Катерина",
                    investment: 35000,
                },
            ],
            releaseYear: 2022,
            websiteCost: 8000,
        },
        {
            nameCompany: "ГлобалСолюшн",
            owner: "Ігор Дорош",
            sponsors: [
                {
                    lastName: "Бондар",
                    firstName: "Олександр",
                    investment: 60000,
                },
                {
                    lastName: "Петрук",
                    firstName: "Інна",
                    investment: 55000,
                },
            ],
            releaseYear: 2005,
            websiteCost: 9500,
        },
        {
            nameCompany: "МедіаСтар",
            owner: "Світлана Назаренко",
            sponsors: [
                {
                    lastName: "Юрченко",
                    firstName: "Петро",
                    investment: 70000,
                },
                {
                    lastName: "Мазур",
                    firstName: "Олена",
                    investment: 40000,
                },
            ],
            releaseYear: 2025,
            websiteCost: 11000,
        },
    ];
    // загальну вартість усіх сайтів
    function getTotalPriseSite(arrObject) {
        return arrObject.reduce((prevSum, totalSum) => prevSum + totalSum.websiteCost, 0);
    }
    // кількість сайтів, що було зроблено між 2000 та 2009 рр.
    function getYearRelease(arrObject) {
        let count = 0;
        for (const el of arrObject) {
            if (el.releaseYear >= 2000 && el.releaseYear <= 2009) {
                count++;
            }
        }
        return count;
    }
    // кількість сайтів, де сума спонсорських вкладень була більшою за 100000
    function getInvestmentCount(arrObject) {
        let countWebsite = 0;
        for (const page of arrObject) {
            let sumMoney = 0;
            for (const invest of page.sponsors) {
                sumMoney += invest.investment;
                if (sumMoney >= 100000) {
                    countWebsite++;
                }
            }
        }
        return countWebsite;
    }
    // створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
    function getNameSponsors(arrObject) {
        const arrName = [];
        for (const page of arrObject) {
            for (const name of page.sponsors) {
                arrName.push(name.firstName);
            }
        }
        return arrName;
    }
    // знайти рік, коли прибуток був найбільшим
    function getMaxYear(arrObject) {
        let maxSum = 0;
        let year = 0;
        for (const page of arrObject) {
            let sumMoney = 0;
            for (const invest of page.sponsors) {
                sumMoney += invest.investment;
                if (sumMoney >= maxSum) {
                    maxSum = sumMoney;
                    year = page.releaseYear;
                }
            }
        }
        return year;
    }
    // упорядкувати список за спаданням прибутку
    function getSponsorsMoney(arrObject) {
        let totalMoney = 0;
        for (const sum of arrObject.sponsors) {
            totalMoney += sum.investment;
        }
        return totalMoney;
    }
    function getSortList(sortArr) {
        return [...sortArr].sort((a, b) => getSponsorsMoney(b) - getSponsorsMoney(a));
    }
    // Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000
    let beforeHundred = webpages.filter((page) => page.websiteCost > 10000);
    console.log("масив обєктів сайтів більше 10000 грн", beforeHundred);
    let afterHundred = webpages.filter((page) => page.websiteCost < 10000);
    console.log("масив обєктів сайтів до 10000 грн", afterHundred);
    // 3 Виводимо результат
    const totalPriseSite = getTotalPriseSite(webpages);
    const yearRelease = getYearRelease(webpages);
    const investmentCount = getInvestmentCount(webpages);
    const nameSponsors = getNameSponsors(webpages);
    const maxYear = getMaxYear(webpages);
    const sortList = getSortList(webpages);
    const sortListext = sortList.map((page) => `${page.nameCompany}-${getSponsorsMoney(page)}`).join("<br>");
    document.write(`
    загальна сума всіх сайтів: ${totalPriseSite}<br>
    кількість сайтів створених в в часовому проміжку з 2000-й по 2009-й роки: ${yearRelease}<br>
    кількість сайтів з інвестиціями більше за 100000: ${investmentCount}<br>
    загальний масив імен всіх спонсорів: ${nameSponsors.join(" ")}<br>
    рік, коли прибуток був найбільшим: ${maxYear}<br>
    упорядкований список за спаданням прибутку:<br> ${sortListext}<br>
    `);
}
