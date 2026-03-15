(function() {
    try {
        // Dark is the default. Only switch to light if the user explicitly chose it.
        if (localStorage.getItem('theme') !== 'light') {
            document.documentElement.classList.add('dark');
        }
    } catch (e) {}
})();
