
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

// Contact form validation
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formResult = document.querySelector('#form-result');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;

    document.querySelectorAll('.error-message').forEach((error) => {
        error.textContent = '';
    });

    formResult.textContent = '';

    if (nameInput.value.trim() === '') {
        document.querySelector('#name-error').textContent =
            '이름을 입력해주세요.';
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        document.querySelector('#email-error').textContent =
            '올바른 이메일을 입력해주세요.';
        isValid = false;
    }

    if (messageInput.value.trim() === '') {
        document.querySelector('#message-error').textContent =
            '문의 내용을 입력해주세요.';
        isValid = false;
    }

    if (isValid) {
        formResult.textContent = '문의가 정상적으로 접수되었습니다!';
        contactForm.reset();
    }
});
