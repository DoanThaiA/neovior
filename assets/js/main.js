/* =========================================================
   NEOVIOR — main.js
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     0. BOOT SPLASH — chữ NEOVIOR mờ → sáng dần → toả sáng
     Hiệu ứng hiện nội dung (reveal) chỉ bắt đầu khi màn này
     mờ đi, để người xem thấy được chữ hero bay lên.
     ------------------------------------------------------- */
  var html = document.documentElement;
  var bootDone = false;
  var onBootDone = [];
  function whenBootDone(fn) { bootDone ? fn() : onBootDone.push(fn); }
  function finishBoot() {
    if (bootDone) return;
    bootDone = true;
    onBootDone.forEach(function (fn) { fn(); });
    onBootDone = [];
  }

  (function boot() {
    var splash = document.getElementById('boot');
    if (!splash || html.classList.contains('no-boot')) {
      if (splash) splash.remove();
      finishBoot();
      return;
    }

    html.classList.add('is-booting');

    // tính từ lúc chữ bắt đầu chạy; desktop kéo dài tương ứng với CSS
    var isDesktop = window.matchMedia('(min-width: 901px)').matches;
    var HOLD = reduceMotion ? 300 : (isDesktop ? 3950 : 3150);
    var ended = false;

    function end() {
      if (ended) return;
      ended = true;
      splash.classList.add('is-go', 'is-done');
      html.classList.remove('is-booting');
      window.setTimeout(finishBoot, 180);
      window.setTimeout(function () {
        splash.remove();
        document.body.classList.add('boot-finished');
      }, 900);
    }

    var started = false;
    function go() {
      if (started) return;
      started = true;
      splash.classList.add('is-go');
      window.setTimeout(end, HOLD);
    }

    // Chờ font Be Vietnam Pro (tối đa 0,6 giây) rồi mới chạy hiệu ứng
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(go, go);
      window.setTimeout(go, 600);
    } else {
      go();
    }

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

  function showAll() {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if (!('IntersectionObserver' in window) || reduceMotion) {
    showAll();
  } else {
    whenBootDone(function () {
      // Hero nằm sẵn trên màn hình: cho hiện ngay khi màn khởi động mờ đi
      document.querySelectorAll('#hero .reveal').forEach(function (el) {
        el.classList.add('is-visible');
      });

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      // threshold 0: hiện ngay khi mép phần tử chạm vào màn hình,
      // không đợi phần tử lớn lộ ra 12% như trước (gây khoảng trống dài)
      }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });

      revealEls.forEach(function (el) { io.observe(el); });
    });

    // Lưới an toàn: phần tử nào đã cuộn qua phía trên thì hiện luôn
    window.addEventListener('scroll', function () {
      if (!bootDone) return;
      revealEls.forEach(function (el) {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().bottom < 0) {
          el.classList.add('is-visible');
        }
      });
    }, { passive: true });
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
