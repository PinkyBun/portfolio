// Navbar Scroll and Active State logic

export function initNavbar() {
  const navbar = document.getElementById('mainNavbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (!navbar) return;

  // --- Sticky Blurred Scroll Background ---
  const handleScroll = () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check on load

  // --- Mobile Hamburger Menu Drawer ---
  if (hamburgerBtn && mobileOverlay) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.body.classList.toggle('menu-open');
    });

    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    if (sidebarCloseBtn) {
      sidebarCloseBtn.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
      });
    }

    // Close menu when clicking on any mobile nav links
    const mobileLinks = mobileOverlay.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
      });
    });

    // Close when clicking outside of overlay
    mobileOverlay.addEventListener('click', (e) => {
      if (e.target === mobileOverlay) {
        document.body.classList.remove('menu-open');
      }
    });
  }

  // --- IntersectionObserver for Active Nav Link ---
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Triggers when section occupies central viewport
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
          // Check if link matches either desktop id (nav-X) or mobile id (m-nav-X)
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));
}
