var contactForm = document.getElementById("contactForm");
var message = document.getElementById("message");
var messageCounter = document.getElementById("messageCounter");

var rules = {
    name: function (value) {
        if (value.length < 2) {
            return "Enter your name, at least 2 characters.";
        }
        if (/\d/.test(value)) {
            return "The name should not contain digits.";
        }
        return "";
    },
    email: function (value) {
        if (value === "") {
            return "Enter your email.";
        }
        return validEmail(value) ? "" : "This email looks incorrect.";
    },
    phone: function (value) {
        if (value === "") {
            return "";
        }
        return /^\+?[\d\s()-]{7,18}$/.test(value) ? "" : "Use digits, spaces and + only.";
    },
    topic: function (value) {
        return value === "" ? "Choose a topic." : "";
    },
    message: function (value) {
        if (value.length < 10) {
            return "Write at least 10 characters.";
        }
        return "";
    },
    agree: function (value, field) {
        return field.checked ? "" : "You need to agree to continue.";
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
    openModal("Message sent", "<p>Thank you, " + userName + "! We will answer to your email within one working day.</p>");
    contactForm.reset();
    messageCounter.textContent = "0 / 300";
    contactForm.querySelectorAll(".is-valid, .is-invalid").forEach(function (field) {
        field.classList.remove("is-valid", "is-invalid");
    });
});
