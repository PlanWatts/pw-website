(function () {
  var words = ['Autogestión', 'Estrategia', 'Planificación', 'Trading', 'Control', 'Anticipación', 'Claridad'];
  var wordEl = document.getElementById('pwWord');
  var dotEls = Array.prototype.slice.call(document.querySelectorAll('.pw-worddot'));
  var donutLayers = Array.prototype.slice.call(document.querySelectorAll('.pw-donut-layer'));
  var i = 0;
  var timer = null;

  function render() {
    var wi = i % words.length;
    var di = i % 3;

    if (wordEl) {
      wordEl.textContent = words[wi];
      // restart the fade-in animation each time the word changes
      wordEl.classList.remove('pw-word');
      // eslint-disable-next-line no-unused-expressions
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
      start(); // reset the interval so it doesn't jump right after a manual pick
    });
  });

  render();
  start();

  // simple mobile nav toggle (menu button only exists on narrow layouts via CSS,
  // but the markup/behavior is safe to include unconditionally)
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.querySelector('.nl');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('pw-nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // mail-capture / CTA forms in this prototype have no backend: prevent a real
  // submit (which would reload the page) and just give a quick visual confirmation
  Array.prototype.slice.call(document.querySelectorAll('form')).forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  });
})();
