
const themeButton = document.getElementById('theme-button');
const body = document.body;
const darkThemeClass = 'dark';

// Load saved theme
if (localStorage.getItem('selected-theme') === 'dark') {
  body.classList.add(darkThemeClass);
}

themeButton.addEventListener('click', () => {
  body.classList.toggle(darkThemeClass);
  if (body.classList.contains(darkThemeClass)) {
    localStorage.setItem('selected-theme', 'dark');
  } else {
    localStorage.setItem('selected-theme', 'light');
  }
});



// Scroll to top button
const scrollUp = document.getElementById('scroll-up');
window.addEventListener('scroll', () => {
  if (window.scrollY >= 400) {
    scrollUp.classList.add('show-scroll');
  } else {
    scrollUp.classList.remove('show-scroll');
  }
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (targetSection) {
      targetSection.focus();
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Simple front-end validation for contact form
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your message! I will get back to you soon.');
  form.reset();
});

