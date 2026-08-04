/* ============================================================
   KNOTS OFFICIAL

   Deliberately small. Renders the catalogue, filters it, wires the
   WhatsApp links, and fades sections in. No custom cursor, no
   scroll hijacking, no canvas — the visitors here want to look at
   clothes and send a message, on whatever laptop or phone they own.
   ============================================================ */
(() => {
'use strict';

/* ── contact links ───────────────────────────────────────── */

const cfg = window.KNOTS || {};
const waNumber = String(cfg.whatsapp || '').replace(/\D/g, '');
const igHandle = String(cfg.instagram || '').replace(/^@/, '');

// wa.me opens the app on a phone and WhatsApp Web on a desktop
function waLink(message){
  if (!waNumber) return null;
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message || cfg.message || '')}`;
}
const igLink = igHandle ? `https://www.instagram.com/${igHandle}/` : null;

function wireCta(root = document){
  root.querySelectorAll('[data-cta]').forEach(a => {
    const url = a.dataset.cta === 'whatsapp' ? waLink() : igLink;
    if (url) a.href = url;
    else { a.removeAttribute('target'); a.setAttribute('aria-disabled', 'true'); }
  });
}
wireCta();

if (waNumber === '910000000000')
  console.warn('[Knots] config.js still has the placeholder WhatsApp number — the buttons go nowhere real.');

/* ── catalogue ───────────────────────────────────────────── */

const products = window.KNOTS_PRODUCTS || [];
const grid    = document.getElementById('grid');
const filters = document.getElementById('filters');
const empty   = document.getElementById('empty');

const WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z"/><path d="M8.5 7.6c.2-.4.4-.4.7-.4h.6c.2 0 .5 0 .7.5l.9 2c.1.3.1.5 0 .7l-.4.6c-.1.2-.3.3-.1.6a7 7 0 0 0 3.2 2.8c.3.1.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l2 1c.3.1.4.3.4.5v.7c-.1.4-.6 1.1-1.4 1.2-1.3.2-3-.4-4.7-1.6a11 11 0 0 1-3.6-4.4c-.5-1.2-.4-2.4-.2-3.3Z"/></svg>`;

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,
  c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

function cardHTML(p, eager){
  // each enquiry names its own piece, so the shop knows what is being asked about
  const url = waLink(`Hello Knots Official — I'd like to ask about "${p.name} — ${p.type}".`);
  const price = p.price ? esc(p.price) : 'Price on request';
  return `
    <article class="card">
      <div class="card__img">
        <img src="${esc(p.image)}" alt="${esc(p.alt || p.name)}"
             ${eager ? '' : 'loading="lazy"'} decoding="async" width="1024" height="1536">
        ${p.tag ? `<span class="card__tag">${esc(p.tag)}</span>` : ''}
      </div>
      <div class="card__body">
        <h3 class="card__name">${esc(p.name)}</h3>
        <p class="card__type">${esc(p.type)}</p>
        ${p.note ? `<p class="card__note">${esc(p.note)}</p>` : ''}
        <p class="card__price">${price}</p>
        ${url
          ? `<a class="card__cta" href="${esc(url)}" target="_blank" rel="noopener noreferrer">
               ${WA_ICON}<span>Ask about this</span></a>`
          : `<span class="card__cta" aria-disabled="true">${WA_ICON}<span>Ask about this</span></span>`}
      </div>
    </article>`;
}

function render(cat){
  const list = cat === 'All' ? products : products.filter(p => p.cat === cat);
  // the first row is above the fold on most screens, so it loads eagerly
  grid.innerHTML = list.map((p, i) => cardHTML(p, i < 4)).join('');
  empty.hidden = list.length > 0;
}

function buildFilters(){
  const present = new Set(products.map(p => p.cat));
  const cats = ['All', ...(window.KNOTS_CATEGORIES || []).filter(c => present.has(c))];

  filters.innerHTML = cats.map((c, i) =>
    `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');

  filters.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    filters.querySelectorAll('button').forEach(b =>
      b.setAttribute('aria-pressed', String(b === btn)));
    render(btn.textContent.trim());
  });
}

if (grid && products.length){
  buildFilters();
  render('All');
} else if (grid){
  grid.innerHTML = '';
  empty.hidden = false;
}

/* ── mobile menu ─────────────────────────────────────────── */

const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');
const header = document.getElementById('header');

burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
nav?.addEventListener('click', e => {
  if (e.target.tagName === 'A'){
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* glass pill tightens slightly once the visitor starts scrolling */
const onScrollHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
};
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, { passive:true });

/* ── hero peacock ────────────────────────────────────────── */

if (!matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !matchMedia('(pointer: coarse)').matches){
  window.initPeacock?.();
}

/* ── reveal on scroll ────────────────────────────────────── */

const targets = document.querySelectorAll('[data-reveal]');
if (targets.length){
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold:.15, rootMargin:'0px 0px -6% 0px' });
  targets.forEach(el => io.observe(el));
}

})();
