// Loaded in <head> so the saved theme applies before paint (no flash). Light is the default.
if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
document.addEventListener('click', function (e) {
    if (!e.target.closest('.theme-toggle')) return;
    var dark = document.documentElement.dataset.theme !== 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});
