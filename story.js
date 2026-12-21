/* 禾临阁 HELIN NOODLES — draws the story page from story-data.js in the chosen language.
   The shop's address, hours and buttons come from menu-data.js, so they are written in one place only. */
(function () {
  'use strict';

  var D = window.HELIN;
  var S = window.HELIN_STORY;
  var LANGS = ['zh', 'en', 'nl', 'fr'];
  var HTML_LANG = { zh: 'zh-Hans', en: 'en', nl: 'nl', fr: 'fr' };
  var STORE_KEY = 'helin-lang';

  function $(id) { return document.getElementById(id); }

  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    var key;
    if (attrs) {
      for (key in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, key) && attrs[key] != null) { node.setAttribute(key, attrs[key]); }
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
    var asked = /[?&]lang=([a-z]{2})/i.exec(window.location.search || '');
    if (asked && LANGS.indexOf(asked[1].toLowerCase()) >= 0) { return asked[1].toLowerCase(); }
    try {
      var saved = window.localStorage.getItem(STORE_KEY);
      if (LANGS.indexOf(saved) >= 0) { return saved; }
    } catch (e) { /* storage not available */ }
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) >= 0) { return code; }
    }
    return 'en';
  }

  function lat(lang) { return lang === 'zh' ? null : 'lat'; }

  // One block of a chapter's text: a paragraph, a small note, a row of facts, a row of small pictures,
  // or (in a trial only) a box with what still waits for the owner's answer.
  function block(b, lang) {
    if (b.p) { return h('p', null, [b.p[lang]]); }
    if (b.note) { return h('p', { class: 'note' }, [b.note[lang]]); }
    if (b.facts) {
      return h('ul', { class: b.facts.length === 4 ? 'facts f4' : 'facts' }, b.facts.map(function (f) {
        return h('li', null, [
          f.colour ? h('span', { class: 'dot', style: 'background:' + f.colour }) : null,
          h('b', { lang: 'zh-Hans' }, [f.b]),
          f.i ? h('i', null, [f.i]) : null,
          h('span', null, [f.t[lang]])
        ]);
      }));
    }
    if (b.strip) {
      return h('ul', { class: 'strip' }, b.strip.map(function (s) {
        return h('li', null, [
          h('img', { src: s.src, alt: '', loading: 'lazy', decoding: 'async', width: '600', height: '600', style: s.pos ? 'object-position:' + s.pos : null }),
          h('span', null, [s.t[lang]])
        ]);
      }));
    }
    if (b.todo) {
      if (!S.trial) { return null; }
      // the questions are for the owner, so they are always in Chinese
      return h('div', { class: 'todo', lang: 'zh-Hans' }, [h('b', null, ['待你确认']), b.todo]);
    }
    return null;
  }

  function chapter(c, lang) {
    var no = h('p', { class: 'ch-no' }, [h('b', { lang: 'zh-Hans', 'aria-hidden': 'true' }, [c.sign]), h('span', null, [c.no[lang]])]);
    var title = h('h2', { class: lat(lang) }, [c.title[lang]]);
    var img = h('img', { src: c.pic, alt: c.alt[lang], loading: 'lazy', decoding: 'async', width: '1200', height: '1600', style: c.pos ? 'object-position:' + c.pos : null });
    var blocks = c.body.map(function (b) { return block(b, lang); });
    if (c.plain) {
      // the picture carries its own words (the five colours beside the five dishes), so the headline stands below it
      var five = window.HELIN.fiveColours;
      var labels = h('ul', { class: 'ch-labels' }, c.labels.map(function (l, i) {
        return h('li', { style: 'top:' + l.y + '%' }, [
          h('b', { lang: 'zh-Hans' }, [five[i].zh]),
          h('span', null, [lang === 'zh' ? l.t.zh : five[i][lang] + ' · ' + l.t[lang]])
        ]);
      }));
      return h('section', { class: 'ch', id: c.id }, [
        h('figure', { class: 'ch-pic' }, [img, labels]),
        h('div', { class: 'ch-body' }, [h('div', { class: 'ch-plainhead' }, [no, title])].concat(blocks))
      ]);
    }
    return h('section', { class: 'ch', id: c.id }, [
      h('figure', { class: c.light ? 'ch-pic light' : 'ch-pic' }, [img, h('div', { class: 'ch-head' }, [no, title])]),
      h('div', { class: 'ch-body' }, blocks)
    ]);
  }

  function render(lang) {
    var ui = S.ui;
    document.documentElement.lang = HTML_LANG[lang];
    document.title = (lang === 'zh' ? '禾临阁 HELIN NOODLES · ' : 'HELIN NOODLES 禾临阁 · ') + ui.eyebrow[lang];

    var draft = $('draft');
    if (S.trial) { draft.hidden = false; draft.textContent = ui.trialNote; } else if (D.draft) { draft.hidden = false; draft.textContent = D.ui.draft[lang]; } else { draft.hidden = true; }

    Array.prototype.forEach.call($('lang').querySelectorAll('button'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    window.HELIN_NAV.render(lang, 'story');

    $('st-eyebrow').textContent = ui.eyebrow[lang];
    var title = $('st-title');
    title.textContent = ui.title[lang];
    title.className = lat(lang) || '';
    $('st-lead').textContent = ui.lead[lang];
    var nums = $('st-nums');
    clear(nums);
    ui.nums.forEach(function (n) { nums.appendChild(h('li', null, [h('b', null, [n.n]), h('span', null, [n.t[lang]])])); });

    var box = $('chapters');
    clear(box);
    S.chapters.forEach(function (c) { box.appendChild(chapter(c, lang)); });

    var end = $('st-end');
    clear(end);
    var q = window.HELIN_NAV.query(lang);
    end.appendChild(h('p', { class: 'eyebrow' }, [(S.open ? ui.openEyebrow : ui.soonEyebrow)[lang]]));
    end.appendChild(h('h2', { class: lat(lang) }, [(S.open ? ui.openTitle : ui.soonTitle)[lang]]));
    end.appendChild(h('p', { class: 'visit-hours' }, [D.shop.street + ', ' + D.shop.city, h('br'), D.ui.daily[lang]]));
    end.appendChild(h('p', { class: 'cta' }, [
      h('a', { class: 'pill', href: 'index.html' + q + '#noodles' }, [ui.toMenu[lang]]),
      h('a', { class: 'pill ghost', href: D.shop.mapLink, target: '_blank', rel: 'noopener' }, [D.ui.route[lang]])
    ]));
    end.appendChild(h('p', { class: 'foot' }, [h('a', { href: D.shop.phoneLink }, [D.shop.phoneText])]));
    if (ui.picNote) { end.appendChild(h('p', { class: 'pic-note' }, [ui.picNote[lang]])); }
  }

  function setLang(lang) {
    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) { /* storage not available */ }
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

  document.addEventListener('touchstart', function () {}, { passive: true });

  render(startLang());
})();
