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
  
  // Available badge: fade in, y: 10 -> 0, duration 0.4s, delay 0.1s
  heroTl.from('.hero-badge', { opacity: 0, y: 10, duration: 0.4, ease: "power2.out" }, 0.1);
  
  // Tagline: fade in, y: 15 -> 0, duration 0.5s, delay 0.2s
  heroTl.from('.hero-tagline', { opacity: 0, y: 15, duration: 0.5, ease: "power2.out" }, 0.2);
  
  // Name bold word: fade in, y: 30 -> 0, duration 0.6s, delay 0.3s
  heroTl.from('.hero-name-bold', { opacity: 0, y: 30, duration: 0.6, ease: "power2.out" }, 0.3);
  
  // Name cursive word: fade in, opacity 0 -> 1, duration 0.5s, delay 0.5s
  heroTl.from('.hero-name-cursive', { opacity: 0, duration: 0.5, ease: "power2.out" }, 0.5);
  
  // Title line: fade in, y: 15 -> 0, duration 0.4s, delay 0.6s
  heroTl.from('.hero-title', { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, 0.6);
  
  // Description: fade in, y: 15 -> 0, duration 0.4s, delay 0.7s
  heroTl.from('.hero-desc', { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, 0.7);
  
  // CTA buttons: fade in, y: 15 -> 0, duration 0.4s, delay 0.8s
  heroTl.from('.hero-buttons > *', { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, 0.8);
  
  // Social icons: fade in, stagger 0.08s each, delay 0.9s
  heroTl.from('.hero-social-btn', { opacity: 0, y: 15, stagger: 0.08, duration: 0.4, ease: "power2.out" }, 0.9);
  
  // Photo placeholder: fade in, scale/y slide, duration 0.7s, timed alongside/after text (0.7s)
  heroTl.from('#heroPhotoBox', {
    opacity: 0,
    y: 20,
    scale: 0.95,
    duration: 0.7,
    ease: "power2.out"
  }, 0.7);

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
