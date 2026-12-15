// 1. Base64 Encode / Decode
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
        out.textContent = 'خطأ: النص المدخل غير صالح لـ Base64';
    }
}

// 2. SHA-256 Hash using Web Crypto API
async function runSha256() {
    const input = document.getElementById('hash-input').value;
    const out = document.getElementById('hash-output');
    if (!input) { out.textContent = 'أدخل نصاً أولاً'; return; }
    const data = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const hex = Array.from(new Uint8Array(digest))
        .map(b => b.toString(16).padStart(2, '0')).join('');
    out.textContent = hex;
}

// 3. JSON Formatter / Validator
function runJsonFormat() {
    const input = document.getElementById('json-input').value;
    const out = document.getElementById('json-output');
    try {
        const parsed = JSON.parse(input);
        out.textContent = JSON.stringify(parsed, null, 2);
    } catch (e) {
        out.textContent = 'JSON غير صالح: ' + e.message;
    }
}
