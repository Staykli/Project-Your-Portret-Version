document.addEventListener("DOMContentLoaded", function () {
    const asciiArt = document.querySelector(".ascii-art");

    // Переконайся, що ці зображення є в папці "img/"
    const images = ["../img/image2.jpg", "../img/image6.jpg", "../img/image3.jpg"];

    asciiArt.addEventListener("click", function () {
        const randomImage = images[Math.floor(Math.random() * images.length)];
        asciiArt.style.backgroundImage = `url(${randomImage})`;
    });
});


    // Додаємо можливість змінювати розмір тексту
    window.addEventListener("keydown", function (event) {
        if (event.key === "ArrowUp") {
            let currentSize = parseInt(window.getComputedStyle(asciiArt).fontSize);
            asciiArt.style.fontSize = `${currentSize + 3}px`;
        } else if (event.key === "ArrowDown") {
            let currentSize = parseInt(window.getComputedStyle(asciiArt).fontSize);
            asciiArt.style.fontSize = `${Math.max(1, currentSize - 3)}px`; // Мінімальний розмір = 1px
        }
    });
