var counters = document.querySelectorAll(".counter__value");
var gallery = document.querySelector(".gallery");

function runCounter(element) {
    var target = Number(element.dataset.target);
    var duration = 1600;
    var start = null;

    function step(time) {
        if (start === null) {
            start = time;
        }
        var progress = Math.min((time - start) / duration, 1);
        element.textContent = Math.round(target * progress).toLocaleString("en-US");
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

if ("IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });
} else {
    counters.forEach(function (counter) {
        counter.textContent = counter.dataset.target;
    });
}

gallery.addEventListener("click", function (event) {
    var item = event.target.closest(".gallery__item");
    if (!item) {
        return;
    }
    openModal(item.dataset.alt, '<img src="' + item.dataset.src + '" alt="' + item.dataset.alt + '">', true);
});
