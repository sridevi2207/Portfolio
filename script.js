document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. THEME SWITCHER (DARK/LIGHT MODE)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const bodyElement = document.body;

  // Retrieve theme preference from localStorage or fallback to system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'light') {
    enableLightMode();
  } else if (savedTheme === 'dark') {
    enableDarkMode();
  } else {
    // If no storage, default to system preference
    if (prefersDark) {
      enableDarkMode();
    } else {
      enableLightMode();
    }
  }

  themeToggleBtn.addEventListener('click', () => {
    if (bodyElement.classList.contains('light-theme')) {
      enableDarkMode();
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      enableLightMode();
      localStorage.setItem('portfolio-theme', 'light');
    }
  });

  function enableLightMode() {
    bodyElement.classList.remove('dark-theme');
    bodyElement.classList.add('light-theme');
  }

  function enableDarkMode() {
    bodyElement.classList.remove('light-theme');
    bodyElement.classList.add('dark-theme');
  }

  // ==========================================================================
  // 2. MOBILE MENU NAVIGATION
  // ==========================================================================
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('navigation-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle Menu
  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('open');
    }
  });

  // ==========================================================================
  // 3. INTERSECTION OBSERVER (SCROLL REVEAL ANIMATIONS)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to keep layout performant
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // Element is 10% visible
    rootMargin: '0px 0px -50px 0px' // Adjust scroll trigger point
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================================================
  // 4. ACTIVE LINK HIGHLIGHT ON SCROLL
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  
  const navObserverOptions = {
    threshold: 0.25,
    rootMargin: '-80px 0px -30% 0px' // Compensate for header height
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // ==========================================================================
  // 5. CONTACT FORM SUBMISSION
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      // Premium feedback dialog (HTML alert or custom toast)
      // Since this is vanilla, we can inject a temporary gorgeous toast notification
      showToast(`Thank you, ${name}! Your message has been sent successfully. Sridevi will get back to you soon.`);
      
      contactForm.reset();
    });
  }

  function showToast(message) {
    // Check if toast already exists
    let toast = document.querySelector('.toast-notification');
    if (toast) toast.remove();

    toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: var(--bg-surface);
      color: var(--text-main);
      border: 1.5px solid var(--accent-color);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      padding: 1rem 1.5rem;
      border-radius: var(--radius-sm);
      z-index: 1000;
      font-size: 0.95rem;
      font-weight: 500;
      max-width: 400px;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    
    toast.textContent = message;
    document.body.appendChild(toast);

    // Force reflow and animate
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 50);

    // Fade out and remove
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4500);
  }

  // ==========================================================================
  // 6. DYNAMIC COPYRIGHT YEAR
  // ==========================================================================
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
