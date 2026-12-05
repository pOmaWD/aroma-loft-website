var root = document.documentElement;
var themeButton = document.getElementById("themeToggle");
var burger = document.getElementById("burger");
var nav = document.getElementById("nav");
var modal = document.getElementById("modal");
var modalBox = modal.querySelector(".modal__box");
var modalTitle = document.getElementById("modalTitle");
var modalBody = document.getElementById("modalBody");
var lastFocused = null;

themeButton.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
});

burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
});

nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
    }
});

function openModal(title, html, wide) {
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBox.classList.toggle("modal__box--wide", Boolean(wide));
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) {
        lastFocused.focus();
    }
}

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
        closeModal();
    }
});

var revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item, index) {
        item.style.transitionDelay = (index % 4) * 0.08 + "s";
        observer.observe(item);
    });
} else {
    revealItems.forEach(function (item) {
        item.classList.add("is-visible");
    });
}

function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " \u20b8";
}

function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

var subscribeForm = document.getElementById("subscribeForm");

if (subscribeForm) {
    var subscribeEmail = document.getElementById("subscribeEmail");
    var subscribeMessage = document.getElementById("subscribeMessage");

    subscribeForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var value = subscribeEmail.value.trim();
        subscribeMessage.classList.remove("is-success");

        if (value === "") {
            subscribeMessage.textContent = "Введите почту.";
            subscribeEmail.classList.add("is-invalid");
        } else if (!validEmail(value)) {
            subscribeMessage.textContent = "Почта указана с ошибкой.";
            subscribeEmail.classList.add("is-invalid");
        } else {
            subscribeMessage.textContent = "Спасибо, вы подписаны.";
            subscribeMessage.classList.add("is-success");
            subscribeEmail.classList.remove("is-invalid");
            subscribeForm.reset();
        }
    });

    subscribeEmail.addEventListener("input", function () {
        subscribeEmail.classList.remove("is-invalid");
    });
}
