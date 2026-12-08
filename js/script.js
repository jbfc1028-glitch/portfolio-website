
// Hamburger menu
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');

menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
    });
});

// Scroll interaction
const header = document.querySelector('#header');
const scrollTopButton = document.querySelector('#scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY >= 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    if (window.scrollY >= 300) {
        scrollTopButton.classList.add('active');
    } else {
        scrollTopButton.classList.remove('active');
    }
});

// Scroll to top
scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Dark mode
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

let currentTheme = localStorage.getItem('theme') || 'light';

const applyTheme = () => {
    root.setAttribute('data-theme', currentTheme);

    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';

    localStorage.setItem('theme', currentTheme);
};

applyTheme();

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';

    applyTheme();
});

// Scroll animation
const sections = document.querySelectorAll('main section:not(#hero)');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
});
