// Loaded in <head> so the saved theme applies before paint (no flash). Light is the default.
if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
document.addEventListener('click', function (e) {
    if (!e.target.closest('.theme-toggle')) return;
    var dark = document.documentElement.dataset.theme !== 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// Language: English is the default; each translatable element carries its Arabic in data-ar.
var lang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';
function applyLang() {
    var ar = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(function (el) {
        if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
        el.innerHTML = ar ? el.dataset.ar : el.dataset.en;
    });
}
applyLang(); // sets lang/dir (and <title>) before paint
document.addEventListener('DOMContentLoaded', applyLang);
document.addEventListener('click', function (e) {
    if (!e.target.closest('.lang-toggle')) return;
    lang = lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', lang);
    applyLang();
});

// GA4: count contact clicks (email, GitHub, LinkedIn, resume) as one "contact_click" event.
document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || !window.gtag) return;
    var h = a.getAttribute('href');
    var method = h.indexOf('mailto:') === 0 ? 'email'
        : /github\.com/.test(h) ? 'github'
        : /linkedin\.com/.test(h) ? 'linkedin'
        : /\.pdf(\?|$)/i.test(h) ? 'resume' : null;
    if (!method) return;
    gtag('event', 'contact_click', {
        method: method,
        link_location: a.closest('nav') ? 'navbar' : a.closest('footer') ? 'footer' : 'get_in_touch'
    });
});
