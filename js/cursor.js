// Custom Cursor Logic — Desktop Only

export function initCursor() {
  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (!dot || !outline) return;

  // Track coordinates on mousemove
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    // Instantly set position. Lag is achieved on outline via CSS transitions in cursor.css
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    
    outline.style.left = `${x}px`;
    outline.style.top = `${y}px`;
  });

  // Use event delegation to toggle hover state when hovering interactive elements
  document.addEventListener('mouseover', (e) => {
    if (e.target && e.target.closest('a, button, select, textarea, input, .interactive')) {
      document.body.classList.add('cursor-hovered');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target && e.target.closest('a, button, select, textarea, input, .interactive')) {
      document.body.classList.remove('cursor-hovered');
    }
  });
}
