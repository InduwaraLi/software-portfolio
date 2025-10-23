const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const siteNav = document.querySelector('[data-site-nav]');
const navBackdrop = document.querySelector('[data-nav-backdrop]');
const yearTarget = document.querySelector('[data-year]');
const animatedItems = document.querySelectorAll('[data-animate]');

const closeNav = () => {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('is-open');
  if (navBackdrop) {
    navBackdrop.classList.remove('is-active');
    navBackdrop.setAttribute('hidden', '');
  }
};

const openNav = () => {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute('aria-expanded', 'true');
  siteNav.classList.add('is-open');
  if (navBackdrop) {
    navBackdrop.classList.add('is-active');
    navBackdrop.removeAttribute('hidden');
  }
};

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      closeNav();
    } else {
      openNav();
    }
  });

  const navLinks = siteNav.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        closeNav();
      }
    });
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener('click', closeNav);
}

const navMatchMedia = window.matchMedia('(min-width: 769px)');
const handleNavBreakpoint = (event) => {
  if (event.matches) {
    closeNav();
  }
};

if (typeof navMatchMedia.addEventListener === 'function') {
  navMatchMedia.addEventListener('change', handleNavBreakpoint);
} else if (typeof navMatchMedia.addListener === 'function') {
  navMatchMedia.addListener(handleNavBreakpoint);
}

if (header) {
  const toggleScrolledClass = () => {
    if (window.scrollY > 10) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  toggleScrolledClass();
  window.addEventListener('scroll', toggleScrolledClass, { passive: true });
}

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && animatedItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -10% 0px',
    }
  );

  animatedItems.forEach((item) => observer.observe(item));
} else {
  animatedItems.forEach((item) => item.classList.add('is-visible'));
}

const contactForm = document.querySelector('[data-contact-form]');
const formStatus = document.querySelector('[data-form-status]');

if (contactForm && formStatus) {
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
    }

    formStatus.textContent = 'Sending your message…';

    window.setTimeout(() => {
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const friendlyName = typeof name === 'string' && name.trim().length > 0 ? `, ${name.trim()}` : '';
      formStatus.textContent = `Thanks${friendlyName}! I'll be in touch shortly.`;

      contactForm.reset();

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = 'Send message';
      }
    }, 900);
  });
}
