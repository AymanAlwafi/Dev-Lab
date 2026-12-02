// Loaded in <head> so the saved theme applies before paint (no flash). Light is the default.
if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
document.addEventListener('click', function (e) {
    if (!e.target.closest('.theme-toggle')) return;
    var dark = document.documentElement.dataset.theme !== 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// GA4: count contact clicks (email, GitHub, LinkedIn, resume) as one "contact_click" event.
document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || !window.gtag) return;
    var h = a.getAttribute('href');
    var method = h.indexOf('mailto:') === 0 ? 'email'
        : /github\.com/.test(h) ? 'github'
        : /linkedin\.com/.test(h) ? 'linkedin'
        : /\.pdf$/i.test(h) ? 'resume' : null;
    if (!method) return;
    gtag('event', 'contact_click', {
        method: method,
        link_location: a.closest('nav') ? 'navbar' : a.closest('footer') ? 'footer' : 'get_in_touch'
    });
});
