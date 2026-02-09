/**
 * Hasbi Hawarizmi Portfolio Logic
 */

// 1. Typewriter Effect
const textElement = document.getElementById("typewriter");
const words = ["Software Developer", "C# Expert", "Mobile Developer", "IT Teacher"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

function toggleDarkMode() {
    const body = document.getElementById('body');
    const icon = document.getElementById('mode-icon');

    const isDark = body.getAttribute('data-bs-theme') === 'dark';

    if (isDark) {
        body.setAttribute('data-bs-theme', 'light');
        icon.className = 'bi bi-moon-stars-fill';

    } else {
        body.setAttribute('data-bs-theme', 'dark');
        icon.className = 'bi bi-sun-fill';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    type();
});