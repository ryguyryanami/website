// Turns the text of any [data-cutout] element into cut-out letter tiles,
// like the name on the album cover. The real text stays readable to screen
// readers and search engines through aria-label.
(function () {
    document.querySelectorAll('[data-cutout]').forEach(function (el) {
        var text = el.textContent.trim();
        if (!text) return;
        el.setAttribute('aria-label', text);
        el.textContent = '';
        text.split(/\s+/).forEach(function (word) {
            var w = document.createElement('span');
            w.className = 'cutout__word';
            w.setAttribute('aria-hidden', 'true');
            Array.from(word).forEach(function (ch) {
                var l = document.createElement('span');
                l.className = 'cutout__l';
                l.textContent = ch;
                w.appendChild(l);
            });
            el.appendChild(w);
        });
    });
})();
