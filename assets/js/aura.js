/* ==========================================================================
   AURA SCHOLEN — gedeeld gedrag voor de schoolsites
   1) mobiel menu (aria-expanded + data-open, Escape, klik buiten, sluit na klik)
   2) tabs volgens het WAI-ARIA-patroon (pijltjes, Home/End)
   3) scroll-reveal voor .reveal én [data-reveal], met timeout-vangnet
   4) jaartal in de footer ([data-jaar])
   Geen dependencies. Laad met defer.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Menu ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('hoofdnav');
  if (burger && nav) {
    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
      nav.setAttribute('data-open', String(open));
      nav.classList.toggle('is-open', open);
    };

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        burger.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (burger.getAttribute('aria-expanded') !== 'true') return;
      if (nav.contains(e.target) || burger.contains(e.target)) return;
      setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040) setOpen(false);
    });
  }

  /* ---------- 2. Tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    var select = function (tab) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
    };

    tabs.forEach(function (tab, i) {
      tab.setAttribute('tabindex', tab.getAttribute('aria-selected') === 'true' ? '0' : '-1');
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); next.focus(); select(next); }
      });
    });
  });

  /* ---------- 3. Scroll-reveal ---------- */
  var items = Array.prototype.slice.call(
    document.querySelectorAll('.reveal, [data-reveal]')
  );
  if (items.length) {
    var toon = function (el) { el.classList.add('is-in'); };
    var toonAlles = function () { items.forEach(toon); };

    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toonAlles();
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            toon(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach(function (el) { io.observe(el); });
      /* Vangnet: nooit onzichtbare inhoud, ook als de observer niet vuurt */
      window.setTimeout(toonAlles, 1200);
    }
  }

  /* ---------- 4. Jaartal ---------- */
  document.querySelectorAll('[data-jaar]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
