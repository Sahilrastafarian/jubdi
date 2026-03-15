(function () {
  'use strict';

  var GALLERY_INITIAL = 8; // items already in DOM; JSON appends the rest
  var BLOG_INITIAL    = 1;

  // ── Card builders ──────────────────────────────────────────────────────────

  function galleryCard(item) {
    var d = document.createElement('div');
    d.className = 'shrink-0 w-56 snap-start group';
    d.innerHTML =
      '<div class="aspect-4/5 overflow-hidden rounded-xl bg-surface">' +
        '<img data-src="' + item.src + '-tablet.webp"' +
             ' class="w-full h-full object-cover lg:grayscale lg:group-hover:grayscale-0 transition duration-700"' +
             ' alt="' + item.alt + '">' +
      '</div>';
    return d;
  }

  function blogCard(item) {
    var a = document.createElement('article');
    a.className = 'shrink-0 w-72 md:w-96 snap-start group';
    a.innerHTML =
      '<a href="' + item.href + '" class="block">' +
        '<div class="aspect-3/4 overflow-hidden rounded-2xl bg-surface mb-5">' +
          '<img data-src="' + item.image + '"' +
               ' class="w-full h-full object-cover lg:grayscale lg:group-hover:grayscale-0 transition duration-700"' +
               ' alt="' + (item.alt || item.title) + '">' +
        '</div>' +
        '<time class="text-[10px] uppercase tracking-widest text-on-base/30 font-bold">' + item.date + '</time>' +
        '<h3 class="font-serif text-2xl mt-2 mb-3 group-hover:text-brand transition-colors">' + item.title + '</h3>' +
        '<p class="text-on-base/50 text-sm leading-relaxed line-clamp-2">' + item.excerpt + '</p>' +
      '</a>';
    return a;
  }

  // ── Lazy load ──────────────────────────────────────────────────────────────
  // Returns a loadVisible() function so setupInfinite can call it synchronously
  // after teleporting scrollLeft — preventing a one-frame blank flicker.
  // Buffer = one full viewport width so the next screen of cards is always
  // already fetched before the user reaches them.

  function setupLazyLoad(container) {
    var ticking = false;

    function loadVisible() {
      var buffer = container.clientWidth; // one full viewport ahead on each side
      var left   = container.scrollLeft;
      var right  = left + container.clientWidth;
      Array.from(container.children).forEach(function (card) {
        if (card.offsetLeft + card.offsetWidth >= left - buffer &&
            card.offsetLeft <= right + buffer) {
          var img = card.querySelector('img[data-src]');
          if (img) {
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
          }
        }
      });
      ticking = false;
    }

    container.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(loadVisible);
        ticking = true;
      }
    }, { passive: true });

    return loadVisible;
  }

  // ── Infinite loop ──────────────────────────────────────────────────────────
  // Takes an onTeleport callback (loadVisible) and calls it immediately after
  // every scrollLeft jump so images at the new position load before next paint.

  function setupInfinite(container, onTeleport) {
    var originals = Array.from(container.children);
    if (originals.length < 2) return;

    var setsEachSide = Math.max(1, Math.ceil(3 / originals.length));
    var totalSets    = 1 + setsEachSide * 2;

    // Append sets to the RIGHT
    for (var r = 0; r < setsEachSide; r++) {
      originals.forEach(function (child) { container.appendChild(child.cloneNode(true)); });
    }

    // Prepend sets to the LEFT (reverse-insert to preserve card order)
    for (var l = 0; l < setsEachSide; l++) {
      originals.slice().reverse().forEach(function (child) {
        container.insertBefore(child.cloneNode(true), container.firstChild);
      });
    }

    // Set initial scroll position then immediately load visible cards
    requestAnimationFrame(function () {
      container.scrollLeft = Math.round(container.scrollWidth * setsEachSide / totalSets);
      if (onTeleport) onTeleport();
    });

    container.addEventListener('scrollend', function () {
      var oneSet  = Math.round(this.scrollWidth / totalSets);
      var minLeft = oneSet * setsEachSide;
      var maxLeft = oneSet * (setsEachSide + 1);
      if (this.scrollLeft < minLeft) {
        this.scrollLeft += oneSet;
        if (onTeleport) onTeleport();
      } else if (this.scrollLeft >= maxLeft) {
        this.scrollLeft -= oneSet;
        if (onTeleport) onTeleport();
      }
    }, { passive: true });
  }

  // ── Init ───────────────────────────────────────────────────────────────────

  function fetchJSON(url) {
    return fetch(url).then(function (res) { return res.json(); }).catch(function () { return []; });
  }

  function init() {
    var gallery = document.getElementById('gallery-carousel');
    var blog    = document.getElementById('blog-carousel');
    var trips   = document.getElementById('trips-carousel');

    Promise.all([
      fetchJSON('/src/data/gallery.json'),
      fetchJSON('/src/data/blog.json'),
      fetchJSON('/src/data/trips.json')
    ]).then(function (results) {
      var galleryData = results[0];
      var blogData    = results[1];

      if (gallery) {
        galleryData.slice(GALLERY_INITIAL).forEach(function (item) {
          gallery.appendChild(galleryCard(item));
        });
      }

      if (blog) {
        blogData.slice(BLOG_INITIAL).forEach(function (item) {
          blog.appendChild(blogCard(item));
        });
      }

    }).finally(function () {
      [gallery, blog, trips].forEach(function (c) {
        if (!c) return;
        var loadVisible = setupLazyLoad(c);
        setupInfinite(c, loadVisible);
        if (c.children.length <= 1) {
          c.style.justifyContent = 'center';
          var hint = c.nextElementSibling;
          if (hint && hint.tagName === 'P') hint.style.display = 'none';
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
