function t(s) { return window.i18n ? window.i18n.t(s) : s; }

function runBase64(mode) {
    const input = document.getElementById('b64-input').value;
    const out = document.getElementById('b64-output');
    try {
        if (mode === 'encode') {
            out.textContent = btoa(unescape(encodeURIComponent(input)));
        } else {
            out.textContent = decodeURIComponent(escape(atob(input.trim())));
        }
    } catch (e) {
        out.textContent = t('خطأ: النص المدخل غير صالح لـ Base64');
    }
}

async function runSha256() {
    const input = document.getElementById('hash-input').value;
    const out = document.getElementById('hash-output');
    if (!input) { out.textContent = t('أدخل نصاً أولاً'); return; }
    const data = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const hex = Array.from(new Uint8Array(digest))
        .map(b => b.toString(16).padStart(2, '0')).join('');
    out.textContent = hex;
}

function runJsonFormat() {
    const input = document.getElementById('json-input').value;
    const out = document.getElementById('json-output');
    try {
        const parsed = JSON.parse(input);
        out.textContent = JSON.stringify(parsed, null, 2);
    } catch (e) {
        out.textContent = t('JSON غير صالح:') + ' ' + e.message;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const bind = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
    };
    bind('b64-encode', () => runBase64('encode'));
    bind('b64-decode', () => runBase64('decode'));
    bind('hash-btn', runSha256);
    bind('json-btn', runJsonFormat);
});
