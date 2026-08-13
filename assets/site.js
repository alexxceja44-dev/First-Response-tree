/* First Response Tree & Land Services — site behaviour.
 *
 * Everything here is driven by what is actually sitting in /photos and
 * /videos. Drop a file in with the right name and it shows up; leave it out
 * and the slot quietly removes itself. No config file to edit. */

(function () {
  'use strict';

  var PAGES = ['home', 'work', 'area', 'about', 'contact'];

  /* ------------------------------------------------------------ routing */

  function currentPage() {
    var h = (location.hash || '').replace('#', '');
    if (h === 'getquote') return 'home';
    return PAGES.indexOf(h) >= 0 ? h : 'home';
  }

  function render() {
    var page = currentPage();
    document.querySelectorAll('[data-page]').forEach(function (el) {
      el.hidden = el.getAttribute('data-page') !== page;
    });
    document.querySelectorAll('[data-bar]').forEach(function (el) {
      el.style.background = el.getAttribute('data-bar') === page ? '#b4121a' : 'transparent';
    });
    document.title = ({
      home: 'First Response Tree & Land Services — Tree Trimming & Removal, Limestone County TX',
      work: 'Our Work — First Response Tree & Land Services',
      area: 'Service Area — First Response Tree & Land Services',
      about: 'About Us — First Response Tree & Land Services',
      contact: 'Get a Quote — First Response Tree & Land Services'
    })[page];
    syncClips();
  }

  window.addEventListener('hashchange', function () {
    render();
    if (location.hash === '#getquote') {
      var el = document.getElementById('getquote');
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    window.scrollTo(0, 0);
  });

  /* --------------------------------------------------------- photo pool */

  var EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
  var MAX_PHOTOS = 60;      // hard stop so a typo can never loop forever
  var GIVE_UP_AFTER = 3;    // consecutive empty numbers that end the scan

  // The extension the folder actually turned out to use. Every miss costs one
  // request per extension tried, so once we know the answer we stop guessing
  // past the end of the run — that is the difference between a handful of
  // 404s and several dozen on a phone.
  var knownExt = null;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  // Resolve to the first extension that actually loads, or null. Pass
  // onlyKnown once we are past the last photo, to keep the tail cheap.
  function probeImage(base, onlyKnown) {
    var exts = (onlyKnown && knownExt) ? [knownExt] : EXTS;
    return new Promise(function (resolve) {
      var i = 0;
      (function next() {
        if (i >= exts.length) return resolve(null);
        var ext = exts[i++];
        var img = new Image();
        img.onload = function () { knownExt = knownExt || ext; resolve(base + '.' + ext); };
        img.onerror = next;
        img.src = base + '.' + ext;
      })();
    });
  }

  // Scan photos/job-01, job-02, ... in small concurrent batches.
  function findJobPhotos() {
    var found = [], misses = 0, n = 1;

    function batch() {
      if (n > MAX_PHOTOS || misses >= GIVE_UP_AFTER) return Promise.resolve(found);
      var jobs = [], tail = misses > 0;
      for (var k = 0; k < 6 && n <= MAX_PHOTOS; k++, n++) {
        jobs.push(probeImage('photos/job-' + pad(n), tail));
      }
      return Promise.all(jobs).then(function (urls) {
        urls.forEach(function (u) {
          if (u) { found.push(u); misses = 0; } else { misses++; }
        });
        return batch();
      });
    }
    return batch();
  }

  function tile(url) {
    var d = document.createElement('div');
    var img = document.createElement('img');
    img.className = 'slot';
    img.src = url;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = 'Tree work by First Response Tree and Land Services';
    d.appendChild(img);
    return d;
  }

  function fillPhotos(photos) {
    // Home page strip: first six.
    var strip = Array.prototype.slice.call(document.querySelectorAll('.slot[data-pool]'))
      .filter(function (el) { return /^c\d$/.test(el.getAttribute('data-slot')); });
    strip.forEach(function (el, i) {
      if (photos[i]) {
        // The strip sits well below the fold, so let the browser defer these
        // until the visitor actually scrolls down to them.
        el.loading = 'lazy';
        el.decoding = 'async';
        el.src = photos[i];
        el.hidden = false;
      }
      else if (el.parentNode) { el.parentNode.remove(); }
    });

    // About page portrait: its own file, else borrow from the pool.
    var owner = document.querySelector('.slot[data-slot="owner"]');
    if (owner) {
      probeImage('photos/owner').then(function (url) {
        url = url || photos[photos.length - 1];
        if (url) {
          owner.loading = 'lazy';
          owner.decoding = 'async';
          owner.src = url;
          owner.alt = 'The crew at First Response Tree and Land Services';
          owner.hidden = false;
        } else if (owner.parentNode) {
          owner.parentNode.remove();
        }
      });
    }

    // Our Work mosaic: every photo, first one spanning two columns.
    var grid = document.getElementById('work-grid');
    if (grid) {
      if (!photos.length) {
        grid.innerHTML = '<p style="font:300 18px/1.6 Oswald,sans-serif;color:#6b7290">' +
          'Job photos are going up here shortly. Call and we will send you some.</p>';
      } else {
        photos.forEach(function (u, i) { grid.appendChild(tile(u, i === 0)); });
      }
    }
  }

  /* -------------------------------------------------------------- videos */

  var CLIP_FILES = {
    home: 'videos/vertical',
    '1': 'videos/video-1',
    '2': 'videos/video-2',
    '3': 'videos/video-3',
    '4': 'videos/video-4'
  };
  var VIDEO_EXTS = ['mp4', 'webm', 'MP4', 'mov', 'MOV'];

  function loadClip(el, key) {
    var base = CLIP_FILES[key], i = 0;
    (function next() {
      if (i >= VIDEO_EXTS.length) return;              // leave the fallback up
      el.src = base + '.' + VIDEO_EXTS[i++];
      el.onerror = next;
      el.onloadedmetadata = function () {
        el.onerror = null;
        el.hidden = false;
        el.controls = true;
        var fb = document.querySelector('.clip-fallback[data-for="' + key + '"]');
        if (fb) fb.remove();
        if (key === 'home') watchScroll(el); else hoverPlay(el);
      };
      el.load();
    })();
  }

  // The tall home clip plays itself while it is on screen.
  function watchScroll(el) {
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.muted = true; var p = en.target.play(); if (p && p.catch) p.catch(function () {}); }
        else { en.target.pause(); }
      });
    }, { threshold: 0.35 }).observe(el);
  }

  function hoverPlay(el) {
    el.addEventListener('mouseenter', function () {
      el.muted = true;
      var p = el.play(); if (p && p.catch) p.catch(function () {});
    });
    el.addEventListener('mouseleave', function () { el.pause(); });
  }

  // Pause anything playing on a page the visitor just left.
  function syncClips() {
    document.querySelectorAll('video.clip').forEach(function (v) {
      var page = v.closest('[data-page]');
      if (page && page.hidden && !v.paused) v.pause();
    });
  }

  /* ------------------------------------------------------------ lightbox */

  function initZoom() {
    var box = document.getElementById('zoom');
    var img = document.getElementById('zoom-img');
    if (!box || !img) return;

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-zoom]')) { box.hidden = true; return; }
      var slot = e.target.closest('[data-zoomable] .slot');
      if (!slot || !slot.src) return;
      e.preventDefault();
      img.src = slot.src;
      box.hidden = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') box.hidden = true;
    });
  }

  /* ---------------------------------------------------------------- form */

  function initForms() {
    document.querySelectorAll('.quote-form').forEach(function (form) {
      var input = form.querySelector('input[type="file"]');
      var list = form.querySelector('.file-list');
      if (input && list) {
        input.addEventListener('change', function () {
          var n = input.files ? input.files.length : 0;
          list.textContent = n ? n + (n === 1 ? ' file attached' : ' files attached') : '';
        });
      }
      form.addEventListener('submit', function () {
        var btn = form.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      });
    });

    // Netlify redirects to /thanks/ after a successful post.
    if (location.pathname.indexOf('/thanks') === 0) return;
  }

  /* ---------------------------------------------------------------- boot */

  function init() {
    render();
    initZoom();
    initForms();
    findJobPhotos().then(fillPhotos);
    document.querySelectorAll('video.clip').forEach(function (el) {
      loadClip(el, el.getAttribute('data-clip'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
