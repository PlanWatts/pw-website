(function () {
  var i18n = window.PW_I18N || { es: {}, en: {} };
  var lang = localStorage.getItem('pw-lang') || 'es';
  if (lang !== 'es' && lang !== 'en') lang = 'es';

  var words = (i18n[lang] && i18n[lang].words) || i18n.es.words || [];
  var wordEl = document.getElementById('pwWord');
  var dotEls = Array.prototype.slice.call(document.querySelectorAll('.pw-worddot'));
  var donutLayers = Array.prototype.slice.call(document.querySelectorAll('.pw-donut-layer'));
  var i = 0;
  var timer = null;

  function t(key) {
    var pack = i18n[lang] || i18n.es;
    if (pack[key] != null) return pack[key];
    if (i18n.es[key] != null) return i18n.es[key];
    return null;
  }

  function applyI18n() {
    document.documentElement.lang = lang;

    Array.prototype.slice.call(document.querySelectorAll('[data-i18n]')).forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val == null) return;
      if (el.tagName === 'TITLE') {
        document.title = val;
      } else {
        el.textContent = val;
      }
    });

    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-html]')).forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-html'));
      if (val != null) el.innerHTML = val;
    });

    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-placeholder]')).forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val != null) el.setAttribute('placeholder', val);
    });

    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-aria]')).forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val != null) el.setAttribute('aria-label', val);
    });

    Array.prototype.slice.call(document.querySelectorAll('.pw-lang-btn')).forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    words = (i18n[lang] && i18n[lang].words) || i18n.es.words || [];
    dotEls.forEach(function (dot, k) {
      if (words[k]) dot.setAttribute('aria-label', words[k]);
    });
    render();
  }

  function setLang(next) {
    if (next !== 'es' && next !== 'en') return;
    lang = next;
    localStorage.setItem('pw-lang', lang);
    applyI18n();
  }

  function render() {
    if (!words.length) return;
    var wi = i % words.length;
    var di = i % 3;

    if (wordEl) {
      wordEl.textContent = words[wi];
      wordEl.classList.remove('pw-word');
      void wordEl.offsetWidth;
      wordEl.classList.add('pw-word');
    }

    dotEls.forEach(function (dot, k) {
      var on = k === wi;
      dot.setAttribute('aria-selected', on ? 'true' : 'false');
      dot.style.width = on ? '28px' : '8px';
      dot.style.background = on ? '#10140F' : 'rgba(16,20,15,0.18)';
    });

    donutLayers.forEach(function (layer) {
      var idx = parseInt(layer.getAttribute('data-donut-layer'), 10);
      layer.style.opacity = idx === di ? '1' : '0';
    });
  }

  function start() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      i += 1;
      render();
    }, 2400);
  }

  dotEls.forEach(function (dot, k) {
    dot.addEventListener('click', function () {
      i = k;
      render();
      start();
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('.pw-lang-btn')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang'));
    });
  });

  applyI18n();
  start();

  function scaleFlow() {
    var wrap = document.querySelector('.pw-flow-scale');
    var flow = wrap && wrap.querySelector('.flow');
    if (!wrap || !flow) return;
    flow.style.transform = 'none';
    wrap.style.height = '';
    var designW = 980;
    var fullH = flow.offsetHeight || 392;
    var available = wrap.clientWidth;
    if (!available) return;
    var scale = Math.min(1, available / designW);
    flow.style.transformOrigin = 'top left';
    flow.style.transform = 'scale(' + scale + ')';
    wrap.style.height = Math.ceil(fullH * scale) + 'px';
  }

  function scaleMocks() {
    var frames = Array.prototype.slice.call(document.querySelectorAll('.pw-mock-frame'));
    var maxScale = window.innerWidth <= 900 ? 0.82 : 0.78;

    frames.forEach(function (frame) {
      var inner = frame.querySelector('.pw-mock-inner');
      if (!inner) return;
      var w = frame.clientWidth;
      if (!w) return;
      inner.style.transform = 'none';
      frame.style.height = 'auto';
      frame.style.minHeight = '';
      var contentH = inner.scrollHeight || 480;
      var scale = Math.min(maxScale, w / 400);
      var visualW = 400 * scale;
      inner.style.transformOrigin = 'top left';
      inner.style.transform = 'scale(' + scale + ')';
      inner.style.marginLeft = Math.max(0, (w - visualW) / 2) + 'px';
      frame.style.height = Math.ceil(contentH * scale) + 'px';
    });
  }

  function scaleResponsive() {
    scaleFlow();
    scaleMocks();
  }

  scaleResponsive();
  window.addEventListener('resize', scaleResponsive);
  window.addEventListener('load', scaleResponsive);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scaleResponsive);
  }
  setTimeout(scaleResponsive, 50);

  // "Crea tu cuenta" mock: a cursor completes the three steps in a loop
  (function () {
    var box = document.querySelector('.pw-setup');
    var cursor = box && box.querySelector('.pw-cursor');
    if (!cursor) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var steps = Array.prototype.slice.call(box.querySelectorAll('.pw-step'));
    var pending = [];

    function at(ms, fn) {
      pending.push(setTimeout(fn, ms));
    }

    function moveTo(x, y) {
      cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }

    function stop() {
      pending.forEach(clearTimeout);
      pending = [];
      cursor.classList.remove('is-click');
    }

    function play() {
      stop();
      steps.forEach(function (step) {
        step.classList.remove('is-done');
      });
      moveTo(250, box.offsetHeight - 34);
      at(500, function () {
        cursor.style.opacity = '1';
      });
      steps.forEach(function (step, k) {
        var start = 900 + k * 1700;
        at(start, function () {
          var icon = step.querySelector('.pw-step-ic');
          moveTo(icon.offsetLeft + 7, icon.offsetTop + 9);
        });
        at(start + 900, function () {
          cursor.classList.add('is-click');
          step.classList.add('is-done');
        });
        at(start + 1350, function () {
          cursor.classList.remove('is-click');
        });
      });
      var end = 900 + steps.length * 1700;
      at(end, function () {
        cursor.style.opacity = '0';
      });
      at(end + 1600, play);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (entries[entries.length - 1].isIntersecting) play();
        else stop();
      }, { threshold: 0.3 }).observe(box);
    } else {
      play();
    }
  })();

  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.querySelector('.nl');
  function closeNav() {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove('pw-nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('pw-nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.slice.call(navMenu.querySelectorAll('a')).forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  var LEAD_ENDPOINT = 'https://formsubmit.co/ajax/marketing@planwatts.ai';
  var intentCopy = {
    strategy: {
      es: 'ha pedido más información / la estrategia de Planwatts',
      en: 'requested more information / the Planwatts strategy'
    },
    pdf: {
      es: 'ha pedido el PDF con la estrategia de Planwatts',
      en: 'requested the Planwatts strategy PDF'
    },
    demo: {
      es: 'ha pedido una demo / más información de Planwatts',
      en: 'requested a demo / more information about Planwatts'
    }
  };

  function setFormStatus(form, key, kind) {
    var status = form.querySelector('.pw-form-status');
    if (!status) return;
    var msg = t(key) || '';
    status.hidden = !msg;
    status.textContent = msg;
    status.className = 'pw-form-status' + (kind ? ' is-' + kind : '');
  }

  Array.prototype.slice.call(document.querySelectorAll('.pw-nlform')).forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var emailInput = form.querySelector('input[type="email"]');
      var honeyInput = form.querySelector('input[name="_honey"]');
      var button = form.querySelector('button[type="submit"]');
      var email = emailInput && emailInput.value.trim();
      if (honeyInput && honeyInput.value) return;
      if (!email || !emailInput.checkValidity()) {
        if (emailInput) emailInput.reportValidity();
        return;
      }

      var intent = form.getAttribute('data-intent') || 'demo';
      var copy = intentCopy[intent] || intentCopy.demo;
      var actionLabel = copy[lang] || copy.es;
      var titleEl = form.parentNode.querySelector('[data-i18n$=".title"]');
      var formTitle = titleEl ? titleEl.textContent.trim() : '';
      var ctaLabel = button ? button.textContent.replace(/\s+/g, ' ').trim() : intent;

      if (button) button.disabled = true;
      setFormStatus(form, 'form.sending', 'pending');

      // FormSubmit sometimes takes ~30s to answer although the email is delivered
      var abort = window.AbortController ? new AbortController() : null;
      var abortTimer = setTimeout(function () {
        if (abort) abort.abort();
      }, 90000);

      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        signal: abort ? abort.signal : undefined,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          email: email,
          _replyto: email,
          _subject: 'Nueva solicitud web Planwatts · ' + email,
          mensaje:
            email +
            ' ' +
            actionLabel +
            '.\n\nFormulario: ' +
            formTitle +
            '\nCTA: ' +
            ctaLabel +
            '\nIdioma: ' +
            lang +
            '\nOrigen: ' +
            window.location.href
        })
      })
        .then(function (res) {
          if (!res.ok) throw new Error('send_failed');
          return res.json();
        })
        .then(function (data) {
          // FormSubmit can answer 200 with success "false" (e.g. address not activated yet)
          if (!data || String(data.success) !== 'true') throw new Error('send_rejected');
          setFormStatus(form, 'form.success', 'ok');
          form.reset();
        })
        .catch(function () {
          setFormStatus(form, 'form.error', 'err');
        })
        .finally(function () {
          clearTimeout(abortTimer);
          if (button) button.disabled = false;
        });
    });
  });
})();
