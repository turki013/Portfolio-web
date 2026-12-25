(function () {
    const root = document.documentElement;
    const storageKey = 'site-theme';
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem(storageKey);
    } catch (error) {
        console.warn('Theme preference could not be read from storage.', error);
    }

    root.dataset.theme = savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : systemPrefersLight ? 'light' : 'dark';

    function setupThemeToggles() {
        const toggles = document.querySelectorAll('[data-theme-toggle]');

        function syncToggles() {
            const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            const actionLabel = nextTheme === 'light' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن';
            toggles.forEach((toggle) => {
                toggle.setAttribute('aria-label', actionLabel);
                toggle.setAttribute('title', actionLabel);
                const label = toggle.querySelector('[data-theme-label]');
                if (label) label.textContent = nextTheme === 'light' ? 'فاتح' : 'داكن';
            });
        }

        toggles.forEach((toggle) => {
            toggle.addEventListener('click', () => {
                root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
                try {
                    localStorage.setItem(storageKey, root.dataset.theme);
                } catch (error) {
                    console.warn('Theme preference could not be saved to storage.', error);
                }
                syncToggles();
            });
        });

        syncToggles();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupThemeToggles, { once: true });
    } else {
        setupThemeToggles();
    }
})();
