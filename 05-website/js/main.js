'use strict';
// Shared constants: these are proposed rates, not approved commercial terms.
const STUDENT_DISCOUNT = 0.30;
const COMPANION_DISCOUNT = 0.20;
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menu && navigation) {
    menu.addEventListener('click', () => {
        const open = navigation.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(open));
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        navigation.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    }));
}
// Calculate today's date in UAE time (the project serves Al Dhafra).
function uaeToday() {
    const parts = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const part = type => parts.find(p => p.type === type).value;
    return `${part('year')}-${part('month')}-${part('day')}`;
}
document.querySelectorAll('[data-future-date]').forEach(input => { input.min = uaeToday(); });
// A demo reference is not a booking or a server receipt.
function demoReference() {
    return 'DEMO-' + Math.random().toString(36).slice(2,8).toUpperCase();
}
function showDemoResult(form, title, lines, downloadable = false) {
    const result = form.querySelector('.form-result');
    const reference = demoReference();
    result.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = title + ' · ' + reference;
    result.append(heading);
    lines.forEach(line => {
        const paragraph = document.createElement('p');
        paragraph.textContent = line;
        result.append(paragraph);
    });
    const notice = document.createElement('p');
    notice.textContent = 'Simulation only — no booking has been made.';
    result.append(notice);
    if (downloadable) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-outline';
        button.textContent = 'Download reservation summary';
        button.addEventListener('click', () => {
            const blob = new Blob([`${title}\n${reference}\n\n${lines.join('\n')}\n\n${notice.textContent}\n`], {type:'text/plain;charset=utf-8'});
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = reference.toLowerCase() + '.txt';
            document.body.append(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
        result.append(button);
    }
    result.hidden = false;
}
// Enable demo submission only when JavaScript is running.
document.querySelectorAll('.demo-form button[type=submit]').forEach(button => { button.disabled = false; });
// The other two forms have their own page-specific submit handlers.
document.querySelectorAll('.demo-form:not(#trip-form):not(#reservation-form)').forEach(form => {
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const choices = [...form.querySelectorAll('select, input[type=text], textarea')].map(field => `${field.labels[0].textContent}: ${field.value}`);
        showDemoResult(form, `${form.dataset.kind} preview created`, choices);
        form.reset();
    });
});
// Clear stale confirmation when the user begins editing a form again.
document.querySelectorAll('.demo-form').forEach(form => form.addEventListener('input', () => {
    form.querySelector('.form-result').hidden = true;
}));

// Use the original Wikimedia file if its thumbnail is unavailable.
document.querySelectorAll("img[data-photo-fallback]").forEach(img => {
  const fallback = () => { if (img.dataset.photoFallback) { const url = img.dataset.photoFallback; delete img.dataset.photoFallback; img.src = url; } };
  img.addEventListener("error", fallback);
  if (img.complete && !img.naturalWidth) fallback();
});
