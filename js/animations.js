// GSAP Animations and ScrollTrigger Configuration

export function initAnimations() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap || !ScrollTrigger) {
    console.warn("GSAP or ScrollTrigger CDN is not loaded. Skipping GSAP animations.");
    return;
  }

  // Register ScrollTrigger Plugin
  gsap.registerPlugin(ScrollTrigger);

  // --- Hero Load Animation Timeline ---
  const heroTl = gsap.timeline({
    delay: 0.1,
    onComplete: () => {
      // Clear inline opacity/transform styles so CSS overrides and browser defaults work naturally
      // and guarantee all hero elements are 100% visible and clickable!
      gsap.set('.hero-badge, .hero-tagline, .hero-name-bold, .hero-name-cursive, .hero-title, .hero-desc, .hero-buttons, .hero-btn-outline, .hero-btn-filled, .hero-social-btn, #heroPhotoBox', {
        clearProps: 'opacity,transform,visibility'
      });
    }
  });

  // Name bold word: fade in, y: 30 -> 0, duration 0.6s, delay 0.1s
  heroTl.from('.hero-name-bold', { opacity: 0, y: 30, duration: 0.6, ease: "power2.out" }, 0.1);

  // Name cursive word: fade in, opacity 0 -> 1, duration 0.5s, delay 0.3s
  heroTl.from('.hero-name-cursive', { opacity: 0, duration: 0.5, ease: "power2.out" }, 0.3);

  // Available badge: fade in, y: 10 -> 0, duration 0.4s, delay 0.5s
  heroTl.from('.hero-badge', { opacity: 0, y: 10, duration: 0.4, ease: "power2.out" }, 0.5);

  // Tagline: fade in, y: 15 -> 0, duration 0.5s, delay 0.6s
  heroTl.from('.hero-tagline', { opacity: 0, y: 15, duration: 0.5, ease: "power2.out" }, 0.6);

  // Title line: fade in, y: 15 -> 0, duration 0.4s, delay 0.7s
  heroTl.from('.hero-title', { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, 0.7);

  // Description: fade in, y: 15 -> 0, duration 0.4s, delay 0.8s
  heroTl.from('.hero-desc', { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, 0.8);

  // CTA buttons: fade in, y: 15 -> 0, duration 0.4s, delay 0.9s
  heroTl.from('.hero-buttons > *', { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, 0.9);

  // Social icons: fade in, stagger 0.08s each, delay 1.0s
  heroTl.from('.hero-social-btn', { opacity: 0, y: 15, stagger: 0.08, duration: 0.4, ease: "power2.out" }, 1.0);

  // Photo placeholder: fade in, scale/y slide, duration 0.7s, timed alongside/after text (0.7s)
  heroTl.from('#heroPhotoBox', {
    opacity: 0,
    y: 20,
    scale: 0.95,
    duration: 0.7,
    ease: "power2.out"
  }, 0.7);

  // --- Subtly Parallax Photo ---
  gsap.to('#heroPhotoBox', {
    yPercent: 15,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // --- Unified Scroll Reveal Animations ---
  // Reusable settings for a consistent slide-up + fade-in effect across the site
  const scrollRevealSettings = {
    opacity: 0,
    y: 24,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.12,
    clearProps: "opacity,transform,visibility" // FIX: Clears GSAP inline styles so CSS hover states & Font Awesome icons don't break!
  };

  // --- Section Headers ---
  gsap.utils.toArray('.dual-heading, .services-subtext, .skills-intro, .process-subtitle, .projects-section > .container > p, .testimonial-label').forEach(header => {
    gsap.from(header, {
      scrollTrigger: { trigger: header, start: "top 85%", once: true },
      ...scrollRevealSettings,
      stagger: 0
    });
  });

  // 1. About Me (Cards)
  gsap.from('#about .card', {
    scrollTrigger: { trigger: '#about', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 2. Services (Cards)
  gsap.from('#servicesGrid .service-card', {
    scrollTrigger: { trigger: '#services', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 3. Skills (Separate timelines so they animate concurrently)
  gsap.from('#skills .pill-skill', {
    scrollTrigger: { trigger: '#skills', start: "top 85%", once: true },
    ...scrollRevealSettings,
    stagger: 0.05 // faster stagger for pills
  });

  gsap.from('#skills .tool-box', {
    scrollTrigger: { trigger: '#skills', start: "top 85%", once: true },
    ...scrollRevealSettings,
    stagger: 0.1 // stagger for boxes
  });

  gsap.from('#skills .core-competencies-card', {
    scrollTrigger: { trigger: '#skills', start: "top 85%", once: true },
    ...scrollRevealSettings,
    delay: 0.3 // slight delay to align with the tool boxes
  });

  // 4. Work / Projects (Cards)
  gsap.from('#projectsGrid .project-card', {
    scrollTrigger: { trigger: '#projects', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.5 Process Cards
  gsap.from('#process .process-card', {
    scrollTrigger: { trigger: '#process', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.6 Certifications
  gsap.from('#certifications .cert-carousel-wrapper', {
    scrollTrigger: { trigger: '#certifications', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.7 Testimonials Entrance
  gsap.from('#testimonials .testimonial-card', {
    scrollTrigger: { trigger: '#testimonials', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.71 Problem Cards
  gsap.from('#problem .problem-card', {
    scrollTrigger: { trigger: '#problem', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.72 Case Studies Cards
  gsap.from('#case-studies .case-study-card', {
    scrollTrigger: { trigger: '#case-studies', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.73 FAQ Items
  gsap.from('#faq .faq-item', {
    scrollTrigger: { trigger: '#faq', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.74 ROI Calculator Cards
  gsap.from('#roi-calculator .roi-input-card, #roi-calculator .roi-result-card', {
    scrollTrigger: { trigger: '#roi-calculator', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 4.8 Testimonials Auto-Slider (Seamless GSAP Loop)
  const testimCarousel = document.querySelector('.testimonial-carousel');
  if (testimCarousel) {
    const originalCards = Array.from(testimCarousel.querySelectorAll('.testimonial-card'));

    // Clone cards to create a seamless infinite loop
    originalCards.forEach(card => testimCarousel.appendChild(card.cloneNode(true)));

    let marqueeTween;

    function initMarquee() {
      if (marqueeTween) marqueeTween.kill();
      // Temporarily reset styles to allow the browser to compute natural percentage widths
      gsap.set(testimCarousel, { x: 0, width: "100%" });
      const allCards = Array.from(testimCarousel.querySelectorAll('.testimonial-card'));
      allCards.forEach(c => {
        c.style.flex = '';
        c.style.width = '';
      });

      const gap = 24; // from CSS
      // Use getBoundingClientRect for sub-pixel precision instead of offsetWidth integer rounding
      const cardWidth = originalCards[0].getBoundingClientRect().width;
      const step = cardWidth + gap;
      const totalWidth = step * originalCards.length;

      // Lock the exact pixel widths so they don't collapse when we expand the container
      allCards.forEach(card => {
        card.style.flex = `0 0 ${cardWidth}px`;
        card.style.width = `${cardWidth}px`;
      });

      // Expand the container's bounding box so the browser doesn't optimize/clip it when it moves off-screen
      testimCarousel.style.width = `${step * allCards.length}px`;

      // Constant speed: e.g. 60px per second
      const duration = totalWidth / 60;

      marqueeTween = gsap.to(testimCarousel, {
        x: -totalWidth,
        duration: duration,
        ease: "none",
        repeat: -1
      });
    }

    // Delay slightly to ensure fonts/CSS are loaded for accurate width calculations
    setTimeout(initMarquee, 100);

    // Pause on hover
    testimCarousel.addEventListener('mouseenter', () => {
      if (marqueeTween) marqueeTween.pause();
    });

    // Resume on mouse leave
    testimCarousel.addEventListener('mouseleave', () => {
      if (marqueeTween) marqueeTween.play();
    });

    // Reset on resize to prevent misalignment
    window.addEventListener('resize', () => {
      clearTimeout(testimCarousel.resizeTimer);
      testimCarousel.resizeTimer = setTimeout(initMarquee, 200);
    });
  }

  // 5. Contact Section (Left Info Card, Right Form Card)
  gsap.from('#contact .card', {
    scrollTrigger: { trigger: '#contact', start: "top 85%", once: true },
    ...scrollRevealSettings
  });

  // 6. Footer
  gsap.from('footer', {
    scrollTrigger: { trigger: 'footer', start: "top 95%", once: true },
    ...scrollRevealSettings,
    stagger: 0 // Footer usually just fades in as one unit
  });
}
