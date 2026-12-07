(function () {
  // 1. Initialize Lenis Smooth Scroll
  var lenis = new Lenis({
    duration: 1.2,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true
  });
  window.__lenisInst = lenis;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Sync GSAP ScrollTrigger with Lenis
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // 2. Preloader Enter Handler (Removes Black Screen)
  var preloader = document.querySelector('.preload_wrap');
  var enterBtn = document.querySelector('.preload_cta a');

  function dismissPreloader() {
    if (!preloader) return;
    preloader.style.transition = 'opacity 0.75s ease, transform 0.75s ease';
    preloader.style.opacity = '0';
    preloader.style.transform = 'translateY(-100%)';
    setTimeout(function () {
      preloader.style.display = 'none';
      document.documentElement.classList.add('is-entered');
    }, 750);
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', function (e) {
      e.preventDefault();
      dismissPreloader();
    });
  }

  // Fallback: If preloader sits for more than 4 seconds, auto-dismiss
  setTimeout(dismissPreloader, 4000);

  // 3. Smooth Navigation
  var targetY = function (id) {
    var el = id === 'top' ? null : document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.pageYOffset : 0;
  };

  document.querySelectorAll('.side_nav_link[data-target]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var id = a.dataset.target;
      if (id === 'top') {
        lenis.scrollTo(0);
      } else {
        var el = document.getElementById(id);
        if (el) lenis.scrollTo(el);
      }
    });
  });

  document.querySelectorAll('.bold-nav-full__logo').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      lenis.scrollTo(0);
    });
  });

  // Active section spy
  var spy = [].slice.call(document.querySelectorAll('.side_nav_link[data-target]')).map(function (a) {
    return { a: a, id: a.dataset.target };
  });

  window.addEventListener('scroll', function () {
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
  }, { passive: true });

  // 4. Contact Modal Open / Close
  var modal = document.querySelector('dialog.modal_dialog');
  document.querySelectorAll('[data-modal-trigger="contact"]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (modal) modal.showModal();
    });
  });
  if (modal) {
    modal.querySelectorAll('[data-modal-close]').forEach(function (closeBtn) {
      closeBtn.addEventListener('click', function () {
        modal.close();
      });
    });
  }

  // 5. Contact Form submission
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
      window.location.href = 'mailto:' + (form.dataset.to || 'bashanthonyazada@gmail.com') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  // 6. Footer interactive typing logo
  var logo = document.getElementById('bash-logo');
  var wrap = document.getElementById('typed-wrap');
  var cur = document.getElementById('cursor');
  var tpl = document.getElementById('svg-cap-a');
  if (logo && wrap && tpl) {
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
    function typeStep() {
      clearTimeout(t);
      if (on && idx < tokens.length) {
        tokens[idx].classList.add('visible');
        idx++;
        t = setTimeout(typeStep, 55);
      } else if (!on && idx > 0) {
        idx--;
        tokens[idx].classList.remove('visible');
        t = setTimeout(typeStep, 35);
      } else if (!on && idx === 0) {
        cur.classList.remove('active');
      }
    }
    logo.addEventListener('mouseenter', function () { on = true; cur.classList.add('active'); typeStep(); });
    logo.addEventListener('mouseleave', function () { on = false; typeStep(); });
    logo.addEventListener('click', function () { on = !on; if (on) cur.classList.add('active'); typeStep(); });
  }
})();
