// Theme: remembers the choice on every page, tab and visit.
(function () {
    const KEY = 'theme';
    const root = document.body;
    const toggle = document.getElementById('themeToggle');

    function readCookie(name) {
        return document.cookie.split('; ').reduce((value, part) => {
            const [key, val] = part.split('=');
            return key === name ? decodeURIComponent(val) : value;
        }, '');
    }

    function savedTheme() {
        try {
            return localStorage.getItem(KEY) || readCookie(KEY);
        } catch (e) {
            return readCookie(KEY);
        }
    }

    function systemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function apply(theme) {
        root.classList.toggle('light-theme', theme === 'light');
        if (toggle) toggle.classList.toggle('active', theme === 'light');
        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) themeColor.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
    }

    function save(theme) {
        try {
            localStorage.setItem(KEY, theme);
        } catch (e) { }
        document.cookie = KEY + '=' + theme + '; max-age=31536000; path=/; SameSite=Lax';
    }

    apply(savedTheme() || systemTheme());

    if (toggle) {
        toggle.addEventListener('click', () => {
            const next = root.classList.contains('light-theme') ? 'dark' : 'light';
            apply(next);
            save(next);
        });
    }

    // Keep other open tabs and pages in sync.
    window.addEventListener('storage', (e) => {
        if (e.key === KEY) apply(e.newValue || systemTheme());
    });
})();
