// Progressive enhancements: without JS, news still scrolls, figures open as
// plain image links, and the tagline shows its first keyword.
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // News: fade the bottom edge while more items are below.
  var newsList = document.querySelector('.news-list');
  if (newsList) {
    var updateFade = function () {
      var more = newsList.scrollHeight - newsList.scrollTop - newsList.clientHeight > 4;
      newsList.classList.toggle('has-more', more);
    };
    newsList.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade);
    updateFade();
  }

  // Paper details: clicking a thumbnail opens the figure, TL;DR, abstract, and links.
  var frames = document.querySelectorAll('a.teaser-frame');
  if (frames.length && typeof HTMLDialogElement === 'function') {
    var dialog = document.createElement('dialog');
    dialog.className = 'paper-modal';
    dialog.setAttribute('aria-labelledby', 'paper-modal-title');
    dialog.innerHTML =
      '<button type="button" class="paper-modal-close" aria-label="Close">&times;</button>' +
      '<a class="paper-modal-figure" target="_blank" rel="noopener" title="Open full-size figure"><img alt=""></a>' +
      '<div class="paper-modal-body">' +
        '<p class="paper-modal-venue"></p>' +
        '<h3 class="paper-modal-title" id="paper-modal-title"></h3>' +
        '<p class="paper-modal-authors"></p>' +
        '<p class="paper-modal-tldr"><span>TL;DR</span> <span class="paper-modal-tldr-text"></span></p>' +
        '<details class="paper-modal-abstract"><summary>Abstract</summary><p></p></details>' +
        '<div class="links"></div>' +
      '</div>';
    document.body.appendChild(dialog);

    var q = function (sel) { return dialog.querySelector(sel); };
    var figLink = q('.paper-modal-figure');
    var figImg = q('.paper-modal-figure img');
    var tldr = q('.paper-modal-tldr');
    var abs = q('.paper-modal-abstract');

    q('.paper-modal-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { figImg.removeAttribute('src'); document.body.classList.remove('modal-open'); });

    var text = function (root, sel) { var el = root.querySelector(sel); return el ? el.textContent.trim() : ''; };

    Array.prototype.forEach.call(frames, function (frame) {
      frame.addEventListener('click', function (event) {
        event.preventDefault();
        var item = frame.closest('li');
        var thumb = frame.querySelector('img');
        var large = frame.getAttribute('href');

        // Fall back to the thumbnail when no "-large" version exists.
        figImg.onerror = function () { figImg.onerror = null; figImg.src = thumb.currentSrc || thumb.src; figLink.href = figImg.src; };
        figImg.src = large;
        figImg.alt = thumb.alt;
        figLink.href = large;

        q('.paper-modal-venue').textContent = text(item, '.periodical') || text(item, 'abbr.badge');
        q('.paper-modal-title').textContent = text(item, '.title');
        q('.paper-modal-authors').innerHTML = item.querySelector('.author').innerHTML;

        var summary = text(item, '.pub-tldr');
        q('.paper-modal-tldr-text').textContent = summary;
        tldr.hidden = !summary;

        var abstract = text(item, '.pub-abstract');
        abs.querySelector('p').textContent = abstract;
        abs.hidden = !abstract;
        abs.open = !summary; // with no TL;DR, show the abstract right away

        var links = q('.links');
        links.innerHTML = item.querySelector('.links').innerHTML;

        document.body.classList.add('modal-open');
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    });
  }

  // Tagline: rotate the highlighted keywords.
  var word = document.querySelector('.tagline-word');
  if (word && !reduceMotion) {
    var words;
    try { words = JSON.parse(word.dataset.words); } catch (_) { words = []; }
    if (words.length > 1) {
      var index = 0;
      setInterval(function () {
        if (document.hidden) return;
        word.classList.add('is-leaving');
        setTimeout(function () {
          index = (index + 1) % words.length;
          word.textContent = words[index];
          word.classList.remove('is-leaving');
          word.classList.add('is-entering');
          void word.offsetWidth; // restart the transition
          word.classList.remove('is-entering');
        }, 300);
      }, 2600);
    }
  }
})();
