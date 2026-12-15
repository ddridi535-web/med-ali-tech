const t = (s) => (window.i18n ? window.i18n.t(s) : s);

const savedTheme = localStorage.getItem('mat-theme');
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        btn.textContent = isLight ? t('🌙 داكن') : t('☀️ فاتح');
        btn.addEventListener('click', () => {
            const currentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
            if (currentlyLight) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('mat-theme', 'dark');
                btn.textContent = t('☀️ فاتح');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('mat-theme', 'light');
                btn.textContent = t('🌙 داكن');
            }
        });
    }
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}
