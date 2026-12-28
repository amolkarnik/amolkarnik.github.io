// App rows: each row is a button that will open or close the drawer below it.
(function () {
  document.querySelectorAll('.app-row').forEach(function (btn) {
    var drawer = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      drawer.hidden = open;
    });
  });
  // A link to #<app-id> will open that app's drawer.
  var id = location.hash.slice(1);
  var row = id && document.querySelector('#' + CSS.escape(id) + ' .app-row');
  if (row) row.click();
})();

// Screenshot lightbox. Each app row's thumbnail buttons open a dialog with the
// larger image. Previous and next stay inside the same app. Esc closes (the
// native <dialog> handles it), and the left and right arrow keys move.
(function () {
  var dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var img = dialog.querySelector('.lightbox-img');
  var caption = dialog.querySelector('figcaption');
  var prevBtn = dialog.querySelector('.lb-prev');
  var nextBtn = dialog.querySelector('.lb-next');
  var closeBtn = dialog.querySelector('.lb-close');

  var group = [];
  var appName = '';
  var index = 0;
  var opener = null;

  function show(i) {
    var n = group.length;
    index = (i + n) % n;
    var btn = group[index];
    img.src = btn.getAttribute('data-full');
    img.classList.toggle('wide', btn.closest('.thumbs').classList.contains('wide'));
    img.alt = btn.getAttribute('data-alt') || '';
    caption.textContent = appName + ' · ' + (index + 1) + ' of ' + n;
    dialog.setAttribute('aria-label', appName + ' screenshot ' + (index + 1) + ' of ' + n);
  }

  function open(btn) {
    var row = btn.closest('[data-app]');
    appName = row.getAttribute('data-app');
    group = Array.prototype.slice.call(row.querySelectorAll('.thumb'));
    opener = btn;
    show(group.indexOf(btn));
    dialog.showModal();
    closeBtn.focus();
  }

  document.querySelectorAll('.thumb').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn); });
  });

  prevBtn.addEventListener('click', function () { show(index - 1); });
  nextBtn.addEventListener('click', function () { show(index + 1); });
  closeBtn.addEventListener('click', function () { dialog.close(); });

  dialog.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); show(index - 1); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); show(index + 1); }
  });

  // A click on the dark area outside the image and buttons closes the dialog.
  dialog.addEventListener('click', function (ev) {
    if (ev.target === dialog || ev.target.classList.contains('lightbox-inner') ||
        ev.target.classList.contains('lightbox-stage')) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
