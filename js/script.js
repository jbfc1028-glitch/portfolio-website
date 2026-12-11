const STATE = {
    theme: localStorage.getItem('theme') || 'light',
    projects: [],
    loading: false,
    error: null,
    selectedLanguage: 'all'
};
// Hamburger menu
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');

menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Close menu when a link is clicked
navMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a');

    if (!link) return;

    navMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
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

const applyTheme = () => {
    root.setAttribute('data-theme', STATE.theme);
    themeToggle.textContent = STATE.theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', STATE.theme);
};

applyTheme();

themeToggle.addEventListener('click', () => {
    STATE.theme = STATE.theme === 'light' ? 'dark' : 'light';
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
contactForm.addEventListener('input', (event) => {
    const field = event.target;

    if (field === nameInput) {
        document.querySelector('#name-error').textContent =
            field.value.trim() === '' ? '이름을 입력해주세요.' : '';
    }

    if (field === emailInput) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        document.querySelector('#email-error').textContent =
            emailPattern.test(field.value.trim()) ? '' : '올바른 이메일을 입력해주세요.';
    }

    if (field === messageInput) {
        document.querySelector('#message-error').textContent =
            field.value.trim() === '' ? '문의 내용을 입력해주세요.' : '';
    }

    formResult.textContent = '';
});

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

// GitHub API
const githubUsername = 'jbfc1028-glitch';
const projectList = document.querySelector('#project-list');
const languageFilter = document.querySelector('#language-filter');

const renderProjects = () => {
    languageFilter.disabled = STATE.loading || STATE.error !== null;

    if (STATE.loading) {
        projectList.textContent = '프로젝트를 불러오는 중...';
        return;
    }

    if (STATE.error) {
        projectList.innerHTML = `
            <p>${STATE.error}</p>
            <button id="retry-button" class="btn">
                다시 시도
            </button>
        `;
        return;
    }

    const filteredRepos = STATE.projects.filter((repo) => {
        return STATE.selectedLanguage === 'all' ||
            repo.language === STATE.selectedLanguage;
    });

    if (filteredRepos.length === 0) {
        projectList.textContent = '등록된 프로젝트가 없습니다.';
        return;
    }

    projectList.innerHTML = filteredRepos.map((repo) => {
        const { name, description, language, html_url } = repo;

        return `
            <article class="project-card">
                <h3>${name}</h3>
                <p>${description || '프로젝트 설명이 없습니다.'}</p>
                <p>사용 언어: ${language || '미등록'}</p>
                <a href="${html_url}" target="_blank"
                    rel="noopener noreferrer">
                    View on GitHub
                </a>
            </article>
        `;
    }).join('');
};

const loadProjects = async () => {
    STATE.loading = true;
    STATE.error = null;

    renderProjects();

    try {
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated`
        );

        if (!response.ok) {
            throw new Error('프로젝트를 불러오지 못했습니다.');
        }

        STATE.projects = await response.json();

        const languages = [...new Set(
            STATE.projects.map((repo) => repo.language).filter(Boolean)
        )];

        STATE.selectedLanguage = 'all';

        languageFilter.innerHTML = '<option value="all">전체</option>';

        languages.forEach((language) => {
            const option = document.createElement('option');
            option.value = language;
            option.textContent = language;
            languageFilter.appendChild(option);
        });

    } catch (error) {
        STATE.error = '프로젝트를 불러오지 못했습니다.';
        STATE.projects = [];

    } finally {
        STATE.loading = false;
        renderProjects();
    }
};

languageFilter.addEventListener('change', () => {
    STATE.selectedLanguage = languageFilter.value;
    renderProjects();
});

projectList.addEventListener('click', (event) => {
    if (event.target.closest('#retry-button')) {
        loadProjects();
    }
});

loadProjects();