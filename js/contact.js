var contactForm = document.getElementById("contactForm");
var message = document.getElementById("message");
var messageCounter = document.getElementById("messageCounter");

var rules = {
    name: function (value) {
        if (value.length < 2) {
            return "Введите имя, не меньше двух букв.";
        }
        if (/\d/.test(value)) {
            return "В имени не должно быть цифр.";
        }
        return "";
    },
    email: function (value) {
        if (value === "") {
            return "Введите почту.";
        }
        return validEmail(value) ? "" : "Почта указана с ошибкой.";
    },
    phone: function (value) {
        if (value === "") {
            return "";
        }
        return /^\+?[\d\s()-]{7,18}$/.test(value) ? "" : "Допустимы цифры, пробелы, скобки, дефис и плюс.";
    },
    topic: function (value) {
        return value === "" ? "Выберите тему." : "";
    },
    message: function (value) {
        if (value.length < 10) {
            return "Напишите хотя бы 10 символов.";
        }
        return "";
    },
    agree: function (value, field) {
        return field.checked ? "" : "Нужно согласие на обработку данных.";
    }
};

function checkField(field) {
    var rule = rules[field.name];
    var error = rule(field.value.trim(), field);
    var output = contactForm.querySelector('[data-error-for="' + field.name + '"]');
    output.textContent = error;
    field.classList.toggle("is-invalid", error !== "");
    field.classList.toggle("is-valid", error === "" && field.value.trim() !== "" && field.type !== "checkbox");
    return error === "";
}

contactForm.addEventListener("blur", function (event) {
    if (event.target.name && rules[event.target.name]) {
        checkField(event.target);
    }
}, true);

contactForm.addEventListener("input", function (event) {
    if (event.target.classList.contains("is-invalid")) {
        checkField(event.target);
    }
});

message.addEventListener("input", function () {
    messageCounter.textContent = message.value.length + " / 300";
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var allValid = true;
    var firstInvalid = null;

    Object.keys(rules).forEach(function (name) {
        var field = contactForm.elements[name];
        if (!checkField(field)) {
            allValid = false;
            if (!firstInvalid) {
                firstInvalid = field;
            }
        }
    });

    if (!allValid) {
        firstInvalid.focus();
        return;
    }

    var userName = contactForm.elements.name.value.trim();
    openModal("Сообщение отправлено", "<p>Спасибо, " + userName + ". Ответим на почту в течение рабочего дня.</p>");
    contactForm.reset();
    messageCounter.textContent = "0 / 300";
    contactForm.querySelectorAll(".is-valid, .is-invalid").forEach(function (field) {
        field.classList.remove("is-valid", "is-invalid");
    });
});
