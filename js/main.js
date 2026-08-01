// Main JavaScript entry point
import { portfolioContent } from '../data/content.js';
import { initTheme } from './theme.js';
import { initNavbar } from './navbar.js';
import { initScrollProgress } from './scrollprogress.js';
import { initAnimations } from './animations.js';
import { initCounter } from './counter.js';
import { initForm } from './form.js';



// Wait for DOM to load
const init = () => {
  // 1. Inject content dynamically from content.js
  injectPortfolioData();



  // 2. Initialize all interactive JS features
  initTheme();
  initNavbar();
  initScrollProgress();
  initCounter();
  initForm();
  initLightbox();
  initCertCarousel();
  initFaq();
  initRoiCalculator();

  // Wait for full window load (including fonts/CDNs) before running animations
  if (document.readyState === 'complete') {
    initAnimations();
  } else {
    window.addEventListener('load', () => {
      initAnimations();
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function injectPortfolioData() {
  const data = portfolioContent;

  // --- Hero Section ---
  const heroName = document.getElementById('heroName');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDescription');
  const contactEmailLink = document.getElementById('contactEmailLink');
  const heroEmailSocial = document.getElementById('heroEmailSocial');

  if (heroName) heroName.textContent = data.personal.name;
  if (heroTitle) heroTitle.textContent = data.personal.title;
  if (heroDesc) heroDesc.textContent = data.personal.introDescription;
  if (contactEmailLink) {
    contactEmailLink.textContent = data.personal.email;
    contactEmailLink.href = `mailto:${data.personal.email}`;
  }
  if (heroEmailSocial) {
    heroEmailSocial.href = `mailto:${data.personal.email}`;
  }

  // --- About Stats ---
  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = data.stats.map((stat, index) => {
      // Rotate 3 styles for stat cards
      // Stat 1: default card, red number
      // Stat 2: accent red card, cream number
      // Stat 3: cream card, red number
      let cardStyleClass = '';
      if (index === 0) {
        cardStyleClass = 'card-default';
      } else if (index === 1) {
        cardStyleClass = 'card-accent';
      } else {
        cardStyleClass = 'card-light';
      }

      return `
        <div class="card stat-card ${cardStyleClass}">
          <div class="stat-number card-accent-detail" data-target="${stat.number}" data-suffix="${stat.suffix}">0</div>
          <div class="stat-label">${stat.label}</div>
          <div class="stat-desc card-text-muted">${stat.description}</div>
        </div>
      `;
    }).join('');
  }


  // --- Services Slider Cards ---
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = data.services.map((service) => {
      const style = service.cardStyle; // 'dark', 'red', or 'cream'
      const cardClass = style === 'dark' ? 'svc-dark' : style === 'red' ? 'svc-red' : 'svc-cream';

      return `
        <div class="service-card ${cardClass}">
          <div class="service-icon-wrapper">
            <i class="${service.icon} service-icon"></i>
          </div>
          <h3 class="service-title">${service.title}</h3>
          <p class="service-desc">${service.description}</p>
          <p class="service-long-desc">${service.longDescription}</p>
        </div>
      `;
    }).join('');
  }

  // --- Skills pills ---
  const skillsGroupsContainer = document.getElementById('skillsGroupsContainer');
  if (skillsGroupsContainer) {
    skillsGroupsContainer.innerHTML = data.skills.categories.map(group => {
      return `
        <div class="skills-group">
          <h4 class="skills-group-title">${group.name}</h4>
          <div class="skills-pills">
            ${group.tags.map(tag => `<span class="pill-skill">${tag}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // --- Bento Tools Grid ---
  const toolsBentoGrid = document.getElementById('toolsBentoGrid');
  if (toolsBentoGrid) {
    toolsBentoGrid.innerHTML = data.skills.tools.map((tool, index) => {
      const isFeatured = index === 0;
      const featuredClass = isFeatured ? 'tool-box-featured' : '';

      return `
        <div class="tool-box ${featuredClass}">
          <i class="${tool.iconClass} tool-icon"></i>
          <span class="tool-name">${tool.name}</span>
        </div>
      `;
    }).join('');
  }

  // --- Work & Projects ---
  const projectsGrid = document.getElementById('projectsGrid');
  const allProjectsGrid = document.getElementById('allProjectsGrid');

  if (projectsGrid) {
    let visibleProjectsHTML = '';

    const visibleProjects = data.projects.filter(p => !p.isHidden);

    visibleProjects.forEach((project) => {
      const cardClass = `proj-${project.cardStyle}`;
      const cardHTML = `
        <div class="project-card ${cardClass}">
          <div class="card-image">
            <span>Image Placeholder</span>
          </div>
          <a href="${window.location.pathname.includes('/pages/') || window.location.pathname.includes('\\pages\\') ? '' : 'pages/'}${project.link}" class="project-card-link">
            <div class="project-card-body">
              <span class="project-category">${project.category}</span>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-desc">${project.description}</p>
              <span class="project-view-link">View project &rarr;</span>
            </div>
          </a>
        </div>
      `;
      visibleProjectsHTML += cardHTML;
    });

    const viewMoreCardHTML = `
      <a href="${window.location.pathname.includes('/pages/') || window.location.pathname.includes('\\pages\\') ? '' : 'pages/'}all-projects.html" class="project-card view-more-card" style="text-decoration: none;">
        <div class="view-more-content">
          <i class="fa-solid fa-plus view-more-icon"></i>
          <h3 class="view-more-title">View All Projects</h3>
          <p class="view-more-desc">See all my work</p>
        </div>
      </a>
    `;

    projectsGrid.innerHTML = visibleProjectsHTML + viewMoreCardHTML;
  }

  // --- Project Filters interaction ---
  const projectFilters = document.getElementById('projectFilters');
  if (projectFilters) {
    const filterBtns = projectFilters.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
      });
    });
  }

  if (allProjectsGrid) {
    let allProjectsHTML = '';
    data.projects.forEach((project) => {
      const cardClass = `proj-${project.cardStyle}`;
      const cardHTML = `
        <div class="project-card ${cardClass} all-project-card">
          <div class="card-image">
            <span>Image Placeholder</span>
          </div>
          <a href="${window.location.pathname.includes('/pages/') || window.location.pathname.includes('\\pages\\') ? '' : 'pages/'}${project.link}" class="project-card-link">
            <div class="project-card-body">
              <span class="project-category">${project.category}</span>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-desc">${project.description}</p>
              <span class="project-view-link">View project &rarr;</span>
            </div>
          </a>
        </div>
      `;
      allProjectsHTML += cardHTML;
    });
    allProjectsGrid.innerHTML = allProjectsHTML;

    // We will handle GSAP for all-projects.html inside the HTML page directly or here
    // Let's rely on standard DOM loading if done here, but since it's an async module, it might work:
    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        gsap.from(".all-projects-header > *", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out"
        });
        gsap.from(".all-project-card", {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          delay: 0.4
        });
      }
    }, 100);
  }

  // --- Contact Social Buttons ---
  const contactSocialsContainer = document.getElementById('contactSocialsContainer');
  if (contactSocialsContainer) {
    contactSocialsContainer.innerHTML = data.socials.map(social => {
      // Font Awesome icons for socials
      let iconHtml = '';
      if (social.iconClass === 'dribbble') {
        iconHtml = `<i class="fa-brands fa-dribbble"></i>`;
      } else if (social.iconClass === 'linkedin') {
        iconHtml = `<i class="fa-brands fa-linkedin-in"></i>`;
      } else {
        iconHtml = `<i class="fa-brands fa-instagram"></i>`;
      }

      return `
        <a href="${social.url}" class="btn-social" aria-label="${social.name}">
          ${iconHtml}
        </a>
      `;
    }).join('');
  }

  // --- Footer Copyright ---
  const footerCopyright = document.getElementById('footerCopyright');
  if (footerCopyright) footerCopyright.textContent = data.personal.copyright;
}

