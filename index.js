// index.js — Chundra
// 1. Filter bar logic
// 2. Auto-populate card details from PRODUCTS data
// 3. Update piece modal shipping when zone is known

document.addEventListener('DOMContentLoaded', function () {

  const gallery = document.querySelector('.gallery');
  if (gallery) {
    const paintingCards = Array.from(gallery.querySelectorAll('.card[data-category~="paintings"]'));
    const dreamsEcho = paintingCards.find(card => card.dataset.productId === 'dreams');
    const orderedPaintings = paintingCards.filter(card => card !== dreamsEcho).reverse();
    if (dreamsEcho) orderedPaintings.push(dreamsEcho);

    // Replace painting cards in their existing slots so non-painting cards keep their order.
    const slots = paintingCards.map(card => {
      const slot = document.createComment('');
      gallery.replaceChild(slot, card);
      return slot;
    });
    slots.forEach((slot, index) => gallery.replaceChild(orderedPaintings[index], slot));
  }

  // ── 1. Filter bar ─────────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.card[data-category]');

  const CAT_DESCRIPTIONS = {
    guardians: {
      title: "Some objects decorate a space. Others quietly shape the way we move through it.",
      body: "Each Guardian embodies a human quality — courage, patience, kindness, resilience, curiosity. Chosen with intention, it becomes a gentle daily reminder of the person you want to become. Over time, these small reminders help shape the mindset you bring into your life, one day at a time."
    },
    ritual: {
      body: "Every piece includes a simple reflective exercise, but its meaning is never predetermined. It emerges through your own thoughts, memories, and intentions. These objects invite you to pause, pay attention, and return to the questions that matter most. Over time, they become personal landmarks in your own story."
    },
  };

  const catDescEl   = document.getElementById('cat-description');
  const catDescText = document.getElementById('cat-desc-text');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cards.forEach(card => {
        if (filter === 'all') { card.style.display = ''; return; }
        const cats = (card.dataset.category || '').split(' ');
        card.style.display = cats.includes(filter) ? '' : 'none';
      });
      // Show category description if available
      if (CAT_DESCRIPTIONS[filter] && catDescEl && catDescText) {
        const desc = CAT_DESCRIPTIONS[filter];
        const title = desc.title ? `<p class="cat-desc-title">${desc.title}</p>` : '';
        const bodyClass = filter === 'ritual' ? 'cat-desc-body cat-desc-body--ritual' : 'cat-desc-body';
        catDescText.innerHTML = `${title}<p class="${bodyClass}">${desc.body}</p>`;
        catDescEl.style.display = 'block';
      } else if (catDescEl) {
        catDescEl.style.display = 'none';
      }
    });
  });

  // ── 2. Auto-populate card .details from PRODUCTS ──────────
  if (typeof PRODUCTS === 'undefined') return;

  document.querySelectorAll('.card[data-product-id]').forEach(card => {
    const p = PRODUCTS[card.dataset.productId];
    if (!p) return;
    if (p.status === 'unavailable') {
      card.style.display = 'none';
      return;
    }

    const detailsEl = card.querySelector('.details');
    if (!detailsEl) return;

    // Dimensions string
    let dimsStr = '';
    if (p.dims) {
      const d = p.dims;
      dimsStr = `${d.w} W × ${d.h} H × ${d.d} D cm`;
      if (p.dimsFramed) {
        const f = p.dimsFramed;
        dimsStr += ` <span class="card-dims-framed">(framed: ${f.w} W × ${f.h} H × ${f.d} D cm)</span>`;
      }
      if (p.dimsCompact) {
        const c = p.dimsCompact;
        dimsStr += ` <span class="card-dims-framed">(central: ${c.w} W × ${c.h} H cm)</span>`;
      }
    }

    // Framing
    const framingMap = { 'framed': 'Framed', 'unframed': 'Unframed', 'stretched canvas': 'Stretched canvas' };
    const framingStr = p.framed ? framingMap[p.framed] || p.framed : '';

    // Price HTML
    let priceHTML = '';
    if (p.price != null) {
      const hasDiscount = p.originalPrice != null && p.discountPercent > 0;
      priceHTML = `<p class="card-price${hasDiscount ? ' price-block' : ''}">${getProductPriceMarkup(p)}</p>`;
    }

    detailsEl.innerHTML = `
      <h3>${p.name}</h3>
      <div class="card-specs">
        ${dimsStr ? `<p>${dimsStr}</p>` : ''}
        ${p.materials ? `<p>${p.materials}</p>` : ''}
        ${framingStr ? `<p>${framingStr}</p>` : ''}
      </div>
      ${priceHTML}
    `;

    // CTA button (hover, non-sold only)
    const cta = document.createElement('div');
    cta.className = 'card-cta';
    cta.textContent = 'Ver detalles →';
    card.querySelector('.image-container').appendChild(cta);

    // Sold state
    if (p.status === 'sold') {
      card.classList.add('sold');
    }
  });

});

// ── 3. Expose zone globally so piece-modal can read it ────────
// Called by cart-modal.js when zone is confirmed
window.onShippingZoneSelected = function(zone) {
  window.selectedShippingZone = zone;
  // If piece modal is open, refresh its shipping block
  if (typeof PieceModal !== 'undefined' && PieceModal.refreshShipping) {
    PieceModal.refreshShipping(zone);
  }
};
