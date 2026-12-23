/* Trail Life "Start a Troop" client preview: reference behavior.
   No network calls. Nothing typed into the forms is sent or stored. */
(function () {
  'use strict';

  // 1. Legacy hash links from Tom's single-file prototype (#pastor, #parent, #home)
  //    forward to the real URLs so any link he already shared still works.
  var legacy = { '#pastor': '/clients/trail-life/pastor', '#parent': '/clients/trail-life/parent' };
  var isHub = !!document.querySelector('.tl-hub');
  if (isHub && legacy[location.hash]) { location.replace(legacy[location.hash]); return; }

  // 2. Mobile menu
  var burger = document.querySelector('.tl-burger');
  var panel = document.getElementById('tl-mobile-menu');
  if (burger && panel) {
    burger.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  // 3. Smooth scroll for in-page jumps (respects reduced motion)
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      var first = target.querySelector('input');
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, calm ? 0 : 500);
    });
  });

  // 4. Forms: same behavior as Tom's prototype. Validate, then swap to the
  //    confirmation message. Nothing is submitted anywhere.
  document.querySelectorAll('form[data-tl-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var card = form.closest('.tl-form-card');
      card.classList.add('is-done');
      var confirm = card.querySelector('.tl-confirm');
      if (confirm) confirm.focus();
    });
  });

  // 5. Videos: click the poster to load and play. Nothing is downloaded until
  //    asked. The files are compressed MP4 copies stored with the other assets.
  document.querySelectorAll('.tl-video[data-video-src]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = document.createElement('video');
      v.src = btn.getAttribute('data-video-src');
      v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = 'metadata';
      v.setAttribute('aria-label', btn.getAttribute('aria-label') || 'Video');
      var holder = document.createElement('div');
      holder.className = 'tl-video';
      holder.style.cursor = 'default';
      holder.appendChild(v);
      btn.replaceWith(holder);
    });
  });
})();
