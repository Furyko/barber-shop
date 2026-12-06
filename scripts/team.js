const buttonPrev = document.getElementById("button-prev");
const buttonNext = document.getElementById("button-next");

const track = document.getElementById("track");

let currentIndex = 0;

// Obtener todos los barberos
const slides = Array.from(track.children);

// Cantidad de elementos visibles según el tamaño de pantalla
const getVisibleSlides = () => {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
};

// Actualizar posición del carrusel
const updateCarousel = () => {
    const visibleSlides = getVisibleSlides();
    const maxIndex = Math.max(0, slides.length - visibleSlides);

    // Evitar que el índice salga de los límites
    currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

    // Calcular la posición exacta del slide
    const slidePosition = slides[currentIndex].offsetLeft;

    track.style.transform = `translateX(-${slidePosition}px)`;

    // Deshabilitar botones cuando corresponda
    buttonPrev.disabled = currentIndex === 0;
    buttonNext.disabled = currentIndex >= maxIndex;
};

// Botón siguiente
buttonNext.addEventListener("click", () => {
    currentIndex++;
    updateCarousel();
});

// Botón anterior
buttonPrev.addEventListener("click", () => {
    currentIndex--;
    updateCarousel();
});

// Actualizar al cambiar el tamaño de pantalla
window.addEventListener("resize", updateCarousel);

// Posición inicial
updateCarousel();
