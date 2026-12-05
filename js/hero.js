var heroTitle = document.getElementById("heroTitle");
var heroBg = document.getElementById("heroBg");

if (heroTitle) {
    var words = heroTitle.textContent.split(" ");
    heroTitle.innerHTML = "";
    words.forEach(function (word, index) {
        var wrap = document.createElement("span");
        var inner = document.createElement("span");
        wrap.className = "word";
        wrap.setAttribute("aria-hidden", "true");
        inner.textContent = word;
        inner.style.animationDelay = 0.15 * index + 0.2 + "s";
        wrap.appendChild(inner);
        heroTitle.appendChild(wrap);
    });
}

if (heroBg) {
    var waiting = false;

    window.addEventListener("scroll", function () {
        if (waiting) {
            return;
        }
        waiting = true;
        requestAnimationFrame(function () {
            heroBg.style.transform = "translateY(" + window.scrollY * 0.3 + "px)";
            waiting = false;
        });
    });
}