function initLightbox() {
  const lightbox = document.getElementById('certLightbox');
  const closeBtn = document.getElementById('certLightboxClose');
  const triggers = document.querySelectorAll('.cert-badge-trigger');

  if (!lightbox || !closeBtn || triggers.length === 0) return;

  const closeLightbox = () => {
    lightbox.classList.remove('active');
  };

  const lightboxImg = document.getElementById('certLightboxImg');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (lightboxImg && trigger.dataset.imgSrc) {
        lightboxImg.src = trigger.dataset.imgSrc;
      }
      lightbox.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

function initCertCarousel() {
  const carousel = document.querySelector('.cert-carousel');
  const dots = document.querySelectorAll('.cert-dot');

  if (!carousel || dots.length === 0) return;

  carousel.addEventListener('scroll', () => {
    // Calculate which card is currently most visible
    const scrollLeft = carousel.scrollLeft;
    const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
    const gap = 20; // from CSS gap: 20px
    const index = Math.round(scrollLeft / (cardWidth + gap));

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  });

  // Optional: Make dots clickable to scroll to card
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
      const gap = 20;
      carousel.scrollTo({
        left: i * (cardWidth + gap),
        behavior: 'smooth'
      });
    });
  });

  // Prev / Next button functionality
  const prevBtn = document.getElementById('certPrevBtn');
  const nextBtn = document.getElementById('certNextBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
      const gap = 20;
      carousel.scrollBy({
        left: -(cardWidth + gap),
        behavior: 'smooth'
      });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
      const gap = 20;
      carousel.scrollBy({
        left: (cardWidth + gap),
        behavior: 'smooth'
      });
    });
  }
}

// --- FAQ Accordion Logic ---
function initFaq() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      // Toggle current item
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(faq => faq.classList.remove('active'));

      // If it wasn't active, open it
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// --- ROI Calculator Logic ---
function initRoiCalculator() {
  const hoursInput = document.getElementById('roiHours');
  const rateInput = document.getElementById('roiRate');
  const hoursDisplay = document.getElementById('roiHoursDisplay');
  const rateDisplay = document.getElementById('roiRateDisplay');
  const resultMonthly = document.getElementById('roiResultMonthly');
  const resultYearly = document.getElementById('roiResultYearly');
  const currencySelect = document.getElementById('roiCurrency');

  if (!hoursInput || !rateInput || !resultMonthly || !resultYearly) return;

  function calculateROI() {
    const hours = parseFloat(hoursInput.value) || 0;
    const rate = parseFloat(rateInput.value) || 0;
    const currency = currencySelect ? currencySelect.value : '$';

    // Update displays
    if (hoursDisplay) hoursDisplay.textContent = hours;
    if (rateDisplay) rateDisplay.textContent = currency + rate;

    // Assume 75% reduction in manual hours
    const hoursSavedPerWeek = hours * 0.75;
    const weeklySavings = hoursSavedPerWeek * rate;
    const monthlySavings = weeklySavings * 4.33; // Avg weeks in a month
    const yearlySavings = weeklySavings * 52;

    // Format numbers
    resultMonthly.textContent = currency + Math.round(monthlySavings).toLocaleString();
    resultYearly.textContent = currency + Math.round(yearlySavings).toLocaleString();
  }

  hoursInput.addEventListener('input', calculateROI);
  rateInput.addEventListener('input', calculateROI);
  if (currencySelect) currencySelect.addEventListener('change', calculateROI);

  // Initial calculation
  calculateROI();
}
