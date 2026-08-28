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

  var MAX_UPLOADS = 4;
  var MAX_EDGE = 1600;       // longest side, in px, after shrinking
  var JPEG_QUALITY = 0.82;
  var CALL = '(979) 906-8627';

  function readable(bytes) {
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB'
                            : Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }

  // A photo straight off a phone is 3-5 MB. That is slow to send on the kind
  // of signal you get out on a county road, and far bigger than anyone needs
  // to look at a tree. Redraw it at a sane size before it leaves the device.
  function shrink(file) {
    return new Promise(function (resolve) {
      if (!/^image\//.test(file.type)) return resolve(file);
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var scale = Math.min(1, MAX_EDGE / Math.max(img.width, img.height));
        if (scale === 1 && file.size < 600000) return resolve(file);
        try {
          var c = document.createElement('canvas');
          c.width = Math.round(img.width * scale) || img.width;
          c.height = Math.round(img.height * scale) || img.height;
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (blob) {
            if (!blob || blob.size >= file.size) return resolve(file);
            var name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
            try {
              resolve(new File([blob], name, { type: 'image/jpeg' }));
            } catch (err) {           // older browsers: no File constructor
              blob.name = name;
              resolve(blob);
            }
          }, 'image/jpeg', JPEG_QUALITY);
        } catch (err) { resolve(file); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  function initForms() {
    document.querySelectorAll('.quote-form').forEach(function (form) {
      var input = form.querySelector('input[type="file"]');
      var list = form.querySelector('.file-list');
      var busy = false;

      function say(msg, warn) {
        if (!list) return;
        list.textContent = msg;
        list.style.color = warn ? '#b4121a' : '#0c2199';
      }

      if (input && list) {
        input.addEventListener('change', function () {
          if (busy) return;
          var picked = Array.prototype.slice.call(input.files || []);
          if (!picked.length) { say(''); return; }

          // Video is the one thing that will not fit through the form. Say so
          // out loud rather than letting the send fail after they walk away.
          var videos = picked.filter(function (f) { return /^video\//.test(f.type); });
          var photos = picked.filter(function (f) { return !/^video\//.test(f.type); });
          var trimmed = photos.length > MAX_UPLOADS;
          photos = photos.slice(0, MAX_UPLOADS);

          busy = true;
          say('Getting photos ready\u2026');

          Promise.all(photos.map(shrink)).then(function (files) {
            try {
              var dt = new DataTransfer();
              files.forEach(function (f) { dt.items.add(f); });
              input.files = dt.files;
            } catch (err) { /* keep the originals; the note below still shows */ }

            busy = false;
            var total = files.reduce(function (n, f) { return n + f.size; }, 0);
            var msg = files.length
              ? files.length + (files.length === 1 ? ' photo' : ' photos') +
                ' attached (' + readable(total) + ')'
              : '';
            if (trimmed) msg += ' \u2014 first ' + MAX_UPLOADS + ' only';
            if (videos.length) {
              say((msg ? msg + '. ' : '') +
                  'Video is too big to send here \u2014 text it to ' + CALL + '.', true);
            } else {
              say(msg);
            }
          }).catch(function () {
            busy = false;
            say('Could not read those photos. Try again, or text them to ' + CALL + '.', true);
          });
        });
      }

      form.addEventListener('submit', function (e) {
        if (busy) {
          e.preventDefault();
          say('Still getting the photos ready \u2014 one second.', true);
          return;
        }
        var btn = form.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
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
