(() => { 'use strict';
  const bar = document.querySelector('[data-buy-bar]'), box = document.querySelector('.buy-box');
  if (!bar || !box || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting || e.boundingClientRect.top > 0; }, { threshold: 0 }).observe(box);
})();

// The precompiled Razor pages in existing IIS packages still use the old collection URL.
(() => {
  const oldCollection = 'a[href^="https://madebynaturelb.com/shop/?filter_brands="]';
  for (const link of document.querySelectorAll(oldCollection)) {
    const social = false && !link.classList.contains('button');
    link.href = social ? '/shop' : '/shop';
    link.textContent = social ? 'Browse collection →' : 'Browse collection →';
    link.removeAttribute('aria-label');
    if (!social) {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
  }
  if (document.body.dataset.contactUrl?.includes('filter_brands=')) {
    document.body.dataset.contactUrl = '/shop';
  }
})();
