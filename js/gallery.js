var gallery = document.querySelector(".gallery");

gallery.addEventListener("click", function (event) {
    var item = event.target.closest(".gallery__item");
    if (!item) {
        return;
    }
    openModal(item.dataset.alt, '<img src="' + item.dataset.src + '" alt="' + item.dataset.alt + '">', true);
});
