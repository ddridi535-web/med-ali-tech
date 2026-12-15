// إدارة الوضع الداكن/الفاتح
const savedTheme = localStorage.getItem('mat-theme');
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        btn.textContent = isLight ? '🌙 داكن' : '☀️ فاتح';
        btn.addEventListener('click', () => {
            const currentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
            if (currentlyLight) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('mat-theme', 'dark');
                btn.textContent = '☀️ فاتح';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('mat-theme', 'light');
                btn.textContent = '🌙 داكن';
            }
        });
    }
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// تسجيل Service Worker لدعم PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}
