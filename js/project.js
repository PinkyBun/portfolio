import { initNavbar } from './navbar.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  // Theme Toggle logic for this page
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.classList.contains('light') ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.classList.remove(current);
      document.documentElement.classList.add(next);
      localStorage.setItem('theme', next);
    });
  }

  // Slider Logic
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length === 0) return;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    if (dots.length > 0) dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (dots.length > 0) dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startSlider() {
    slideInterval = setInterval(nextSlide, 4000);
  }

  function stopSlider() {
    clearInterval(slideInterval);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopSlider();
      startSlider();
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopSlider();
      startSlider();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      stopSlider();
      startSlider();
    });
  });

  startSlider();

  // Lightbox Logic
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  
  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.className = 'lightbox-close';
  lightbox.appendChild(closeBtn);
  
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'lightbox-content';
  lightbox.appendChild(contentWrapper);

  document.body.appendChild(lightbox);

  slides.forEach(slide => {
    slide.style.cursor = 'pointer';
    
    slide.addEventListener('click', () => {
      lightbox.classList.add('active');
      contentWrapper.innerHTML = ''; 
      
      const img = slide.querySelector('img');
      if (img) {
        const clone = img.cloneNode();
        contentWrapper.appendChild(clone);
      } else {
        const style = getComputedStyle(slide);
        const placeholder = document.createElement('div');
        placeholder.style.width = '80vw';
        placeholder.style.height = '80vh';
        placeholder.style.backgroundColor = style.backgroundColor;
        placeholder.style.backgroundImage = style.backgroundImage;
        placeholder.style.backgroundSize = 'contain';
        placeholder.style.backgroundPosition = 'center';
        placeholder.style.backgroundRepeat = 'no-repeat';
        placeholder.style.borderRadius = '8px';
        contentWrapper.appendChild(placeholder);
      }
      stopSlider(); 
    });
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target === closeBtn) {
      lightbox.classList.remove('active');
      startSlider();
    }
  });
});
