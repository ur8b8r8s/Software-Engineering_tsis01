/* app.js — portfolio behavior: theme, i18n, navigation, reveal, contact form.
   No frameworks. All DOM writes use textContent except static attributes. */

import './translations.js';

(function () {
  'use strict';

  var STORAGE_KEY_LANG = 'portfolio:lang';
  var STORAGE_KEY_THEME = 'portfolio:theme';
  var THEME_LIGHT = 'light';
  var THEME_DARK = 'dark';

  /* Reputable professional recipient for the contact form mailto draft.
     Empty string means email contact is NOT yet configured; the form will
     explain this and never fabricate a recipient. Replace only with an
     address explicitly approved by the site owner. */
  var CONTACT_RECIPIENT = '';

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MSG_MIN = 20;
  var MSG_MAX = 2000;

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
      return null; // storage unavailable (private mode, blocked, etc.)
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false; // unavailable storage is non-fatal by design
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
    document.title = t('meta.title');

    var buttons = document.querySelectorAll('.lang-btn');
    for (var k = 0; k < buttons.length; k += 1) {
      buttons[k].setAttribute('aria-pressed', buttons[k].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
  }

  function setLanguage(lang, persist) {
    if (!isSupportedLang(lang)) return;
    applyLanguage(lang);
    if (persist) storageSet(STORAGE_KEY_LANG, lang);
    validateFormLive(); // re-render any visible validation messages in new language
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
      : THEME_LIGHT; // explicit default when no valid preference exists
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

  /* ---------- Contact form ---------- */

  function setFieldError(input, messageKey) {
    var errorEl = document.getElementById(input.getAttribute('aria-describedby').split(' ')[0]);
    if (!errorEl) return;
    if (messageKey) {
      errorEl.textContent = t(messageKey);
      errorEl.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      errorEl.textContent = '';
      errorEl.hidden = true;
      input.removeAttribute('aria-invalid');
    }
  }

  function validateForm(showAll) {
    var name = document.getElementById('cf-name');
    var email = document.getElementById('cf-email');
    var message = document.getElementById('cf-message');
    if (!name || !email || !message) return false;

    var valid = true;

    var nameOk = name.value.trim().length > 0;
    if (showAll || name.value.trim().length > 0) setFieldError(name, nameOk ? null : 'contact.errors.nameRequired');
    valid = valid && nameOk;

    var emailValue = email.value.trim();
    var emailOk = emailValue.length > 0;
    var emailFormatOk = emailOk && EMAIL_RE.test(emailValue);
    if (showAll || emailValue.length > 0) {
      setFieldError(email, emailOk ? (emailFormatOk ? null : 'contact.errors.emailInvalid') : 'contact.errors.emailRequired');
    }
    valid = valid && emailOk && emailFormatOk;

    var len = message.value.length;
    var messageOk = len >= MSG_MIN && len <= MSG_MAX;
    if (showAll || len > 0) {
      setFieldError(message, len === 0 ? 'contact.errors.messageRequired'
        : (messageOk ? null : 'contact.errors.messageLength'));
    }
    valid = valid && messageOk;

    return valid;
  }

  function validateFormLive() {
    // After a language switch, refresh any already-visible errors.
    var visible = document.querySelectorAll('.field-error:not([hidden])');
    if (visible.length === 0) return;
    validateForm(true);
  }

  function clearStatus(form) {
    var existing = form.querySelector('.form-status');
    if (existing) existing.remove();
  }

  function showStatus(form, key, ok) {
    clearStatus(form);
    var el = document.createElement('p');
    el.className = 'form-status ' + (ok ? 'form-status-ok' : 'form-status-err');
    el.setAttribute('role', 'status');
    el.textContent = t(key);
    form.appendChild(el);
  }

  function buildMailtoUrl(name, email, message) {
    var subject = 'Portfolio contact — ' + name;
    var body = message + '\n\n---\n' + name + '\n' + email;
    return 'mailto:' + CONTACT_RECIPIENT +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearStatus(form);

      if (!validateForm(true)) return;

      if (!CONTACT_RECIPIENT) {
        showStatus(form, 'formStatus.notAvailable', false);
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();

      // Prepare a draft only; nothing is stored or sent automatically.
      window.location.href = buildMailtoUrl(name, email, message);
      showStatus(form, 'formStatus.draftReady', true);
      form.reset();
    });
  }

  /* ---------- Initialization ---------- */

  function init() {
    initTheme();
    initLanguage();
    initMobileNav();
    initReveal();
    initContactForm();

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

    var privacyLink = document.getElementById('privacyLink');
    if (privacyLink) {
      privacyLink.addEventListener('click', function (event) {
        event.preventDefault();
        var anchor = document.getElementById('contact');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
