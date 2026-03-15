// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// Animate stat numbers
function animateVal(el, target, prefix = '', suffix = '') {
    const isFloat = target % 1 !== 0;
    const duration = 1500;
    const start = performance.now();
    const update = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 4);
        const val = isFloat ? (ease * target).toFixed(1) : Math.round(ease * target).toLocaleString();
        el.textContent = prefix + val + suffix;
        if (t < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

window.addEventListener('load', () => {
    const stats = document.querySelectorAll('.stat-num');
    const values = [12847, 98.4, 5, 4320];
    const prefixes = ['', '', '', '$'];
    const suffixes = ['', '%', ' min', ''];
    stats.forEach((el, i) => animateVal(el, values[i], prefixes[i], suffixes[i]));

    // Animate product items in
    document.querySelectorAll('.product-item').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-16px)';
        el.style.transition = `opacity 0.4s ease ${i * 0.08}s, transform 0.4s ease ${i * 0.08}s`;
        requestAnimationFrame(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
        });
    });
});
