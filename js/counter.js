// Stat Card number count up animation

export function initCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  const countUp = (el) => {
    const targetStr = el.getAttribute('data-target') || '0';
    const suffix = el.getAttribute('data-suffix') || '';
    const target = parseInt(targetStr, 10) || 0;
    const isDoubleDigit = targetStr.length === 2 && targetStr.startsWith('0');
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease Out Quad interpolation: f(t) = t * (2 - t)
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);

      let displayValue = currentValue;
      if (isDoubleDigit && currentValue < 10) {
        displayValue = '0' + currentValue;
      }

      el.textContent = displayValue + suffix;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        let finalDisplay = target;
        if (isDoubleDigit && target < 10) {
          finalDisplay = '0' + target;
        }
        el.textContent = finalDisplay + suffix; // Ensure exact final value
      }
    };

    requestAnimationFrame(animate);
  };

  const observerOptions = {
    root: null,
    threshold: 0.2 // Trigger when 20% visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        countUp(el);
        observer.unobserve(el); // Only run once
      }
    });
  }, observerOptions);

  statNumbers.forEach(num => observer.observe(num));
}
