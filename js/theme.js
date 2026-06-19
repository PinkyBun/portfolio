// Theme management (Light/Dark Mode)

export function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Toggle theme click handler
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.classList.contains('light') ? 'light' : 'dark';
    let newTheme = 'dark';
    
    if (currentTheme === 'dark') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      newTheme = 'light';
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      newTheme = 'dark';
    }
    
    localStorage.setItem('theme', newTheme);
  });
}
