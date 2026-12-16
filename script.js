// ============================================
// THE AFRICAN CHURCH — SOLUTION CAMP
// Shared site interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', event => {
      if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Scroll-reveal animations (with a graceful fallback)
  const animatedSections = document.querySelectorAll(
    '.leader-card, .mission-card, .about-text, .worship-card, .programme-card, .cta-content'
  );

  if ('IntersectionObserver' in window) {
    animatedSections.forEach(el => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    animatedSections.forEach(el => revealObserver.observe(el));
  }

  // Sticky header shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeaderShadow = () => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 4px 18px rgba(17, 24, 39, 0.12)'
        : '0 2px 12px rgba(17, 24, 39, 0.06)';
    };
    updateHeaderShadow();
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  }

  // Copy bank account numbers
  document.querySelectorAll('.copy-btn').forEach(button => {
    button.addEventListener('click', async () => {
      const number = button.getAttribute('data-copy');
      if (!number) return;

      const originalText = button.textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(number);
        } else {
          const temporaryInput = document.createElement('textarea');
          temporaryInput.value = number;
          temporaryInput.setAttribute('readonly', '');
          temporaryInput.style.position = 'absolute';
          temporaryInput.style.left = '-9999px';
          document.body.appendChild(temporaryInput);
          temporaryInput.select();
          const copied = document.execCommand('copy');
          temporaryInput.remove();
          if (!copied) throw new Error('Copy command was unsuccessful');
        }

        button.textContent = 'Copied!';
        button.setAttribute('aria-label', 'Account number copied');
      } catch (error) {
        button.textContent = 'Copy failed — select number';
      }

      window.setTimeout(() => {
        button.textContent = originalText;
        button.removeAttribute('aria-label');
      }, 2200);
    });
  });

  // Current year in footer
  document.querySelectorAll('.copyright').forEach(footer => {
    footer.textContent = footer.textContent.replace(/\b\d{4}\b/, new Date().getFullYear());
  });
});
