// Scroll Progress Bar Logic

export function initScrollProgress() {
  const progressBar = document.getElementById('progressBar');
  if (!progressBar) return;

  const updateProgress = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const scrollHeight = document.documentElement.scrollHeight;
    const innerHeight = window.innerHeight;
    
    // Prevent division by zero
    const scrollDistance = scrollHeight - innerHeight;
    const scrollPercentage = scrollDistance > 0 ? (scrollY / scrollDistance) * 100 : 0;
    
    progressBar.style.width = `${scrollPercentage}%`;
  };

  // Listen to scroll and resize events (since document height can change on resize)
  window.addEventListener('scroll', updateProgress);
  window.addEventListener('resize', updateProgress);
  
  // Initial run
  updateProgress();
}
