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

// 3. Optional: Listen for system changes while the page is open
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    // Only auto-switch if the user hasn't made a manual choice
    if (!localStorage.getItem('theme')) {
        html.classList.toggle('dark', e.matches);
    }
});