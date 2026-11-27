/* ==========================================================
   MOBILE MENU LOGIC
========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerMenu = document.getElementById('hamburgerMenu');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
  
  if (!hamburgerMenu || !mobileMenuOverlay) return;

  function openMobileMenu() {
    hamburgerMenu.classList.add('is-active');
    hamburgerMenu.setAttribute('aria-expanded', 'true');
    mobileMenuOverlay.classList.remove('is-closing');
    mobileMenuOverlay.classList.add('is-open');
    document.body.classList.add('mobile-menu-open');
  }

  function closeMobileMenu() {
    hamburgerMenu.classList.remove('is-active');
    hamburgerMenu.setAttribute('aria-expanded', 'false');
    
    // Add closing class for reverse animation
    mobileMenuOverlay.classList.remove('is-open');
    mobileMenuOverlay.classList.add('is-closing');
    
    // Wait for the reverse animation to finish (500ms) before removing body class
    setTimeout(() => {
      mobileMenuOverlay.classList.remove('is-closing');
      document.body.classList.remove('mobile-menu-open');
    }, 500);
  }

  hamburgerMenu.addEventListener('click', () => {
    if (hamburgerMenu.classList.contains('is-active')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Close menu when clicking outside the container (on the overlay background)
  mobileMenuOverlay.addEventListener('click', (e) => {
    if (e.target === mobileMenuOverlay) {
      closeMobileMenu();
    }
  });

  // Close menu when clicking a link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });
});
