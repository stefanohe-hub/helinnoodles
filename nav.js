/* 禾临阁 HELIN NOODLES — the top bar shared by the home page and the story page:
   three links (story, menu, visit) and, on phones, one button that opens the four languages. */
(function () {
  'use strict';

  var LABELS = {
    story: { zh: '故事', en: 'Story', nl: 'Verhaal', fr: 'Histoire' },
    menu: { zh: '菜单', en: 'Menu', nl: 'Kaart', fr: 'Carte' },
    visit: { zh: '到店', en: 'Visit', nl: 'Praktisch', fr: 'Adresse' },
    aria: { zh: '网站导航', en: 'Site navigation', nl: 'Sitenavigatie', fr: 'Navigation du site' }
  };
  var SHORT = { zh: '中文', en: 'EN', nl: 'NL', fr: 'FR' };

  function $(id) { return document.getElementById(id); }

  // French typography: a no-break space before : ; ? ! and inside « », and in 1 300,
  // so that a line never starts with a colon or a closing quote, and a number is never cut in two.
  // Done once, here, for every French string of the menu and the story, before a page is drawn.
  function frenchSpaces(o) {
    if (!o || typeof o !== 'object') { return; }
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (k === 'fr' && typeof v === 'string') {
        o[k] = v.replace(/ ([:;?!»])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/(\d) (\d{3})(?!\d)/g, '$1\u00A0$2');
      } else if (v && typeof v === 'object') { frenchSpaces(v); }
    });
  }
  frenchSpaces(window.HELIN);
  frenchSpaces(window.HELIN_STORY);

  // A link to the other page keeps the language when the address chose one (…/?lang=nl)
  function query(lang) { return /[?&]lang=/.test(window.location.search || '') ? '?lang=' + lang : ''; }

  function link(href, text, current) {
    var a = document.createElement('a');
    a.setAttribute('href', href);
    if (current) { a.setAttribute('aria-current', 'page'); }
    a.appendChild(document.createTextNode(text));
    return a;
  }

  function closeLang() {
    var box = $('lang-box');
    if (!box) { return; }
    box.removeAttribute('data-open');
    $('lang-toggle').setAttribute('aria-expanded', 'false');
  }

  window.HELIN_NAV = {
    labels: LABELS,
    query: query,
    // page: 'home' or 'story'
    render: function (lang, page) {
      var q = query(lang);
      var home = page === 'home' ? '' : 'index.html' + q;
      var links = $('nav-links');
      if (links) {
        while (links.firstChild) { links.removeChild(links.firstChild); }
        links.setAttribute('aria-label', LABELS.aria[lang]);
        links.appendChild(link(page === 'story' ? '#top' : 'story.html' + q, LABELS.story[lang], page === 'story'));
        links.appendChild(link(home + '#noodles', LABELS.menu[lang], false));
        links.appendChild(link(home + '#visit', LABELS.visit[lang], false));
      }
      var brand = document.querySelector('.nav-brand');
      if (brand && page === 'story') { brand.setAttribute('href', 'index.html' + q); }
      var toggle = $('lang-toggle');
      if (toggle) { toggle.textContent = SHORT[lang]; }
      closeLang();
    }
  };

  // At the very top of a page the bar has no ground of its own (styles.css, .at-top): the opening screen has no seam under it
  function atTop() { document.documentElement.classList[(window.pageYOffset || 0) < 8 ? 'add' : 'remove']('at-top'); }
  atTop();
  window.addEventListener('scroll', atTop, { passive: true });

  var toggle = $('lang-toggle');
  if (toggle) {
    toggle.addEventListener('click', function (event) {
      var box = $('lang-box');
      var open = box.getAttribute('data-open') !== 'true';
      if (open) { box.setAttribute('data-open', 'true'); } else { box.removeAttribute('data-open'); }
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      event.stopPropagation();
    });
    document.addEventListener('click', function (event) {
      var box = $('lang-box');
      if (box && box.getAttribute('data-open') === 'true' && !box.contains(event.target)) { closeLang(); }
    });
    // Escape closes the list; if the keyboard was inside it, it goes back to the button that opened it
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') { return; }
      var box = $('lang-box');
      var inside = box && box.getAttribute('data-open') === 'true' && box.contains(document.activeElement);
      closeLang();
      if (inside) { toggle.focus(); }
    });
  }
})();
