(function () {
  var targetY = function (id) {
    var el = id === 'top' ? null : document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.pageYOffset : 0;
  };
  var anim = null;
  var cancel = function () {
    if (anim) {
      cancelAnimationFrame(anim);
      anim = null;
    }
  };
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, cancel, { passive: true });
  });

  var goTo = function (id, n) {
    n = n || 0;
    var L = window.__lenisInst;
    if (L && typeof L.scrollTo === 'function') {
      try { L.resize && L.resize(); } catch (e) {}
      L.scrollTo(targetY(id), {
        duration: n ? 0.6 : 1.4,
        lock: false,
        force: true,
        onComplete: function () {
          if (n < 4 && Math.abs(targetY(id) - window.pageYOffset) > 12) goTo(id, n + 1);
        }
      });
      return;
    }
    cancel();
    var start = window.pageYOffset;
    var t0 = performance.now();
    var dur = Math.min(1800, Math.max(600, Math.abs(targetY(id) - start) * 0.25));
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      window.scrollTo({ top: start + (targetY(id) - start) * e, behavior: 'instant' });
      if (p < 1) {
        anim = requestAnimationFrame(step);
        return;
      }
      anim = null;
      if (n < 3) {
        setTimeout(function () {
          if (!anim && Math.abs(targetY(id) - window.pageYOffset) > 12) goTo(id, n + 1);
        }, 350);
      }
    })(t0);
  };

  document.querySelectorAll('.side_nav_link[data-target]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      goTo(a.dataset.target);
    });
  });
  document.querySelectorAll('.bold-nav-full__logo').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      goTo('top');
    });
  });

  var spy = [].slice.call(document.querySelectorAll('.side_nav_link[data-target]')).map(function (a) {
    return { a: a, id: a.dataset.target };
  });
  var ticking = false;
  function update() {
    ticking = false;
    var mid = window.innerHeight * 0.3;
    var cur = spy[0];
    spy.forEach(function (s) {
      if (s.id === 'top') return;
      var el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= mid) cur = s;
    });
    spy.forEach(function (s) {
      s.a.classList.toggle('is-active', s === cur);
    });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();

  /* Footer logo: types out the full name on hover / tap */
  (function () {
    var logo = document.getElementById('bash-logo');
    var wrap = document.getElementById('typed-wrap');
    var cur = document.getElementById('cursor');
    var tpl = document.getElementById('svg-cap-a');
    if (!logo || !wrap || !tpl) return;
    var text = 'ash Anthony Azada';
    var tokens = [];
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var sp = document.createElement('span');
      sp.className = 'token';
      if (ch === 'A') {
        sp.appendChild(tpl.content.cloneNode(true));
      } else if (ch === ' ') {
        sp.className += ' lower space';
        sp.innerHTML = '&nbsp;';
      } else {
        sp.className += ' lower';
        sp.textContent = ch;
      }
      wrap.appendChild(sp);
      tokens.push(sp);
    }
    var idx = 0, on = false, t = null;
    function step() {
      clearTimeout(t);
      if (on && idx < tokens.length) {
        tokens[idx].classList.add('visible');
        idx++;
        t = setTimeout(step, 55);
      } else if (!on && idx > 0) {
        idx--;
        tokens[idx].classList.remove('visible');
        t = setTimeout(step, 35);
      } else if (!on && idx === 0) {
        cur.classList.remove('active');
      }
    }
    logo.addEventListener('mouseenter', function () {
      on = true;
      cur.classList.add('active');
      step();
    });
    logo.addEventListener('mouseleave', function () {
      on = false;
      step();
    });
    logo.addEventListener('click', function () {
      on = !on;
      if (on) cur.classList.add('active');
      step();
    });
  })();

  var form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var st = form.querySelector('.contact_status');
      var n = form.elements.name.value.trim();
      var m = form.elements.email.value.trim();
      var b = form.elements.message.value.trim();
      if (!n || !m || !b || m.indexOf('@') < 1) {
        st.textContent = 'Please fill in your name, a valid email and a message.';
        return;
      }
      var subject = 'Portfolio message from ' + n;
      var body = b + '\n\n' + n + '\n' + m;
      st.textContent = 'Opening your email app...';
      window.location.href =
        'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
