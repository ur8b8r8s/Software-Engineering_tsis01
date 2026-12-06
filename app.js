/* app.js — portfolio behavior shared by every page:
   theme, i18n, mobile navigation, reveal, expanders, lightbox, footer contact,
   privacy modal. No frameworks. DOM writes use textContent. */

import './translations.js';

(function () {
  'use strict';

  var STORAGE_KEY_LANG = 'portfolio:lang';
  var STORAGE_KEY_THEME = 'portfolio:theme';
  var THEME_LIGHT = 'light';
  var THEME_DARK = 'dark';

  /* Professional recipient for the footer email link.
     Empty string means email contact is NOT yet configured; pages then show
     a non-interactive notice instead of a fake link. Replace only with an
     address explicitly approved by the site owner. */
  var CONTACT_RECIPIENT = '';

  var state = {
    lang: window.DEFAULT_LANG || 'kk',
    theme: THEME_LIGHT
  };

  /* ---------- Safe localStorage helpers ---------- */

  function storageGet(key) {
    try {
      var value = window.localStorage.getItem(key);
      return typeof value === 'string' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  /* ---------- Language ---------- */

  function isSupportedLang(value) {
    return window.SUPPORTED_LANGS.indexOf(value) !== -1;
  }

  function t(path) {
    var node = window.TRANSLATIONS[state.lang];
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i += 1) {
      if (node == null || typeof node !== 'object') return '';
      node = node[parts[i]];
    }
    return typeof node === 'string' ? node : '';
  }

  function applyLanguage(lang) {
    state.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i += 1) {
      var text = t(nodes[i].getAttribute('data-i18n'));
      if (text) nodes[i].textContent = text;
    }

    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (var j = 0; j < attrNodes.length; j += 1) {
      var spec = attrNodes[j].getAttribute('data-i18n-attr').split(':');
      var value = t(spec[1]);
      if (value) attrNodes[j].setAttribute(spec[0], value);
    }

    document.documentElement.lang = lang;
    var titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) document.title = t(titleEl.getAttribute('data-i18n'));

    var buttons = document.querySelectorAll('.lang-btn');
    for (var k = 0; k < buttons.length; k += 1) {
      buttons[k].setAttribute('aria-pressed', buttons[k].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
  }

  function setLanguage(lang, persist) {
    if (!isSupportedLang(lang)) return;
    applyLanguage(lang);
    if (persist) storageSet(STORAGE_KEY_LANG, lang);
  }

  function initLanguage() {
    var stored = storageGet(STORAGE_KEY_LANG);
    var initial = isSupportedLang(stored) ? stored : (window.DEFAULT_LANG || 'kk');
    applyLanguage(initial);
  }

  /* ---------- Theme ---------- */

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    var toggle = document.getElementById('themeToggle');
    if (toggle) {
      var isDark = theme === THEME_DARK;
      toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      toggle.setAttribute('aria-label', t('a11y.themeToggle'));
    }
  }

  function setTheme(theme, persist) {
    if (theme !== THEME_LIGHT && theme !== THEME_DARK) return;
    applyTheme(theme);
    if (persist) storageSet(STORAGE_KEY_THEME, theme);
  }

  function initTheme() {
    var stored = storageGet(STORAGE_KEY_THEME);
    var initial = stored === THEME_DARK || stored === THEME_LIGHT
      ? stored
      : THEME_LIGHT;
    applyTheme(initial);
  }

  /* ---------- Mobile navigation ---------- */

  function closeNav() {
    var nav = document.getElementById('mainNav');
    var toggle = document.getElementById('navToggle');
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function initMobileNav() {
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('mainNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ---------- Reveal animations ---------- */

  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.add('no-observer');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Expand/collapse (education timeline + project details) ---------- */

  function initExpanders() {
    var triggers = document.querySelectorAll('.expander-trigger, .details-btn');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (!panel) return;
        var open = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.hidden = open;
        if (trigger.classList.contains('details-btn')) {
          var labelKey = open ? 'projects.detailsBtn' : 'projects.detailsClose';
          trigger.textContent = t(labelKey);
        }
      });
    });
  }

  /* ---------- Creative gallery lightbox ---------- */

  var LIGHTBOX_ART = [
    '<circle cx="55" cy="55" r="30" class="cc-a" /><path d="M90 75 Q115 35 145 60" class="cc-b" />',
    '<rect x="34" y="28" width="72" height="54" class="cc-a" /><path d="M106 44 46 44 M106 58 46 58 M106 72 70 72" class="cc-b" />',
    '<circle cx="80" cy="55" r="26" class="cc-b" /><circle cx="80" cy="55" r="11" class="cc-a" /><path d="M80 14 v14 M80 82 v14 M39 55 h14 M107 55 h14" class="cc-b" />'
  ];

  var lightbox = {
    root: null,
    art: null,
    caption: null,
    triggerReturnFocus: null,
    index: 0
  };

  function lightboxShow(index) {
    if (!lightbox.art) return;
    lightbox.index = (index + LIGHTBOX_ART.length) % LIGHTBOX_ART.length;
    lightbox.art.innerHTML = LIGHTBOX_ART[lightbox.index]; // static internal markup only
    var caption = t('creative.lightboxCaption');
    if (lightbox.caption) lightbox.caption.textContent = caption;
  }

  function lightboxOpen(index) {
    if (!lightbox.root) return;
    lightboxShow(index);
    lightbox.root.hidden = false;
    var closeBtn = lightbox.root.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function lightboxClose() {
    if (!lightbox.root || lightbox.root.hidden) return;
    lightbox.root.hidden = true;
    if (lightbox.triggerReturnFocus) {
      lightbox.triggerReturnFocus.focus();
      lightbox.triggerReturnFocus = null;
    }
  }

  function initLightbox() {
    lightbox.root = document.getElementById('lightbox');
    if (!lightbox.root) return;
    lightbox.art = lightbox.root.querySelector('.lightbox-art');
    lightbox.caption = document.getElementById('lightboxCaption');

    var triggers = document.querySelectorAll('.gallery-trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        lightbox.triggerReturnFocus = trigger;
        lightboxOpen(parseInt(trigger.getAttribute('data-gallery-index'), 10) || 0);
      });
    });

    var closers = lightbox.root.querySelectorAll('[data-lightbox-close]');
    closers.forEach(function (el) {
      el.addEventListener('click', lightboxClose);
    });

    var prev = document.getElementById('lightboxPrev');
    var next = document.getElementById('lightboxNext');
    if (prev) prev.addEventListener('click', function () { lightboxShow(lightbox.index - 1); });
    if (next) next.addEventListener('click', function () { lightboxShow(lightbox.index + 1); });

    document.addEventListener('keydown', function (event) {
      if (lightbox.root.hidden) return;
      if (event.key === 'Escape') lightboxClose();
      if (event.key === 'ArrowLeft') lightboxShow(lightbox.index - 1);
      if (event.key === 'ArrowRight') lightboxShow(lightbox.index + 1);
      if (event.key === 'Tab') {
        // keep focus inside the dialog
        var focusables = lightbox.root.querySelectorAll('button');
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { last.focus(); event.preventDefault(); }
        else if (!event.shiftKey && document.activeElement === last) { first.focus(); event.preventDefault(); }
      }
    });
  }

  /* ---------- Footer contact (mailto when configured) ---------- */

  function initFooterContact() {
    var link = document.getElementById('contactEmailLink');
    var notice = document.getElementById('contactNotice');
    if (!link || !notice) return;

    if (CONTACT_RECIPIENT) {
      link.href = 'mailto:' + CONTACT_RECIPIENT;
      link.hidden = false;
      notice.hidden = true;
    } else {
      link.hidden = true;
      notice.hidden = false;
    }
  }

  /* ---------- Privacy modal ---------- */

  var privacyReturnFocus = null;

  function privacyOpen() {
    var modal = document.getElementById('privacy');
    if (!modal) return;
    privacyReturnFocus = document.activeElement;
    modal.hidden = false;
    var closeBtn = modal.querySelector('.privacy-close');
    if (closeBtn) closeBtn.focus();
  }

  function privacyClose() {
    var modal = document.getElementById('privacy');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (privacyReturnFocus) {
      privacyReturnFocus.focus();
      privacyReturnFocus = null;
    }
  }

  function initPrivacy() {
    var modal = document.getElementById('privacy');
    if (!modal) return;

    var link = document.querySelector('.footer-actions a[href*="#privacy"]');
    if (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        privacyOpen();
      });
    }

    var closers = modal.querySelectorAll('[data-privacy-close]');
    closers.forEach(function (el) {
      el.addEventListener('click', privacyClose);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') privacyClose();
    });
  }

  /* ---------- Copy email (Home contact card) ---------- */

  var copyTimer = null;

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
      document.body.removeChild(area);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function initCopyEmail() {
    var btn = document.getElementById('copyEmailBtn');
    var label = document.getElementById('copyEmailLabel');
    var status = document.getElementById('copyEmailStatus');
    if (!btn || !label || !status) return;

    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-email') || '').then(function () {
        label.textContent = t('home.copied');
        status.textContent = t('home.copied');
        btn.classList.add('is-copied');
      }, function () {
        status.textContent = t('home.copyFail');
      });
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(function () {
        label.textContent = t('home.copyBtn');
        status.textContent = '';
        btn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* ---------- Initialization ---------- */

  function init() {
    initTheme();
    initLanguage();
    initMobileNav();
    initReveal();
    initExpanders();
    initLightbox();
    initFooterContact();
    initPrivacy();
    initCopyEmail();

    var themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var next = state.theme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
        setTheme(next, true);
      });
    }

    var langButtons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < langButtons.length; i += 1) {
      langButtons[i].addEventListener('click', function (event) {
        setLanguage(event.currentTarget.getAttribute('data-lang'), true);
      });
    }

    var backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', function (event) {
        event.preventDefault();
        var main = document.getElementById('main');
        if (main) main.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
