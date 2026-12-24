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
    // a piece that is deliberately in one language (a Chinese name, an original passage) stays as it is
    // when a visitor's browser translates the page
    if (attrs && attrs.lang) { node.setAttribute('translate', 'no'); }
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

  // English, Dutch and French text holds Chinese words here and there (禾, 一清二白…, book titles).
  // Each run of Chinese is marked as Chinese: a screen reader then reads it in Chinese instead of skipping or spelling it,
  // and a phone set to another language draws it with a Chinese typeface instead of a Japanese one.
  var HAN = /[\u2E80-\u303F\u3400-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]+/g;
  function mixed(text, lang) {
    if (lang === 'zh' || !text) { return [text]; }
    var parts = [];
    var last = 0;
    text.replace(HAN, function (run, at) {
      if (at > last) { parts.push(text.slice(last, at)); }
      parts.push(h('span', { lang: 'zh-Hans' }, [run]));
      last = at + run.length;
      return run;
    });
    if (last < text.length) { parts.push(text.slice(last)); }
    return parts;
  }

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

  // One block of a chapter's text: a paragraph, a small note, an original passage with its source, a small table,
  // the steps of the craft, a row of small pictures, or (in a trial only) a box with what still waits for the owner's answer.
  function block(b, lang) {
    // a Chinese paragraph that holds long foreign words (street names, people's names) is set ragged, not justified
    if (b.p) { return h('p', { class: lang === 'zh' ? (/[A-Za-z]{6,}/.test(b.p.zh) ? 'rag' : null) : 'lat' }, mixed(b.p[lang], lang)); }
    if (b.note) { return h('p', { class: 'note' }, mixed(b.note[lang], lang)); }
    if (b.quote) {
      // the passage stands in its own language (most are classical Chinese); under it, what it says, then where it stands
      var q = b.quote;
      return h('figure', { class: 'quote' }, [
        h('blockquote', { lang: q.lang || 'zh-Hans', class: q.lang && q.lang !== 'zh-Hans' ? 'lat' : null }, [q.text]),
        q.gloss && q.gloss[lang] ? h('p', { class: lang === 'zh' ? 'quote-tr' : 'quote-tr tr-lat' }, mixed(q.gloss[lang], lang)) : null,
        h('figcaption', null, mixed(q.src[lang], lang))
      ]);
    }
    if (b.facts) {
      return h('ul', { class: b.facts.length === 4 ? 'facts f4' : 'facts' }, b.facts.map(function (f) {
        return h('li', null, [
          h('b', { lang: 'zh-Hans' }, [f.b]),
          f.i ? h('i', null, [f.i]) : null,
          h('span', null, [f.t[lang]])
        ]);
      }));
    }
    if (b.steps) {
      return h('ol', { class: lang === 'zh' ? 'steps' : 'steps lat' }, b.steps.map(function (st) {
        return h('li', null, [h('b', { lang: 'zh-Hans' }, [st.b]), h('span', null, [st.t[lang]])]);
      }));
    }
    if (b.strip) {
      return h('ul', { class: 'strip' }, b.strip.map(function (st) {
        return h('li', null, [
          h('picture', null, [
            h('source', { type: 'image/avif', srcset: st.src.replace(/\.jpg$/, '.avif') }),
            soft(h('img', { src: st.src, alt: '', loading: 'lazy', decoding: 'async', width: '400', height: '400', style: st.pos ? 'object-position:' + st.pos : null }))
          ]),
          h('span', null, [st.t[lang]])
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

  // A photograph: AVIF files first (about a fifth of the weight), the JPEG for browsers that cannot read them.
  // widths: the AVIF sizes that exist next to the JPEG, as name-800.avif, name-1200.avif; sizes: how wide the picture is shown.
  function photo(src, widths, sizes, attrs) {
    var base = src.replace(/\.jpg$/, '');
    var set = widths.map(function (w) { return base + '-' + w + '.avif ' + w + 'w'; }).join(', ');
    attrs.src = src;
    attrs.decoding = 'async';
    return h('picture', null, [h('source', { type: 'image/avif', srcset: set, sizes: sizes }), soft(h('img', attrs))]);
  }

  // A photograph comes in softly once it has arrived (or at once when it was already there, or could not be loaded).
  function soft(img) {
    function show() { img.classList.add('in'); }
    img.classList.add('ph');
    if (img.complete) { show(); } else { img.addEventListener('load', show); img.addEventListener('error', show); }
    return img;
  }

  // One chapter: the photograph, then the chapter's sign (one character), its number and name, the headline and the text.
  function chapter(c, lang) {
    var img = photo(c.pic, [800, 1200], '(min-width: 960px) 480px, 100vw', { alt: c.alt[lang], loading: 'lazy', width: '1200', height: '1600', style: c.pos ? 'object-position:' + c.pos : null });
    var kids = [img];
    if (c.labels) {
      // the picture carries its own words: the five colours beside the five dishes
      var five = window.HELIN.fiveColours;
      kids.push(h('ul', { class: 'ch-labels' }, c.labels.map(function (l, i) {
        return h('li', { style: 'top:' + l.y + '%' }, [
          h('b', { lang: 'zh-Hans' }, [five[i].zh]),
          h('span', null, [lang === 'zh' ? l.t.zh : five[i][lang] + ' · ' + l.t[lang]])
        ]);
      })));
    }
    var head = h('header', { class: 'ch-head' }, [
      h('b', { class: 'ch-sign', lang: 'zh-Hans', 'aria-hidden': 'true' }, [c.sign]),
      h('p', { class: lang === 'zh' ? 'ch-no' : 'ch-no lat' }, [c.no[lang]]),
      h('h2', { class: lat(lang) }, mixed(c.title[lang], lang))
    ]);
    return h('section', { class: 'ch', id: c.id }, [
      h('figure', { class: c.light ? 'ch-pic light' : 'ch-pic' }, kids),
      h('div', { class: 'ch-text' }, [head, h('div', { class: 'ch-body' }, c.body.map(function (b) { return block(b, lang); }))])
    ]);
  }

  // Pictures and text come up softly the first time they are reached. What is on screen at the start is left alone,
  // and without IntersectionObserver (or when the visitor asked for less motion) nothing is hidden at all.
  var watcher = null;
  function riseOnScroll() {
    if (watcher) { watcher.disconnect(); watcher = null; }
    if (!('IntersectionObserver' in window)) { return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    var view = window.innerHeight || document.documentElement.clientHeight;
    watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); watcher.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('.ch-pic, .ch-text, .src'), function (node) {
      if (node.getBoundingClientRect().top < view) { return; }
      node.classList.add('rise');
      watcher.observe(node);
    });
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
    var lead = $('st-lead');
    clear(lead);
    mixed(ui.lead[lang], lang).forEach(function (part) { lead.appendChild(typeof part === 'string' ? document.createTextNode(part) : part); });
    var nums = $('st-nums');
    clear(nums);
    ui.nums.forEach(function (n) { nums.appendChild(h('li', null, [h('b', null, [n.n]), h('span', null, [n.t[lang]])])); });

    // the seven chapters as seven signs, each a link to its chapter. Under a sign stands the chapter's number,
    // the same number that stands above the chapter. Other languages show the chapter's short name instead on wide screens
    // (in Chinese the sign already is the word: 面 · 面 would say the same thing twice).
    var index = $('st-index');
    clear(index);
    index.className = lang === 'zh' ? 'st-index' : 'st-index lat';
    index.setAttribute('aria-label', ui.indexLabel[lang]);
    S.chapters.forEach(function (c) {
      var parts = c.no[lang].split('·');
      var num = parts[0].trim();
      var name = parts[parts.length - 1].trim();
      index.appendChild(h('a', { href: '#' + c.id, 'aria-label': c.no[lang] }, [
        h('b', { lang: 'zh-Hans', 'aria-hidden': 'true' }, [c.sign]),
        h('span', { class: 'n', 'aria-hidden': 'true' }, [num]),
        lang === 'zh' ? null : h('span', { class: 't', 'aria-hidden': 'true' }, [name])
      ]));
    });

    var box = $('chapters');
    clear(box);
    S.chapters.forEach(function (c) { box.appendChild(chapter(c, lang)); });

    // where every fact comes from
    var src = $('sources');
    clear(src);
    if (S.sources && S.sources.length) {
      src.hidden = false;
      src.appendChild(h('h2', { class: lat(lang) }, [ui.sourcesTitle[lang]]));
      src.appendChild(h('ol', null, S.sources.map(function (item) {
        var kids = mixed(item.t[lang] || item.t.en, lang);
        if (item.url) { kids.push(' ', h('a', { href: item.url, target: '_blank', rel: 'noopener' }, [item.site || item.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]])); }
        return h('li', null, [h('span', null, kids)]);
      })));
      if (ui.sourcesNote) { src.appendChild(h('p', { class: 'src-note' }, [ui.sourcesNote[lang]])); }
    } else {
      src.hidden = true;
    }

    var end = $('st-end');
    clear(end);
    var q = window.HELIN_NAV.query(lang);
    // one switch for both pages: `open` in menu-data.js (the one in story-data.js is only used if that one is missing)
    var isOpen = typeof D.open === 'boolean' ? D.open : !!S.open;
    end.appendChild(h('p', { class: 'eyebrow' }, [(isOpen ? ui.openEyebrow : ui.soonEyebrow)[lang]]));
    end.appendChild(h('h2', { class: lat(lang) }, [(isOpen ? ui.openTitle : ui.soonTitle)[lang]]));
    // before the opening day the hours are the planned ones, and the line says so
    end.appendChild(h('p', { class: 'visit-hours' }, [D.shop.street + ', ' + D.shop.city, h('br'), (isOpen ? D.ui.daily : (D.ui.dailySoon || D.ui.daily))[lang]]));
    end.appendChild(h('p', { class: 'cta' }, [
      h('a', { class: 'pill', href: 'index.html' + q + '#noodles' }, [ui.toMenu[lang]]),
      h('a', { class: 'pill ghost', href: D.shop.mapLink, target: '_blank', rel: 'noopener' }, [D.ui.route[lang]])
    ]));
    end.appendChild(h('p', { class: 'foot' }, [h('a', { href: D.shop.phoneLink }, [D.shop.phoneText])]));
    if (ui.picNote) { end.appendChild(h('p', { class: 'pic-note' }, [ui.picNote[lang]])); }

    riseOnScroll();
    readLine();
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

  // The thin line under the top bar: how far the story has been read (from the first chapter to the end of the last)
  var bar = $('read-bar');
  var reading = false;
  function readLine() {
    reading = false;
    var box = $('chapters');
    if (!bar || !box) { return; }
    var r = box.getBoundingClientRect();
    var view = window.innerHeight || document.documentElement.clientHeight;
    var done = (view * 0.5 - r.top) / Math.max(1, r.height);
    bar.style.setProperty('--read', String(Math.max(0, Math.min(1, done))));
  }
  window.addEventListener('scroll', function () {
    if (reading) { return; }
    reading = true;
    window.requestAnimationFrame(readLine);
  }, { passive: true });
  window.addEventListener('resize', readLine);

  document.addEventListener('touchstart', function () {}, { passive: true });

  render(startLang());
})();
