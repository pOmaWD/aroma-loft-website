var filters = document.getElementById("filters");
var cards = document.querySelectorAll("#menuCards .card");
var count = document.getElementById("menuCount");
var menuCards = document.getElementById("menuCards");

function applyFilter(type) {
    var shown = 0;
    cards.forEach(function (card) {
        var match = type === "all" || card.dataset.category === type;
        card.classList.toggle("is-hidden", !match);
        card.classList.remove("is-appearing");
        if (match) {
            shown++;
            void card.offsetWidth;
            card.classList.add("is-appearing");
        }
    });
    count.textContent = "Показано напитков: " + shown + " из " + cards.length;
}

filters.addEventListener("click", function (event) {
    var button = event.target.closest(".filters__button");
    if (!button) {
        return;
    }
    filters.querySelectorAll(".filters__button").forEach(function (item) {
        item.classList.remove("filters__button--active");
    });
    button.classList.add("filters__button--active");
    applyFilter(button.dataset.filter);
});

menuCards.addEventListener("click", function (event) {
    var button = event.target.closest(".order-button");
    if (!button) {
        return;
    }
    var card = button.closest(".card");
    var html = "<p>" + card.dataset.name + " добавлен в заказ.</p>" +
        "<p>Цена: " + formatPrice(Number(card.dataset.price)) + "</p>" +
        "<p>Заказ будет готов минут через десять.</p>";
    openModal("Заказ принят", html);
});

applyFilter("all");
