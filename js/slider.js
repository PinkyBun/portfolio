// Services Slider — auto-slide, arrows, dots, looping
export function initSlider() {
  const track = document.getElementById('servicesGrid');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  let activeIndex = 0;
  let autoTimer = null;
  const AUTO_INTERVAL = 4000;

  function totalCards() {
    return track.querySelectorAll('.service-card').length;
  }

  // Max slide index (one card step at a time, 3 visible on desktop)
  function maxIndex() {
    return Math.max(0, totalCards() - 3);
  }

  function totalDots() {
    return maxIndex() + 1;
  }

  // ===== Move Slider =====
  function moveSlider() {
    const cards = track.querySelectorAll('.service-card');
    if (!cards.length) return;

    const gap = 32; // 2rem
    const step = cards[0].offsetWidth + gap;
    const offset = activeIndex * step;

    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
  }

  // ===== Dots =====
  function buildDots() {
    const count = totalDots();
    dotsContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      if (i === activeIndex) dot.classList.add('dot-active');
      dot.addEventListener('click', () => {
        activeIndex = i;
        moveSlider();
        resetAuto();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('dot-active', i === activeIndex);
    });
  }

  // ===== Auto-slide =====
  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => {
      activeIndex++;
      if (activeIndex > maxIndex()) {
        activeIndex = 0; // loop back
      }
      moveSlider();
    }, AUTO_INTERVAL);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function resetAuto() {
    stopAuto();
    startAuto();
  }

  // ===== Arrow Handlers =====
  prevBtn.addEventListener('click', () => {
    activeIndex--;
    if (activeIndex < 0) activeIndex = maxIndex(); // loop
    moveSlider();
    resetAuto();
  });

  nextBtn.addEventListener('click', () => {
    activeIndex++;
    if (activeIndex > maxIndex()) activeIndex = 0; // loop
    moveSlider();
    resetAuto();
  });

  // ===== Responsive Rebuild =====
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (activeIndex > maxIndex()) activeIndex = maxIndex();
      buildDots();
      moveSlider();
    }, 150);
  });

  // ===== Touch / Swipe =====
  let startX = 0;
  let dragging = false;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    dragging = true;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!dragging) return;
    dragging = false;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        activeIndex = activeIndex >= maxIndex() ? 0 : activeIndex + 1;
      } else {
        activeIndex = activeIndex <= 0 ? maxIndex() : activeIndex - 1;
      }
      moveSlider();
      resetAuto();
    }
  }, { passive: true });

  // ===== Init =====
  requestAnimationFrame(() => {
    buildDots();
    moveSlider();
    startAuto();
  });
}
