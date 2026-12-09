/* 禾临阁 HELIN NOODLES — draws the page from menu-data.js in the chosen language. */
(function () {
  'use strict';

  var D = window.HELIN;
  var LANGS = ['zh', 'en', 'nl', 'fr'];
  var HTML_LANG = { zh: 'zh-Hans', en: 'en', nl: 'nl', fr: 'fr' };
  var STORE_KEY = 'helin-lang';
  var TAG_TEXT = { veg: 'VEG', vegan: 'VEGAN' };

  function $(id) { return document.getElementById(id); }

  // Small DOM helper: h('p', {class: 'x'}, ['text', node])
  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    var key;
    if (attrs) {
      for (key in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, key) && attrs[key] != null) {
          node.setAttribute(key, attrs[key]);
        }
      }
    }
    (children || []).forEach(function (child) {
      if (child == null || child === false) { return; }
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function clear(node) { while (node.firstChild) { node.removeChild(node.firstChild); } }

  function startLang() {
    // a link can choose the language: …/?lang=nl (handy for a QR code or a shared link)
    var asked = /[?&]lang=([a-z]{2})/i.exec(window.location.search || '');
    if (asked && LANGS.indexOf(asked[1].toLowerCase()) >= 0) { return asked[1].toLowerCase(); }
    try {
      var saved = window.localStorage.getItem(STORE_KEY);
      if (LANGS.indexOf(saved) >= 0) { return saved; }
    } catch (e) { /* storage not available: fall through */ }
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) >= 0) { return code; }
    }
    return 'en';
  }

  function tagNode(tag, lang) {
    var text = tag === 'hot' ? (lang === 'zh' ? '辣' : D.ui.legendHot[lang]) : TAG_TEXT[tag];
    return h('span', { class: 'tag ' + tag }, [text]);
  }

  function priceNode(price) {
    return h('span', { class: 'price' }, ['€ ' + price]);
  }

  function photoNode(item, altText, lang) {
    if (item.photo === false) { return null; }
    if (item.photo) {
      var open = h('button', { type: 'button', class: 'photo has-img', 'aria-label': altText }, [
        h('img', { src: item.photo, alt: altText, loading: 'lazy' })
      ]);
      open.addEventListener('click', function () { showPhoto(item.photoLarge || item.photo, altText, item.photo); });
      return open;
    }
    return h('div', { class: 'photo' }, [
      h('img', { class: 'mark', src: 'img/he.svg', alt: '' }),
      h('span', null, [D.ui.photoSoon[lang]])
    ]);
  }

  // Large view of a dish photo. Closes on tap, on the close button or with Escape.
  // The small list picture shows at once; the large one replaces it when it has loaded.
  var opener = null;
  var CLOSE_LABEL = { 'zh-Hans': '关闭', en: 'Close', nl: 'Sluiten', fr: 'Fermer' };
  function showPhoto(src, caption, thumb) {
    var box = $('viewer');
    if (!box) {
      box = h('div', { id: 'viewer', class: 'viewer', role: 'dialog', 'aria-modal': 'true', hidden: '' }, [
        h('button', { type: 'button', class: 'viewer-close', 'aria-label': 'Close' }, ['×']),
        h('img', { alt: '' }),
        h('p', { class: 'viewer-cap' })
      ]);
      box.addEventListener('click', hidePhoto);
      document.body.appendChild(box);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { hidePhoto(); } });
    }
    box.querySelector('.viewer-close').setAttribute('aria-label', CLOSE_LABEL[document.documentElement.lang] || 'Close');
    var img = box.querySelector('img');
    opener = document.activeElement;
    img.setAttribute('data-want', src);
    img.src = thumb || src;
    if (thumb && thumb !== src) {
      var big = new Image();
      big.onload = function () { if (!box.hidden && img.getAttribute('data-want') === src) { img.src = src; } };
      big.src = src;
    }
    img.alt = caption;
    box.querySelector('.viewer-cap').textContent = caption;
    box.hidden = false;
    document.documentElement.classList.add('viewing');
    box.querySelector('.viewer-close').focus();
  }
  function hidePhoto() {
    var box = $('viewer');
    if (!box || box.hidden) { return; }
    box.hidden = true;
    document.documentElement.classList.remove('viewing');
    if (opener && opener.focus) { opener.focus(); }
    opener = null;
  }

  function dishNode(item, lang) {
    var primary = item.pendingName ? item.name.zh : item.name[lang];
    var nameKids = [primary];
    (item.tags || []).forEach(function (tag) { nameKids.push(' ', tagNode(tag, lang)); });
    if (item.pendingName) { nameKids.push(' ', h('span', { class: 'tag pending' }, [D.ui.pending[lang]])); }

    var body = [
      h('div', { class: 'dish-top' }, [
        h('h4', { class: 'dish-name' }, nameKids),
        item.price ? priceNode(item.price) : null
      ])
    ];

    if (lang !== 'zh' && !item.pendingName) {
      body.push(h('p', { class: 'dish-sub dish-zh', lang: 'zh-Hans' }, [item.name.zh]));
    }

    var parts = [];
    if (item.desc && item.desc[lang]) { parts.push(item.desc[lang]); }
    if (item.pcs) { parts.push(item.pcs + ' ' + D.ui.pcs[lang]); }
    if (parts.length) { body.push(h('p', { class: 'dish-sub' }, [parts.join(' · ')])); }

    if (item.variants) {
      body.push(h('ul', { class: 'variants' }, item.variants.map(function (v) {
        return h('li', null, [v.label[lang] + ' ', priceNode(v.price)]);
      })));
    }

    var photo = photoNode(item, primary, lang);
    return h('li', { class: photo ? 'dish' : 'dish no-photo' }, [photo, h('div', { class: 'dish-body' }, body)]);
  }

  function groupNode(group, lang) {
    var kids = [];
    if (group.title) {
      var headKids = [h('span', null, [group.title[lang]])];
      if (lang !== 'zh') { headKids.push(h('span', { class: 'zh', lang: 'zh-Hans' }, [group.title.zh])); }
      (group.tags || []).forEach(function (tag) { headKids.push(tagNode(tag, lang)); });
      kids.push(h('h3', { class: 'group-head' }, headKids));
    }
    kids.push(h('ul', { class: 'dishes' }, group.items.map(function (item) { return dishNode(item, lang); })));
    return h('div', { class: 'group' }, kids);
  }

  function sectionHead(title, lang, extraClass) {
    return h('h2', { class: 'section-head' + (extraClass ? ' ' + extraClass : '') }, [
      h('span', { class: 'big', lang: 'zh-Hans' }, [title.zh]),
      lang !== 'zh' ? h('span', { class: 'label' }, [title[lang]]) : null
    ]);
  }

  function noodleBox(lang) {
    return h('div', { class: 'noodle-box' }, [
      h('h3', null, [D.ui.chooseNoodle[lang]]),
      h('ul', { class: 'noodle-types' }, D.noodleTypes.map(function (n) {
        return h('li', null, [
          h('span', { lang: 'zh-Hans' }, [n.zh]),
          lang !== 'zh' ? h('span', { class: 'py' }, [n.pinyin]) : null
        ]);
      })),
      h('ul', { class: 'five', lang: 'zh-Hans' }, D.fiveColours.map(function (c) {
        return h('li', null, [h('span', { class: 'dot', style: 'background:' + c.colour }), c.zh]);
      })),
      h('p', { class: 'five-text' }, [D.ui.fiveColours[lang]])
    ]);
  }

  function sectionNode(section, lang) {
    var kids = [sectionHead(section.title, lang)];
    if (section.pricesPending) { kids.push(h('p', { class: 'section-note' }, [D.ui.priceSoon[lang]])); }
    section.groups.forEach(function (group) { kids.push(groupNode(group, lang)); });
    if (section.showNoodleTypes) { kids.push(noodleBox(lang)); }
    return h('section', { class: 'section', id: section.id }, kids);
  }

  function routeButton(lang, primary) {
    return h('a', { class: primary ? 'btn primary' : 'btn', href: D.shop.mapLink, target: '_blank', rel: 'noopener' }, [D.ui.route[lang]]);
  }

  function render(lang) {
    var ui = D.ui;
    document.documentElement.lang = HTML_LANG[lang];
    document.title = lang === 'zh' ? '禾临阁 HELIN NOODLES · ' + D.ui.tagline.zh : 'HELIN NOODLES 禾临阁 · ' + D.ui.tagline[lang];

    var draft = $('draft');
    if (D.draft) {
      draft.hidden = false;
      draft.lang = HTML_LANG[lang];
      draft.textContent = ui.draft[lang];
    } else {
      draft.hidden = true;
    }

    Array.prototype.forEach.call($('lang').querySelectorAll('button'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    var intro = $('intro');
    clear(intro);
    intro.appendChild(h('h2', { class: 'tagline' }, [ui.tagline[lang]]));
    intro.appendChild(h('p', { class: 'facts' }, [D.shop.street + ', ' + D.shop.city + ' · ' + ui.daily[lang]]));
    intro.appendChild(h('div', { class: 'actions' }, [
      routeButton(lang, true),
      h('a', { class: 'btn', href: D.shop.phoneLink }, [ui.call[lang]])
    ]));

    var jump = $('jump');
    clear(jump);
    jump.setAttribute('aria-label', ui.jump[lang]);
    D.sections.map(function (s) { return { id: s.id, title: s.title }; })
      .concat([{ id: 'visit', title: ui.visit }])
      .forEach(function (entry) {
        var btn = h('button', { type: 'button', 'data-target': entry.id }, [entry.title[lang]]);
        btn.addEventListener('click', function () {
          var target = $(entry.id);
          if (target) { target.scrollIntoView({ block: 'start' }); }
        });
        jump.appendChild(btn);
      });

    var menu = $('menu');
    clear(menu);
    D.sections.forEach(function (section) { menu.appendChild(sectionNode(section, lang)); });

    var legend = $('legend');
    clear(legend);
    legend.appendChild(h('span', null, [h('span', { class: 'tag vegan' }, ['VEGAN']), ui.legendVegan[lang]]));
    legend.appendChild(h('span', null, [h('span', { class: 'tag veg' }, ['VEG']), ui.legendVeg[lang]]));
    legend.appendChild(h('span', null, [h('span', { class: 'tag hot' }, ['辣']), ui.legendHot[lang]]));

    var visit = $('visit');
    clear(visit);
    visit.appendChild(sectionHead(ui.visit, lang, 'small'));
    visit.appendChild(h('dl', { class: 'info' }, [
      h('dt', null, [ui.address[lang]]),
      h('dd', null, [D.shop.street, h('br'), D.shop.city]),
      h('dt', null, [ui.hours[lang]]),
      h('dd', null, [ui.daily[lang]]),
      h('dt', null, [ui.phone[lang]]),
      h('dd', null, [h('a', { href: D.shop.phoneLink }, [D.shop.phoneText])])
    ]));
    visit.appendChild(h('div', { class: 'actions' }, [routeButton(lang, false)]));

    $('foot').textContent = ui.foot[lang];
    markCurrent();
  }

  // Show on the chips which section is on screen right now.
  var currentId = null;
  var barHeight = 0;
  function markCurrent() {
    var jump = $('jump');
    // the chip row can be one or two lines tall: sections stop just below it when a chip is pressed
    if (jump.offsetHeight !== barHeight) {
      barHeight = jump.offsetHeight;
      document.documentElement.style.setProperty('--jump-h', barHeight + 'px');
    }
    var line = jump.getBoundingClientRect().bottom + 24;
    var found = null;
    Array.prototype.forEach.call(document.querySelectorAll('.section, .visit'), function (sec) {
      if (sec.getBoundingClientRect().top <= line) { found = sec.id; }
    });
    // at the very end of the page the last section may be too short to reach the line
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { found = 'visit'; }
    var changed = found !== currentId;
    currentId = found;
    Array.prototype.forEach.call(jump.querySelectorAll('button'), function (btn) {
      var on = btn.getAttribute('data-target') === found;
      if (on) { btn.setAttribute('aria-current', 'true'); } else { btn.removeAttribute('aria-current'); }
      if (on && changed) {
        // keep the active chip in view inside the chip row, without moving the page
        var left = btn.offsetLeft - (jump.clientWidth - btn.offsetWidth) / 2;
        jump.scrollLeft = Math.max(0, left);
      }
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) { return; }
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; markCurrent(); });
  }, { passive: true });
  window.addEventListener('resize', markCurrent);

  function setLang(lang) {
    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) { /* storage not available */ }
    // if the address chose a language, keep it in step with the button the visitor pressed
    try {
      if (/[?&]lang=/.test(window.location.search) && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) { /* older browsers: the address stays as it was */ }
    render(lang);
  }

  $('lang').addEventListener('click', function (event) {
    var btn = event.target.closest('button[data-lang]');
    if (btn) { setLang(btn.getAttribute('data-lang')); }
  });

  render(startLang());
})();
