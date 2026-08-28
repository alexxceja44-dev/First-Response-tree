/* First Response Tree & Land Services — site behaviour.
 *
 * Everything here is driven by what is actually sitting in /photos. Drop a
 * file in with the right name and it shows up; leave it out and the slot
 * quietly removes itself. No config file to edit. */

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

  // Post the quote form in the background and swap the panel for a thank-you,
  // rather than throwing the visitor onto a whole separate page. The form
  // keeps action="/thanks.html" so that if this script never runs, the plain
  // browser submit still lands somewhere sensible.
  function panelMessage(form, title, body, tone) {
    form.setAttribute('role', 'status');
    form.setAttribute('aria-live', 'polite');
    form.innerHTML =
      '<div style="font:700 30px/1 \'Big Shoulders Display\',sans-serif;text-transform:uppercase;' +
        'color:' + (tone === 'bad' ? '#b4121a' : '#0c2199') + ';margin-bottom:6px">' + title + '</div>' +
      '<div style="font:300 16.5px/1.55 Oswald,sans-serif;color:#1a2145">' + body + '</div>';
    form.style.textAlign = 'left';

    // The panel shrinks from a tall form to two lines, so the page reflows out
    // from under the reader and the message lands above the fold. Put it back
    // on screen, clear of the sticky header, and move focus to it.
    form.setAttribute('tabindex', '-1');
    try { form.focus({ preventScroll: true }); } catch (err) { /* older browsers */ }
    try {
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      form.scrollIntoView();
    }
  }

  function initForms() {
    document.querySelectorAll('.quote-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        // No fetch (very old browser) -> let the normal submit + thanks page run.
        if (typeof fetch !== 'function' || typeof FormData !== 'function') return;
        e.preventDefault();

        var btn = form.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }

        var body = new URLSearchParams(new FormData(form)).toString();
        fetch(form.getAttribute('data-post-to') || '/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body
        }).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          panelMessage(form, 'Thanks \u2014 we got it.',
            'We usually call back the same day. If it cannot wait, call ' +
            '<a href="tel:19799068627" style="font-weight:500;color:#b4121a;text-decoration:none;' +
            'white-space:nowrap">(979)-906-8627</a>.');
        }).catch(function () {
          // Never swallow it: a lost quote request is a lost customer.
          panelMessage(form, 'That did not send.',
            'Something went wrong on our end. Call or text ' +
            '<a href="tel:19799068627" style="font-weight:500;color:#b4121a;text-decoration:none;' +
            'white-space:nowrap">(979)-906-8627</a> and we will pick it up from there.', 'bad');
        });
      });
    });
  }

  /* ---------------------------------------------------------------- boot */

  function init() {
    render();
    initZoom();
    initForms();
    findJobPhotos().then(fillPhotos);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
