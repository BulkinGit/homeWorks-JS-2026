"use strict";
if (confirm("Почати тестування?")) {
    if (confirm("Бажаєте почитати новини?")) {
        window.location.href = "https://www.ukr.net/";
    }
    else {
        const timerId = setTimeout(() => (window.location.href = "https://www.ukr.net/"), 20000);
    }
}
