function t(s) { return window.i18n ? window.i18n.t(s) : s; }

function generateSecurePassword() {
    const length = parseInt(document.getElementById('pw-length').value, 10) || 16;
    const useUpper = document.getElementById('pw-upper').checked;
    const useLower = document.getElementById('pw-lower').checked;
    const useDigits = document.getElementById('pw-digits').checked;
    const useSymbols = document.getElementById('pw-symbols').checked;

    let chars = '';
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (useDigits) chars += '0123456789';
    if (useSymbols) chars += '!@#$%^&*()-_=+[]{};:,.?';

    const out = document.getElementById('pw-output');
    if (!chars) {
        out.textContent = t('اختر مجموعة أحرف واحدة على الأقل');
        return;
    }

    const randomBytes = new Uint32Array(length);
    crypto.getRandomValues(randomBytes);
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars[randomBytes[i] % chars.length];
    }
    out.textContent = password;

    const entropy = Math.round(length * Math.log2(chars.length));
    const meta = document.getElementById('pw-meta');
    if (meta) meta.textContent = `${t('الطول:')} ${length} | ${t('الإنتروبيا التقريبية:')} ${entropy} ${t('بت')}`;
}

function ipToInt(ip) {
    return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
}

function intToIp(n) {
    return [24, 16, 8, 0].map((shift) => (n >>> shift) & 255).join('.');
}

function calculateCidr() {
    const ipInput = document.getElementById('cidr-ip').value.trim();
    const prefix = parseInt(document.getElementById('cidr-prefix').value, 10);
    const out = document.getElementById('cidr-output');

    const parts = ipInput.split('.');
    if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255) || isNaN(prefix) || prefix < 0 || prefix > 32) {
        out.textContent = t('أدخل عنوان IPv4 صحيحاً وبادئة بين 0 و 32');
        return;
    }

    const ipInt = ipToInt(ipInput);
    const mask = prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0;
    const network = ipInt & mask;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const totalHosts = Math.pow(2, 32 - prefix);
    const usableHosts = prefix >= 31 ? totalHosts : Math.max(0, totalHosts - 2);
    const firstHost = prefix >= 31 ? network : network + 1;
    const lastHost = prefix >= 31 ? broadcast : broadcast - 1;

    out.textContent = [
        `${t('الشبكة (Network):')} ${intToIp(network)}/${prefix}`,
        `${t('قناع الشبكة (Mask):')} ${intToIp(mask)}`,
        `${t('البث (Broadcast):')} ${intToIp(broadcast)}`,
        `${t('نطاق المضيفين:')} ${intToIp(firstHost)} — ${intToIp(lastHost)}`,
        `${t('إجمالي العناوين:')} ${totalHosts} | ${t('مضيفون قابلون للاستخدام:')} ${usableHosts}`
    ].join('\n');
}

document.addEventListener('DOMContentLoaded', () => {
    const bind = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
    };
    bind('pw-btn', generateSecurePassword);
    bind('cidr-btn', calculateCidr);
});
