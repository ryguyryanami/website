// Turns the text of any [data-cutout] element into cut-out letter tiles,
// like the name on the album cover. The real text stays available to screen
// readers through a visually hidden copy; the tiles themselves are hidden
// from them.
(function () {
    document.querySelectorAll('[data-cutout]').forEach(function (el) {
        var text = el.textContent.trim();
        if (!text) return;
        el.textContent = '';
        var sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = text;
        el.appendChild(sr);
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
