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
    // a piece that is deliberately in one language (a Chinese name, an original passage) stays as it is
    // when a visitor's browser translates the page
    if (attrs && attrs.lang) { node.setAttribute('translate', 'no'); }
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

  // A photograph comes in softly once it has arrived (or at once when it was already there, or could not be loaded).
  function soft(img) {
    function show() { img.classList.add('in'); }
    img.classList.add('ph');
    if (img.complete) { show(); } else { img.addEventListener('load', show); img.addEventListener('error', show); }
    return img;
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

  // The small line above a heading shows the name in the other script: English on the Chinese page, Chinese elsewhere.
  function altLang(lang) { return lang === 'zh' ? 'en' : 'zh'; }

  function tagNode(tag, lang) {
    var text = tag === 'hot' ? (lang === 'zh' ? '辣' : D.ui.legendHot[lang]) : TAG_TEXT[tag];
    return h('span', { class: 'tag ' + tag }, [text]);
  }

  function priceNode(price) {
    return h('span', { class: 'price' }, ['€ ' + price]);
  }

  // A dish opens its sheet when it has a photo, a text about it, or confirmed allergens
  // (and, while empty photo places are shown, whenever it has a photo place).
  function canOpen(item) {
    return !!item.photo || !!item.info || Array.isArray(item.al) || (D.emptyPhotoPlaces && item.photo !== false);
  }

  // The first sentence of a text: the line that stands under a dish name in the list.
  function firstSentence(text) {
    // a Chinese full stop ends the sentence at once; a Latin one only before a space or at the end (so "16.80" stays whole)
    var m = /^(.+?(?:[。！？]|[.!?](?=\s|$)))/.exec(text);
    return m ? m[1] : text;
  }

  // Does this dish show a photo place in the list? Its own photo always shows. An empty place (the 禾 mark) shows
  // when the site is set to show empty places, or when another dish of the same group already has its photo,
  // so that the names of one group stay in one line.
  function hasPlace(item, group) {
    if (item.photo === false) { return false; }
    if (item.photo) { return true; }
    if (D.emptyPhotoPlaces) { return true; }
    return !!(group && group.items.some(function (other) { return !!other.photo; }));
  }

  function photoNode(item, altText, lang, opens, group) {
    if (!hasPlace(item, group)) { return null; }
    if (item.photo && opens) {
      // the whole row is one button (see .row-open): the picture is part of it; the large view is inside the sheet
      return h('div', { class: 'photo has-img' }, [
        h('img', { src: item.photo, alt: '', loading: 'lazy', decoding: 'async' })
      ]);
    }
    if (item.photo) {
      var open = h('button', { type: 'button', class: 'photo has-img', 'aria-label': altText }, [
        h('img', { src: item.photo, alt: altText, loading: 'lazy', decoding: 'async' })
      ]);
      open.addEventListener('click', function () { showPhoto(item.photoLarge || item.photo, altText, item.photo); });
      return open;
    }
    // the place is kept for the photo; until then it shows the 禾 mark only (the words are for screen readers)
    return h('div', { class: 'photo' }, [
      h('img', { class: 'mark', src: 'img/he.svg', alt: '' }),
      h('span', { class: 'sr' }, [D.ui.photoSoon[lang]])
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

  // The sheet of one dish: photo, names, price, a few words about it and its allergens.
  // On a phone it comes up from the bottom; on a wide screen it stands in the middle.
  // It closes with the close button, a tap beside it, Escape or the phone's Back button.
  var sheetOpener = null;
  var sheetInHistory = false;
  function sheetBox() {
    var box = $('sheet');
    if (box) { return box; }
    box = h('div', { id: 'sheet', class: 'sheet', hidden: '' }, [
      h('div', { class: 'sheet-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'sheet-name', tabindex: '-1' }, [
        h('button', { type: 'button', class: 'sheet-close' }, ['×']),
        h('div', { class: 'sheet-scroll' })
      ])
    ]);
    box.addEventListener('click', function (e) { if (e.target === box) { closeSheet(); } });
    box.querySelector('.sheet-close').addEventListener('click', function () { closeSheet(); });
    // Tab stays inside the sheet
    box.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') { return; }
      var stops = box.querySelectorAll('button');
      var first = stops[0];
      var last = stops[stops.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.querySelector('.sheet-card'))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.body.appendChild(box);
    return box;
  }

  // The four noodle shapes, each with a few words about it. In Chinese these are two characters and the four stay
  // in one row; in the other languages the notes are longer and the four stand two by two on a phone.
  // Drawn under the head of the noodle section and inside the sheet of each noodle dish.
  function typesList(lang) {
    return h('ul', { class: lang !== 'zh' ? 'noted' : null }, D.noodleTypes.map(function (n) {
      var note = n.note && n.note[lang];
      return h('li', { lang: 'zh-Hans', class: note ? 'has-note' : null }, [
        h('span', { class: 'type-name' }, [n.zh, lang !== 'zh' ? h('span', { lang: 'zh-Latn' }, [n.pinyin]) : null]),
        note ? h('span', { class: 'type-note', lang: HTML_LANG[lang] }, [note]) : null
      ]);
    }));
  }

  // The group a section points to (the extras, from the noodles), wherever it stands on the menu.
  function groupById(id) {
    var found = null;
    D.sections.forEach(function (sec) {
      sec.groups.forEach(function (g) { if (g.id === id) { found = g; } });
    });
    return found;
  }

  // What a guest decides along with a noodle dish: the shape of the noodles and what to add.
  // Nothing new is claimed here: both already stand on the page for the whole section, this brings them to the dish.
  function choiceNodes(section, lang) {
    var kids = [];
    if (section.showNoodleTypes) {
      kids.push(h('h3', { class: 'sheet-h' }, [D.ui.chooseNoodle[lang]]));
      kids.push(h('div', { class: 'types in-sheet' }, [typesList(lang)]));
    }
    var extras = section.more && groupById(section.more.to);
    if (extras && extras.title) {
      kids.push(h('h3', { class: 'sheet-h' }, [extras.title[lang]]));
      kids.push(h('ul', { class: 'variants sheet-extras' }, extras.items.map(function (x) {
        return h('li', null, [h('span', null, [x.pendingName ? x.name.zh : x.name[lang]]), x.price ? priceNode(x.price) : null]);
      })));
    }
    return kids;
  }

  function allergenNodes(item, lang) {
    var ui = D.ui;
    var kids = [h('h3', { class: 'sheet-h' }, [ui.allergens[lang]])];
    if (!Array.isArray(item.al)) {
      // not confirmed by the kitchen yet: never show a guess
      kids.push(h('p', { class: 'sheet-soon' }, [ui.allergensSoon[lang]]));
      return kids;
    }
    if (item.al.length) {
      kids.push(h('ul', { class: 'al' }, item.al.map(function (key) {
        return h('li', null, [D.allergens[key] ? D.allergens[key][lang] : key]);
      })));
    } else {
      kids.push(h('p', { class: 'sheet-none' }, [ui.allergensNone[lang]]));
    }
    kids.push(h('p', { class: 'sheet-note' }, [ui.allergensNote[lang]]));
    return kids;
  }

  function openSheet(item, group, section, lang) {
    var box = sheetBox();
    var card = box.querySelector('.sheet-card');
    var scroll = box.querySelector('.sheet-scroll');
    var primary = item.pendingName ? item.name.zh : item.name[lang];
    var kids = [];
    clear(scroll);

    if (item.photo) {
      var large = item.photoLarge || item.photo;
      var img = h('img', { src: item.photo, alt: primary, decoding: 'async' });
      if (large !== item.photo) {
        var big = new Image();
        big.onload = function () { if (img.isConnected) { img.src = large; } };
        big.src = large;
      }
      var pic = h('button', { type: 'button', class: 'sheet-photo has-img', 'aria-label': primary }, [img]);
      pic.addEventListener('click', function () { showPhoto(large, primary, item.photo); });
      kids.push(pic);
    } else if (item.photo !== false && D.emptyPhotoPlaces) {
      kids.push(h('div', { class: 'sheet-photo' }, [
        h('img', { class: 'mark', src: 'img/he.svg', alt: '' }),
        h('span', null, [D.ui.photoSoon[lang]])
      ]));
    }
    card.className = kids.length ? 'sheet-card' : 'sheet-card no-photo';

    var nameKids = [primary];
    // the marks of the dish and those of its group (the hot-oil noodles carry their "spicy" on the group title)
    (item.tags || []).concat(group.tags || []).forEach(function (tag) { nameKids.push(' ', tagNode(tag, lang)); });
    if (item.pendingName) { nameKids.push(' ', h('span', { class: 'tag pending' }, [D.ui.pending[lang]])); }

    var price = null;
    if (item.price) {
      price = priceNode(item.price);
    } else if (!item.variants) {
      price = h('span', { class: 'price none' }, [D.ui.priceSoon[lang]]);
    }

    var body = [
      h('p', { class: 'eyebrow' }, [(group.title || section.title)[lang]]),
      h('div', { class: 'sheet-top' }, [h('h2', { id: 'sheet-name', class: 'sheet-name' }, nameKids), price])
    ];
    if (lang !== 'zh' && !item.pendingName) {
      body.push(h('p', { class: 'alt alt-zh', lang: 'zh-Hans' }, [item.name.zh]));
    }
    var parts = [];
    // the few words (desc) only when there is no text about the dish: the text says the same and more
    if (item.desc && item.desc[lang] && !(item.info && item.info[lang])) { parts.push(item.desc[lang]); }
    if (item.pcs) { parts.push(item.pcs + ' ' + D.ui.pcs[lang]); }
    if (parts.length) { body.push(h('p', { class: 'alt' }, [parts.join(' · ')])); }
    if (item.variants) {
      body.push(h('ul', { class: 'variants' }, item.variants.map(function (v) {
        return h('li', null, [h('span', null, [v.label[lang]]), priceNode(v.price)]);
      })));
    }
    if (item.info && item.info[lang]) { body.push(h('p', { class: 'sheet-info' }, [item.info[lang]])); }
    choiceNodes(section, lang).forEach(function (node) { body.push(node); });
    allergenNodes(item, lang).forEach(function (node) { body.push(node); });
    kids.push(h('div', { class: 'sheet-body' }, body));
    kids.forEach(function (node) { scroll.appendChild(node); });

    box.querySelector('.sheet-close').setAttribute('aria-label', D.ui.close[lang]);
    sheetOpener = document.activeElement;
    box.hidden = false;
    document.documentElement.classList.add('sheet-open');
    scroll.scrollTop = 0;
    card.focus();
    // the phone's Back button closes the sheet and the visitor stays on the page
    try {
      window.history.pushState({ helinSheet: item.id }, '');
      sheetInHistory = true;
    } catch (e) { sheetInHistory = false; }
  }

  function closeSheet(fromHistory) {
    var box = $('sheet');
    if (!box || box.hidden) { return; }
    box.hidden = true;
    document.documentElement.classList.remove('sheet-open');
    if (sheetOpener && sheetOpener.focus) { sheetOpener.focus({ preventScroll: true }); }
    sheetOpener = null;
    var goBack = sheetInHistory && !fromHistory;
    sheetInHistory = false;
    if (goBack) {
      // take the sheet's step out of the history again. The step back arrives a moment later as a "popstate":
      // it is counted here so that it cannot close a sheet the visitor opened in the meantime.
      ownBack += 1;
      window.history.back();
      window.setTimeout(function () { ownBack = 0; }, 800);
    }
  }

  var ownBack = 0;
  window.addEventListener('popstate', function () {
    if (ownBack > 0) { ownBack -= 1; return; }
    hidePhoto();
    closeSheet(true);
  });
  // Escape closes the layer on top: first the large photo, then the sheet
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    var viewer = $('viewer');
    if (viewer && !viewer.hidden) { hidePhoto(); return; }
    closeSheet();
  });

  function rowNode(item, lang, group, section) {
    var primary = item.pendingName ? item.name.zh : item.name[lang];
    var opens = canOpen(item);
    var nameKids = [primary];
    if (opens) {
      // the name is the button; its ::after covers the whole row, so a tap anywhere on the row opens the sheet
      var openBtn = h('button', { type: 'button', class: 'row-open', 'aria-haspopup': 'dialog' }, [
        primary, h('span', { class: 'sr' }, [' · ' + D.ui.more[lang]])
      ]);
      openBtn.addEventListener('click', function () { openSheet(item, group, section, lang); });
      nameKids = [openBtn];
    }
    (item.tags || []).forEach(function (tag) { nameKids.push(' ', tagNode(tag, lang)); });
    if (item.pendingName) { nameKids.push(' ', h('span', { class: 'tag pending' }, [D.ui.pending[lang]])); }

    var price = null;
    if (item.price) {
      price = priceNode(item.price);
    } else if (!item.variants) {
      // no price yet: a dash for the eye, the words for a screen reader
      price = h('span', { class: 'price none' }, [
        h('span', { 'aria-hidden': 'true' }, ['—']),
        h('span', { class: 'sr' }, [D.ui.priceSoon[lang]])
      ]);
    }

    var body = [
      h('div', { class: 'row-top' }, [h('h4', { class: lang === 'zh' || item.pendingName ? 'name' : 'name lat' }, nameKids), price])
    ];

    // other languages: the Chinese name stands under the translated one.
    // On phones the price moves down to that line (see .has-zh in styles.css), so a long name gets the whole width.
    var hasZh = lang !== 'zh' && !item.pendingName;
    if (hasZh) {
      body.push(h('p', { class: 'alt alt-zh', lang: 'zh-Hans' }, [item.name.zh]));
    }

    // one line about the dish, as on a printed menu: the first sentence of its text (the whole text stands in the sheet).
    // A dish without such a text keeps its few words (desc).
    // Two dishes of one group never show the same line: when their first sentences are equal, each shows its whole text.
    var lead = item.info && item.info[lang] ? firstSentence(item.info[lang]) : null;
    if (lead && group.items.some(function (other) {
      return other !== item && other.info && other.info[lang] && firstSentence(other.info[lang]) === lead;
    })) { lead = item.info[lang]; }
    var parts = [];
    if (!lead && item.desc && item.desc[lang]) { parts.push(item.desc[lang]); }
    if (item.pcs) { parts.push(item.pcs + ' ' + D.ui.pcs[lang]); }
    if (parts.length) { body.push(h('p', { class: 'alt' }, [parts.join(' · ')])); }
    if (lead) { body.push(h('p', { class: 'lead-line' }, [lead])); }

    if (item.variants) {
      body.push(h('ul', { class: 'variants' }, item.variants.map(function (v) {
        return h('li', null, [h('span', null, [v.label[lang]]), priceNode(v.price)]);
      })));
    }

    var photo = photoNode(item, primary, lang, opens, group);
    return h('li', { class: (photo ? 'row' : 'row no-photo') + (opens ? ' can-open' : '') }, [
      photo,
      h('div', { class: hasZh ? 'row-body has-zh' : 'row-body' }, body),
      opens ? h('span', { class: 'chev', 'aria-hidden': 'true' }, ['›']) : null
    ]);
  }

  function groupNode(group, lang, section) {
    var kids = [];
    if (group.title) {
      var headKids = [h('span', null, [group.title[lang]])];
      if (lang !== 'zh') { headKids.push(h('span', { class: 'zh', lang: 'zh-Hans' }, [group.title.zh])); }
      (group.tags || []).forEach(function (tag) { headKids.push(' ', tagNode(tag, lang)); });
      kids.push(h('h3', null, headKids));
    }
    kids.push(h('ul', { class: 'list' }, group.items.map(function (item) { return rowNode(item, lang, group, section); })));
    // a group with an id can be pointed to from elsewhere on the page (the extras, from under the noodles)
    return h('div', { class: 'group', id: group.id || null }, kids);
  }

  function sectionNode(section, lang) {
    var other = altLang(lang);
    var head = [
      h('p', { class: 'eyebrow', lang: HTML_LANG[other] }, [section.title[other]]),
      h('h2', { class: lang === 'zh' ? 'cjk' : null }, [section.title[lang]])
    ];
    if (section.pricesPending) { head.push(h('p', { class: 'sec-note' }, [D.ui.priceSoon[lang]])); }
    var kids = [h('header', { class: 'sec-head' }, head)];
    if (section.showNoodleTypes) {
      kids.push(h('div', { class: 'types' }, [
        h('p', null, [D.ui.chooseNoodle[lang]]),
        typesList(lang)
      ]));
    }
    section.groups.forEach(function (group) { kids.push(groupNode(group, lang, section)); });
    // one quiet line under the last group: where the things that go with these dishes stand (the extras)
    if (section.more) {
      kids.push(h('p', { class: 'sec-more' }, [h('a', { href: '#' + section.more.to }, [section.more.text[lang]])]));
    }
    return h('section', { class: 'sec', id: section.id }, kids);
  }

  function routeButton(lang) {
    return h('a', { class: 'pill', href: D.shop.mapLink, target: '_blank', rel: 'noopener' }, [D.ui.route[lang]]);
  }

  function render(lang) {
    var ui = D.ui;
    var other = altLang(lang);
    document.documentElement.lang = HTML_LANG[lang];
    document.title = lang === 'zh' ? '禾临阁 HELIN NOODLES · ' + ui.tagline.zh : 'HELIN NOODLES 禾临阁 · ' + ui.tagline[lang];

    var draft = $('draft');
    if (D.trial) {
      // a trial that is not published: say so, always in the owner's language
      draft.hidden = false;
      draft.textContent = D.trial;
    } else if (D.draft) {
      draft.hidden = false;
      draft.textContent = ui.draft[lang];
    } else {
      draft.hidden = true;
    }

    $('skip').textContent = ui.skip[lang];

    Array.prototype.forEach.call($('lang').querySelectorAll('button'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    // opening screen
    $('hero-eyebrow').textContent = ui.tagline[lang];
    // two short lines: pulled to order and (before the opening day) when the shop opens; then the address.
    // Once the shop is open the second line holds the opening hours.
    var sub = $('hero-sub');
    clear(sub);
    if (D.open) {
      sub.appendChild(h('b', null, [ui.pulled[lang]]));
      sub.appendChild(h('span', { class: 'dot', 'aria-hidden': 'true' }, ['·']));
      sub.appendChild(document.createTextNode(D.shop.street + ', ' + D.shop.city));
      sub.appendChild(h('br'));
      sub.appendChild(document.createTextNode(ui.daily[lang]));
    } else {
      sub.appendChild(h('b', null, [ui.pulled[lang]]));
      sub.appendChild(h('span', { class: 'dot', 'aria-hidden': 'true' }, ['·']));
      sub.appendChild(h('wbr'));
      sub.appendChild(h('b', null, [ui.soon[lang]]));
      sub.appendChild(h('br'));
      sub.appendChild(document.createTextNode(D.shop.street + ', ' + D.shop.city));
    }
    var cta = $('hero-cta');
    clear(cta);
    // the menu is the first thing a guest wants. Second: once the shop is open, the way to it;
    // before the opening day nobody should be sent to a closed door, so the second link leads to the story
    // (the map button stays in the visit block, right under the opening date).
    cta.appendChild(h('a', { class: 'pill', href: '#noodles' }, [ui.menuGo[lang]]));
    if (D.open) {
      cta.appendChild(h('a', { class: 'more', href: D.shop.mapLink, target: '_blank', rel: 'noopener' }, [ui.route[lang]]));
    } else {
      cta.appendChild(h('a', { class: 'more', href: 'story.html' + window.HELIN_NAV.query(lang) }, [ui.storyEyebrow[lang]]));
    }

    // the card that opens the story page
    window.HELIN_NAV.render(lang, 'home');
    var teaser = $('teaser');
    clear(teaser);
    teaser.appendChild(h('a', { class: 'teaser-card', href: 'story.html' + window.HELIN_NAV.query(lang) }, [
      h('span', { class: 'teaser-pic' }, [
        h('picture', null, [
          h('source', { type: 'image/avif', srcset: 'img/story/wheat-shadow-800.avif 800w, img/story/wheat-shadow-1200.avif 1200w', sizes: '(min-width: 960px) 580px, 100vw' }),
          soft(h('img', { src: 'img/story/wheat-shadow.jpg', alt: '', loading: 'lazy', decoding: 'async', width: '1200', height: '1600' }))
        ])
      ]),
      h('span', { class: 'teaser-text' }, [
        h('span', { class: 'eyebrow' }, [ui.storyEyebrow[lang]]),
        h('h2', { class: lang === 'zh' ? null : 'lat' }, [ui.storyTitle[lang]]),
        h('span', { class: 'lead' }, [ui.storyLead[lang]]),
        h('span', { class: 'teaser-go' }, [ui.storyGo[lang]])
      ])
    ]));

    // the five colours: each Chinese word gets its translation beside it; the sentence is split at its colon into a headline and a second line
    var statement = $('statement');
    clear(statement);
    statement.appendChild(h('ul', { class: lang === 'zh' ? 'five' : 'five tr5' }, D.fiveColours.map(function (c) {
      var kids = [h('i', { style: 'background:' + c.colour }), h('span', { lang: 'zh-Hans' }, [c.zh])];
      if (lang !== 'zh' && c[lang]) { kids.push(h('span', { class: 'tr' }, [c[lang]])); }
      return h('li', null, kids);
    })));
    var five = /^(.*?)\s*[:：]\s*(.+)$/.exec(ui.fiveColours[lang]);
    statement.appendChild(h('p', { class: 'big' }, [five ? five[1] : ui.fiveColours[lang]]));
    if (five) { statement.appendChild(h('p', { class: 'big-sub' }, [five[2].charAt(0).toUpperCase() + five[2].slice(1)])); }

    // the small line that says: here the menu begins
    var menuHead = $('menu-head');
    clear(menuHead);
    menuHead.appendChild(h('p', { class: 'eyebrow' }, [window.HELIN_NAV.labels.menu[lang]]));

    var tiles = $('tiles');
    clear(tiles);
    tiles.setAttribute('aria-label', ui.jump[lang]);
    var jump = $('jump-in');
    clear(jump);
    $('jump').setAttribute('aria-label', ui.jump[lang]);
    var menu = $('menu');
    clear(menu);
    D.sections.forEach(function (section, i) {
      tiles.appendChild(h('a', { class: i === 0 ? 'tile dark' : 'tile', href: '#' + section.id }, [
        h('small', { lang: HTML_LANG[other] }, [section.title[other]]),
        h('b', { class: lang === 'zh' ? 'cjk' : null }, [section.title[lang]])
      ]));
      jump.appendChild(h('a', { href: '#' + section.id, 'data-target': section.id }, [section.title[lang]]));
      menu.appendChild(sectionNode(section, lang));
    });
    // the same place has one name on the whole page: the word the top bar uses
    jump.appendChild(h('a', { href: '#visit', 'data-target': 'visit' }, [window.HELIN_NAV.labels.visit[lang]]));

    // the spicy mark needs no explanation: it says "spicy" in the visitor's language
    var legend = $('legend');
    clear(legend);
    legend.appendChild(h('span', null, [h('span', { class: 'tag vegan' }, ['VEGAN']), ui.legendVegan[lang]]));
    legend.appendChild(h('span', null, [h('span', { class: 'tag veg' }, ['VEG']), ui.legendVeg[lang]]));

    var visit = $('visit');
    clear(visit);
    // before the opening day the small line above the address says when the shop opens
    // (once open it carries the same word as the top bar and the row of section names)
    visit.appendChild(h('p', { class: 'eyebrow' }, [D.open ? window.HELIN_NAV.labels.visit[lang] : ui.soon[lang]]));
    visit.appendChild(h('h2', null, [D.shop.street, h('br'), D.shop.city]));
    // before the opening day the hours are the planned ones, and the line says so
    visit.appendChild(h('p', { class: 'visit-hours' }, [(D.open ? ui.daily : ui.dailySoon)[lang]]));
    visit.appendChild(h('p', { class: 'cta' }, [
      routeButton(lang),
      h('a', { class: 'pill ghost', href: D.shop.phoneLink }, [D.shop.phoneText])
    ]));
    visit.appendChild(h('p', { class: 'foot' }, [ui.foot[lang]]));
    // the photographs of the opening screen and the story block are AI-made: say so
    if (ui.picNote) { visit.appendChild(h('p', { class: 'pic-note' }, [ui.picNote[lang]])); }

    markCurrent();
  }

  // Show in the row of section names which section is on screen right now.
  var currentId = null;
  var barHeight = 0;
  function markCurrent() {
    var bar = $('jump');
    var strip = $('jump-in');
    // the row can be one or two lines tall: sections stop just below it when a name is pressed
    if (bar.offsetHeight !== barHeight) {
      barHeight = bar.offsetHeight;
      document.documentElement.style.setProperty('--jump-h', barHeight + 'px');
    }
    // Just above the row stand the same four names as large lines (the tiles), so the row stays out of sight
    // until it has reached its place under the top bar; from there on it travels along with the menu.
    var navH = document.querySelector('.nav').offsetHeight;
    var stuck = bar.getBoundingClientRect().top <= navH + 1;
    if (stuck !== bar.classList.contains('stuck')) { bar.classList.toggle('stuck', stuck); }
    // the row sticks under the top bar; a section counts once its top has passed just below that place
    var line = navH + barHeight + 24;
    var found = null;
    Array.prototype.forEach.call(document.querySelectorAll('.sec, .visit'), function (sec) {
      if (sec.getBoundingClientRect().top <= line) { found = sec.id; }
    });
    // at the very end of the page the last section may be too short to reach the line
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { found = 'visit'; }
    var changed = found !== currentId;
    currentId = found;
    Array.prototype.forEach.call(strip.querySelectorAll('a'), function (link) {
      var on = link.getAttribute('data-target') === found;
      if (on) { link.setAttribute('aria-current', 'true'); } else { link.removeAttribute('aria-current'); }
      if (on && changed) {
        // keep the active name in view inside the row, without moving the page
        var left = link.offsetLeft - (strip.clientWidth - link.offsetWidth) / 2;
        strip.scrollLeft = Math.max(0, left);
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
    // names are longer in some languages, so every row changes height: remember the first dish on screen
    // and put it back at the same place, so the visitor does not lose their spot
    var line = document.querySelector('.nav').offsetHeight + barHeight;
    var marks = document.querySelectorAll('.row, .visit');
    var keep = -1;
    var was = 0;
    for (var i = 0; i < marks.length; i++) {
      var box = marks[i].getBoundingClientRect();
      if (box.bottom > line) { keep = i; was = box.top; break; }
    }
    currentId = null;
    render(lang);
    fitHeroLine();
    if (keep >= 0 && window.scrollY > 0 && was < window.innerHeight) {
      var now = document.querySelectorAll('.row, .visit')[keep].getBoundingClientRect().top;
      window.scrollBy({ top: now - was, behavior: 'instant' });
      markCurrent();
    }
  }

  $('lang').addEventListener('click', function (event) {
    var btn = event.target.closest('button[data-lang]');
    if (btn) { setLang(btn.getAttribute('data-lang')); }
  });

  // The line under the name has two parts with a dot between them. When they do not fit side by side
  // (a narrow phone, a language with longer words), each part takes its own line and the dot goes,
  // instead of a break in the middle of a part.
  function fitHeroLine() {
    var sub = $('hero-sub');
    var parts = sub.querySelectorAll('b');
    sub.classList.remove('stack');
    if (parts.length > 1 && parts[1].offsetTop > parts[0].offsetTop + 4) { sub.classList.add('stack'); }
  }
  window.addEventListener('resize', fitHeroLine);
  window.addEventListener('load', fitHeroLine);

  // iPhones show the pressed look of a button only when the page listens for touches
  document.addEventListener('touchstart', function () {}, { passive: true });

  render(startLang());
  fitHeroLine();
})();
