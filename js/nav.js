(function () {
    'use strict';

    // Mapatge de cada pàgina interna a la seva categoria del menú principal
    var PAGE_CATEGORY_MAP = {
        // Matemàtiques
        'matematiques.html': 'matematiques.html',
        'caixes.html': 'matematiques.html',
        'geometrylab.html': 'matematiques.html',
        'maquinafuncions.html': 'matematiques.html',
        'operacionsmate.html': 'matematiques.html',
        'rellotge.html': 'matematiques.html',
        'sudokus.html': 'matematiques.html',
        'xifresilletres.html': 'matematiques.html',

        // Llengües
        'llengues.html': 'llengues.html',
        'comprensions.html': 'llengues.html',
        'aprendrecatala.html': 'llengues.html',
        'frasescat.html': 'llengues.html',
        'fraseseng.html': 'llengues.html',
        'fraseses.html': 'llengues.html',
        'irreggularverbs.html': 'llengues.html',
        'memory-pictures.html': 'llengues.html',
        'tabooeng.html': 'llengues.html',
        'vocabularicatala.html': 'llengues.html',
        'accentuacio.html': 'llengues.html',
        'gramatica.html': 'llengues.html',

        // Medi
        'medi.html': 'medi.html',
        'capitalsespanya.html': 'medi.html',
        'capitalseuropa.html': 'medi.html',
        'comarques.html': 'medi.html',
        'estatsmateria.html': 'medi.html',
        'cos-huma.html': 'medi.html',
        'sistema-solar.html': 'medi.html',
        'ecosistemes.html': 'medi.html',
        'linia-temps.html': 'medi.html',
        'medi-ambient.html': 'medi.html',

        // Música
        'musica.html': 'musica.html',
        'endevinanota.html': 'musica.html',
        'musiclab.html': 'musica.html',

        // Art
        'art.html': 'art.html',
        'laboratoricolor.html': 'art.html',
        'simetria.html': 'art.html',
        'pixelart.html': 'art.html',
        'repteart.html': 'art.html',
        'estilsart.html': 'art.html',

        // Jocs
        'jocs.html': 'jocs.html',
        'memory.html': 'jocs.html',
        'bingo.html': 'jocs.html',
        'cartro3.html': 'jocs.html',
        'healthy.html': 'jocs.html',
        'mots.html': 'jocs.html',
        'penjat.html': 'jocs.html',
        'ruleta-sort.html': 'jocs.html',
        'sopa.html': 'jocs.html',

        // Gestió
        'gestio.html': 'gestio.html',
        'eines.html': 'gestio.html',
        'grups.html': 'gestio.html',
        'qr.html': 'gestio.html'
    };

    function getCurrentFileName() {
        var path = window.location.pathname || '';
        var file = path.substring(path.lastIndexOf('/') + 1).toLowerCase();
        if (!file) {
            return 'index.html';
        }
        return file;
    }

    function initNavigation() {
        var header = document.querySelector('header.glass-header');
        if (!header) return;

        // 1. Ressaltar la pàgina o categoria activa
        var currentFile = getCurrentFileName();
        var activeTarget = PAGE_CATEGORY_MAP[currentFile] || currentFile;

        if (currentFile === 'index.html') {
            var logoLink = header.querySelector('.nav-logo');
            if (logoLink) {
                logoLink.classList.add('active');
                logoLink.setAttribute('aria-current', 'page');
            }
        } else {
            var links = header.querySelectorAll('.nav-links a.nav-item');
            links.forEach(function (link) {
                var href = (link.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
                var linkFile = href.substring(href.lastIndexOf('/') + 1);
                if (linkFile === activeTarget) {
                    link.classList.add('active');
                    link.setAttribute('aria-current', 'page');
                }
            });
        }

        // 2. Menú mòbil desplegable
        var toggleBtn = header.querySelector('.nav-toggle');
        var navLinks = header.querySelector('.nav-links');
        if (!toggleBtn || !navLinks) return;

        function closeMenu() {
            navLinks.classList.remove('is-open');
            toggleBtn.setAttribute('aria-expanded', 'false');
            var icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }

        function openMenu() {
            navLinks.classList.add('is-open');
            toggleBtn.setAttribute('aria-expanded', 'true');
            var icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        }

        toggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (navLinks.classList.contains('is-open')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        document.addEventListener('click', function (e) {
            if (navLinks.classList.contains('is-open') && !header.contains(e.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
                closeMenu();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNavigation);
    } else {
        initNavigation();
    }
})();
