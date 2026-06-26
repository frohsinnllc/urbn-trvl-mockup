/* ============================================================================
   URBN TRVL — Prototype interactions
   Vanilla JS, no dependencies, file:// safe.
   Injects shared nav + footer, then wires sticky nav, mobile drawer,
   scroll-reveal, testimonial carousel, FAQ accordion, VIP form, and a
   global image fallback so a 404'd photo never breaks the layout.
   ========================================================================== */
(function () {
  'use strict';

  // Base path: pages in /trips/ set data-base="../"; root pages "./".
  var BASE = document.body.getAttribute('data-base') || './';
  var PAGE = document.body.getAttribute('data-page') || '';
  function url(p) { return BASE + p; }

  /* ---------- Shared navigation ---------- */
  var NAV_LINKS = [
    { label: 'Destinations', href: 'trips.html', key: 'trips' },
    { label: 'Experiences', href: 'experiences.html', key: 'experiences' },
    { label: 'About', href: 'about.html', key: 'about' },
    { label: 'Reviews', href: 'reviews.html', key: 'reviews' },
    { label: 'Journal', href: 'blog.html', key: 'blog' },
    { label: 'VIP Club', href: 'vip.html', key: 'vip' }
  ];

  function buildNav() {
    var mount = document.getElementById('site-nav');
    if (!mount) return;
    var links = NAV_LINKS.map(function (l) {
      var active = l.key === PAGE ? ' class="active"' : '';
      return '<a href="' + url(l.href) + '"' + active + '>' + l.label + '</a>';
    }).join('');
    var drawerLinks = [{ label: 'Home', href: 'index.html', key: 'home' }].concat(NAV_LINKS)
      .map(function (l) { return '<a href="' + url(l.href) + '">' + l.label + '</a>'; }).join('');

    mount.outerHTML =
      '<header class="nav" id="nav">' +
        '<a class="nav__logo" href="' + url('index.html') + '" aria-label="URBN TRVL home">' +
          '<img src="' + url('assets/img/urbn-trvl-logo.png') + '" alt="URBN TRVL">' +
        '</a>' +
        '<nav class="nav__links" aria-label="Primary">' + links + '</nav>' +
        '<div class="nav__cta">' +
          '<a class="btn btn--gold btn--sm" href="' + url('book.html') + '">Book Now</a>' +
          '<button class="nav__burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
        '</div>' +
      '</header>' +
      '<div class="nav__drawer" id="drawer">' + drawerLinks +
        '<a class="btn btn--gold" href="' + url('book.html') + '">Book Now</a>' +
      '</div>';
  }

  /* ---------- Shared footer ---------- */
  var SOCIAL = {
    instagram: 'https://instagram.com/urbntrvl',
    tiktok: 'https://www.tiktok.com/@urbntrvl',
    youtube: 'https://youtube.com/@urbntrvl',
    facebook: 'https://facebook.com/urbntrvl',
    linkedin: 'https://www.linkedin.com/company/urbntrvl'
  };
  var ICON = {
    instagram: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2.3 1.7 3.9 4 4.2v3c-1.6 0-3-.5-4.2-1.3v6.4c0 3.4-2.7 5.7-5.8 5.7C7 21 4.5 18.7 4.5 15.6c0-2.9 2.3-5.3 5.3-5.3.4 0 .8 0 1.2.1v3.2c-.4-.2-.8-.2-1.2-.2-1.3 0-2.3 1-2.3 2.3s1 2.3 2.4 2.3c1.4 0 2.5-1.1 2.5-2.6V3H16z"/></svg>',
    youtube: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12s0-3.2-.4-4.7c-.2-.8-.9-1.5-1.7-1.7C18.4 5.2 12 5.2 12 5.2s-6.4 0-7.9.4c-.8.2-1.5.9-1.7 1.7C2 8.8 2 12 2 12s0 3.2.4 4.7c.2.8.9 1.5 1.7 1.7 1.5.4 7.9.4 7.9.4s6.4 0 7.9-.4c.8-.2 1.5-.9 1.7-1.7.4-1.5.4-4.7.4-4.7zM10 15V9l5 3-5 3z"/></svg>',
    facebook: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5h2.5V5.3H14c-2.2 0-3.7 1.5-3.7 3.8v1.7H8v3.2h2.3V21h3.3v-7H16l.5-3.2h-2.9V9.3c0-.6.3-.8.9-.8z"/></svg>',
    linkedin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.5H3.7V21h3.2V8.5zM5.3 3.5a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM21 21h-3.2v-6.5c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.5-.1.2-.1.6-.1.9V21H8.5s.05-11.3 0-12.5h3.2v1.8c.4-.7 1.2-1.7 3-1.7 2.2 0 3.9 1.4 3.9 4.5V21z"/></svg>'
  };

  function socialLinks() {
    return Object.keys(SOCIAL).map(function (k) {
      return '<a href="' + SOCIAL[k] + '" target="_blank" rel="noopener" aria-label="' + k + '">' + ICON[k] + '</a>';
    }).join('');
  }

  function buildFooter() {
    var mount = document.getElementById('site-footer');
    if (!mount) return;
    mount.outerHTML =
      '<footer class="footer">' +
        '<div class="footer__cta wrap reveal">' +
          '<span class="eyebrow center">Don&rsquo;t think too long</span>' +
          '<h2 class="h-lg">Are you coming, or nah?</h2>' +
          '<a class="btn btn--gold" href="' + url('book.html') + '">Book a Luxury Trip <span class="arrow">&rarr;</span></a>' +
        '</div>' +
        '<div class="wrap">' +
          '<div class="footer__main">' +
            '<div class="footer__brand">' +
              '<img src="' + url('assets/img/urbn-trvl-logo.png') + '" alt="URBN TRVL">' +
              '<p>Luxury group travel for the bold &amp; adventurous. Founded to change the narrative of what American travelers look like &mdash; built around culture, community and access you can&rsquo;t book alone.</p>' +
              '<div class="footer__social">' + socialLinks() + '</div>' +
            '</div>' +
            '<div class="footer__col"><h5>Explore</h5>' +
              '<a href="' + url('trips.html') + '">All Destinations</a>' +
              '<a href="' + url('experiences.html') + '">Experiences</a>' +
              '<a href="' + url('trips/barbados.html') + '">Barbados</a>' +
              '<a href="' + url('trips/portugal.html') + '">Portugal</a>' +
              '<a href="' + url('trips/japan.html') + '">Japan</a>' +
            '</div>' +
            '<div class="footer__col"><h5>Company</h5>' +
              '<a href="' + url('about.html') + '">About &amp; Team</a>' +
              '<a href="' + url('reviews.html') + '">Reviews</a>' +
              '<a href="' + url('blog.html') + '">Journal</a>' +
              '<a href="' + url('vip.html') + '">VIP Club</a>' +
              '<a href="' + url('contact.html') + '">Contact</a>' +
            '</div>' +
            '<div class="footer__col"><h5>Get in touch</h5>' +
              '<a href="mailto:contact@urbntrvl.com">contact@urbntrvl.com</a>' +
              '<a href="' + url('book.html') + '">Book a Trip</a>' +
              '<a href="' + url('contact.html') + '">Plan a Private Group</a>' +
              '<a href="https://instagram.com/urbntrvl" target="_blank" rel="noopener">@urbntrvl</a>' +
            '</div>' +
          '</div>' +
          '<div class="footer__bar">' +
            '<span>&copy; ' + new Date().getFullYear() + ' URBN TRVL. All rights reserved.</span>' +
            '<span class="mock-note">Concept redesign mockup &middot; not the live site</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* ---------- Sticky nav ---------- */
  function stickyNav() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile drawer ---------- */
  function mobileMenu() {
    var burger = document.getElementById('burger');
    var drawer = document.getElementById('drawer');
    if (!burger || !drawer) return;
    var toggle = function (open) {
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () { toggle(!document.body.classList.contains('menu-open')); });
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  }

  /* ---------- Image fallback (reveal luxe gradient on 404) ---------- */
  function imageFallback() {
    document.querySelectorAll('.media img').forEach(function (img) {
      var fail = function () { img.classList.add('img-failed'); };
      if (img.complete && img.naturalWidth === 0) fail();
      img.addEventListener('error', fail);
    });
  }

  /* ---------- Scroll reveal ---------- */
  function scrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Testimonial carousel ---------- */
  function carousel() {
    var track = document.querySelector('[data-carousel]');
    if (!track) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll('.review'));
    var dotsWrap = document.querySelector('[data-dots]');
    var i = 0, timer;
    if (dotsWrap) {
      slides.forEach(function (_, n) {
        var b = document.createElement('button');
        b.setAttribute('aria-label', 'Review ' + (n + 1));
        b.addEventListener('click', function () { go(n); reset(); });
        dotsWrap.appendChild(b);
      });
    }
    var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.children) : [];
    function go(n) {
      slides[i].classList.remove('active');
      if (dots[i]) dots[i].classList.remove('active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('active');
      if (dots[i]) dots[i].classList.add('active');
    }
    function reset() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 6500); }
    var prev = document.querySelector('[data-prev]'), next = document.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', function () { go(i - 1); reset(); });
    if (next) next.addEventListener('click', function () { go(i + 1); reset(); });
    go(0); reset();
  }

  /* ---------- FAQ accordion ---------- */
  function faq() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      if (!q || !a) return;
      q.addEventListener('click', function () {
        var open = item.classList.toggle('open');
        a.style.maxHeight = open ? a.scrollHeight + 'px' : '';
      });
    });
  }

  /* ---------- VIP / contact form mock submit ---------- */
  function forms() {
    document.querySelectorAll('[data-mockform]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var success = form.parentElement.querySelector('.vip-success') || document.querySelector(form.getAttribute('data-success'));
        if (success) {
          var nameField = form.querySelector('input[type="email"], input[name="email"]');
          var who = success.querySelector('[data-echo]');
          if (who && nameField) who.textContent = nameField.value;
          success.classList.add('show');
        }
        form.reset();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) { var t = btn.textContent; btn.textContent = 'Done ✓'; btn.disabled = true; setTimeout(function () { btn.textContent = t; btn.disabled = false; }, 4000); }
      });
    });
  }

  /* ---------- Footer-year + smooth in-page anchors ---------- */
  function smoothAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  }

  /* ---------- Premium font injection (Clash Display + General Sans + Fraunces) ---------- */
  function injectFonts() {
    var links = [
      'https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=general-sans@400,500,600&display=swap',
      'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,400;1,9..144,500&display=swap'
    ];
    links.forEach(function (href) {
      if (document.querySelector('link[href="' + href + '"]')) return;
      var l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = href;
      document.head.appendChild(l);
    });
  }

  /* ---------- Init ---------- */
  function init() {
    injectFonts();
    buildNav();
    buildFooter();
    stickyNav();
    mobileMenu();
    imageFallback();
    scrollReveal();
    carousel();
    faq();
    forms();
    smoothAnchors();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
