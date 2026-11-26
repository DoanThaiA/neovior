/* =========================================================
   NEOVIOR — main.js
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     0. BOOT SPLASH — chữ NEOVIOR mờ → sáng dần → toả sáng
     ------------------------------------------------------- */
  (function boot() {
    var splash = document.getElementById('boot');
    if (!splash) return;

    var html = document.documentElement;
    html.classList.add('is-booting');

    var DURATION = reduceMotion ? 300 : 3350;

    function end() {
      if (splash.classList.contains('is-done')) return;
      splash.classList.add('is-done');
      html.classList.remove('is-booting');
      window.setTimeout(function () {
        splash.remove();
        document.body.classList.add('boot-finished');
      }, 900);
    }

    window.setTimeout(end, DURATION);
    splash.addEventListener('click', end);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') end();
    });
  })();

  /* -------------------------------------------------------
     1. HEADER: sticky state + thanh tiến trình cuộn
     ------------------------------------------------------- */
  var header = document.getElementById('siteHeader');
  var progress = document.getElementById('headerProgress');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-stuck', y > 24);

    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------
     2. MENU MOBILE
     ------------------------------------------------------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* -------------------------------------------------------
     3. REVEAL khi cuộn tới
     ------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* -------------------------------------------------------
     4. Đánh dấu mục menu đang xem
     ------------------------------------------------------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll('section[id]')
  );
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  if (sections.length && links.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (link) {
          link.classList.toggle(
            'is-active',
            link.getAttribute('href') === '#' + id
          );
        });
      });
    }, { threshold: 0.3, rootMargin: '-76px 0px -45% 0px' });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* -------------------------------------------------------
     5. Hiệu ứng nghiêng nhẹ (parallax) cho ảnh sản phẩm
     ------------------------------------------------------- */
  var visual = document.querySelector('.product-visual-frame');
  if (visual && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    var wrap = visual.parentElement;
    wrap.addEventListener('mousemove', function (e) {
      var r = wrap.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      visual.style.transform =
        'perspective(1000px) rotateY(' + px * 6 + 'deg) rotateX(' + -py * 6 + 'deg)';
    });
    wrap.addEventListener('mouseleave', function () {
      visual.style.transform = '';
    });
  }
})();
