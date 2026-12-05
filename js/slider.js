var track = document.getElementById("sliderTrack");
var prevButton = document.getElementById("sliderPrev");
var nextButton = document.getElementById("sliderNext");
var dotsBox = document.getElementById("sliderDots");
var slider = document.getElementById("slider");
var slides = track.children;
var current = 0;
var timer = null;

for (var i = 0; i < slides.length; i++) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider__dot";
    dot.setAttribute("aria-label", "Review " + (i + 1));
    dot.dataset.index = i;
    dotsBox.appendChild(dot);
}

function showSlide(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    var dots = dotsBox.children;
    for (var j = 0; j < dots.length; j++) {
        dots[j].classList.toggle("slider__dot--active", j === current);
    }
}

function startTimer() {
    stopTimer();
    timer = setInterval(function () {
        showSlide(current + 1);
    }, 6000);
}

function stopTimer() {
    clearInterval(timer);
}

prevButton.addEventListener("click", function () {
    showSlide(current - 1);
    startTimer();
});

nextButton.addEventListener("click", function () {
    showSlide(current + 1);
    startTimer();
});

dotsBox.addEventListener("click", function (event) {
    if (event.target.dataset.index) {
        showSlide(Number(event.target.dataset.index));
        startTimer();
    }
});

slider.addEventListener("mouseenter", stopTimer);
slider.addEventListener("mouseleave", startTimer);

showSlide(0);
startTimer();
