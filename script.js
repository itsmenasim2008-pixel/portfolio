// NASIM P — Portfolio interactions (vanilla JavaScript)
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const backTop = document.getElementById('backTop');
const progress = document.getElementById('scrollProgress');

// Mobile navigation
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Theme toggle. The selection is saved in this browser.
if (localStorage.getItem('portfolio-theme') === 'light') document.body.classList.add('light');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
});

// Reveal sections when they enter the screen.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

// Active navigation and scroll progress.
const sections = document.querySelectorAll('main section[id]');
window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  backTop.classList.toggle('visible', window.scrollY > 500);

  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

// Back-to-top button.
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Small typing animation in the hero introduction.
const typingText = document.getElementById('typingText');
const phrases = ['BCA 1st-Year Student', 'Curious Learner', 'Aspiring Developer'];
let phraseIndex = 0;
let letterIndex = phrases[0].length;
let deleting = false;
function typePhrase() {
  const phrase = phrases[phraseIndex];
  if (!deleting) {
    letterIndex++;
    typingText.textContent = phrase.slice(0, letterIndex);
    if (letterIndex >= phrase.length) {
      deleting = true;
      setTimeout(typePhrase, 1300);
      return;
    }
  } else {
    letterIndex--;
    typingText.textContent = phrase.slice(0, letterIndex);
    if (letterIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typePhrase, deleting ? 45 : 75);
}
setTimeout(typePhrase, 1800);

// Front-end validation only. This form does not send data to a server.
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const subject = contactForm.elements.subject.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !subject || !message) {
    formNote.textContent = 'Please fill in all fields.';
    formNote.style.color = '#ff9b70';
  } else if (!emailIsValid) {
    formNote.textContent = 'Please enter a valid email address.';
    formNote.style.color = '#ff9b70';
  } else {
    formNote.textContent = 'Looks good! This demo form does not send messages. Add a backend to enable sending.';
    formNote.style.color = '#68d391';
    contactForm.reset();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
