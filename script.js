// ==========================================
// Top Bar Scroll Effect
// ==========================================
const header = document.getElementById('top-bar');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// ==========================================
// Slideshow Logic
// ==========================================
let slideIndex = 0;
let autoTimer;

function updateSlideshow() {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
        dots[i].classList.remove('active');
    }
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

function changeSlide(dir) {
    const slides = document.getElementsByClassName('slide');
    slideIndex = (slideIndex + dir + slides.length) % slides.length;
    updateSlideshow();
    resetTimer();
}

function goToSlide(n) {
    slideIndex = n;
    updateSlideshow();
    resetTimer();
}

function resetTimer() {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => changeSlide(1), 5000);
}

updateSlideshow();
resetTimer();
