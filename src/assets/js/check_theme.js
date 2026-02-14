(function() {
        try {
            const theme = localStorage.getItem('theme');
            const supportDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (theme === 'dark' || (!theme && supportDark)) {
                document.documentElement.classList.add('dark');
            }
        } catch (e) {
            // If localStorage is blocked, we just do nothing and stay in default mode
        }
    })();