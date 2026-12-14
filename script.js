// ============================================
// THE AFRICAN CHURCH — SOLUTION CAMP
// script.js
// ============================================

// ---------- Mobile navigation toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close the mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---------- Scroll-reveal animations ----------
// Tag the sections we want to animate as they enter the viewport
const animatedSections = document.querySelectorAll(
  '.leader-card, .mission-card, .about-text, .worship-card, .cta-content'
);

animatedSections.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 }
);

animatedSections.forEach(el => revealObserver.observe(el));

// ---------- Sticky header shadow on scroll ----------
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 4px 18px rgba(17, 24, 39, 0.12)';
  } else {
    header.style.boxShadow = '0 2px 12px rgba(17, 24, 39, 0.06)';
  }
});

// ---------- Current year in footer ----------
const yearSpan = document.querySelector('.copyright');
if (yearSpan) {
  yearSpan.textContent = yearSpan.textContent.replace(
    /\d{4}/,
    new Date().getFullYear()
  );
}
