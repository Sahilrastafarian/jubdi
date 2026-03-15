const toggleBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    // 1. Toggle the class
    const isDark = html.classList.toggle('dark');
    
    // 2. Persist the choice
    // Using setItem is the standard way to interact with the API
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

