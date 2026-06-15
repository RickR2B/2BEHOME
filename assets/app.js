/* 2BEHOME prototype — interactiviteit */

// ---- Bestseller productdata (placeholder, design/foto's later) ----
const products = [
  { brand: "2BEHOME",     title: "Aroma Diffuser 500ml met LED-sfeerlicht", now: "34,95", was: "44,95", rating: "4,9", reviews: 412, tag: "best", ph: "ph" },
  { brand: "2BEHEALTHY",  title: "Massagegun Pro — 6 opzetstukken", now: "59,95", was: "89,95", rating: "4,8", reviews: 287, tag: "sale", ph: "ph ph--sand" },
  { brand: "2BEHOME",     title: "Herbruikbare Drogerballen (set van 6)", now: "14,95", was: "", rating: "4,7", reviews: 198, tag: "new", ph: "ph ph--sage" },
  { brand: "2BEFUN",      title: "Nintendo Switch Meeneemtas Premium", now: "24,95", was: "29,95", rating: "4,9", reviews: 156, tag: "best", ph: "ph" },
];

function stars(r){ return '<span class="stars">★★★★★</span>'; }

function productCard(p){
  return `
  <article class="pcard">
    <div class="pcard__media">
      <div class="${p.ph}"><span class="ph__tag">Productfoto</span></div>
      <div class="pcard__tags">${p.tag==='sale'?'<span class="tag tag--sale">Sale</span>':''}${p.tag==='new'?'<span class="tag tag--new">Nieuw</span>':''}${p.tag==='best'?'<span class="tag tag--best">Bestseller</span>':''}</div>
      <button class="pcard__wish" aria-label="Bewaar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9-8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 3.5-9 8-9 8Z"/></svg></button>
      <div class="pcard__quick"><a href="product.html" class="btn btn--ink btn--full">In winkelmand</a></div>
    </div>
    <div class="pcard__body">
      <div class="pcard__brand">${p.brand}</div>
      <a href="product.html" class="pcard__title">${p.title}</a>
      <div class="pcard__rating">${stars(p.rating)} <b>${p.rating}</b> (${p.reviews})</div>
      <div class="pcard__price"><span class="now">€${p.now}</span>${p.was?`<span class="was">€${p.was}</span>`:''}</div>
    </div>
  </article>`;
}

const grid = document.getElementById('bestseller-grid');
if (grid) grid.innerHTML = products.map(productCard).join('');

// also fill collection grid if present
const colGrid = document.getElementById('collection-grid');
if (colGrid) {
  const more = [...products, ...products].slice(0,8);
  colGrid.innerHTML = more.map(productCard).join('');
}

// ---- FAQ accordion ----
document.querySelectorAll('.faq__q').forEach(btn => {
  btn.addEventListener('click', () => btn.closest('.faq__item').classList.toggle('open'));
});

// ---- Mobile drawer ----
const drawer = document.getElementById('drawer');
const burger = document.getElementById('burger');
if (burger) burger.addEventListener('click', () => drawer.classList.add('open'));
if (drawer) drawer.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => drawer.classList.remove('open')));

// ---- PDP: thumbs + qty + sticky buy ----
document.querySelectorAll('.pdp__thumbs .ph').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.pdp__thumbs .ph').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
  });
});
const qtyVal = document.getElementById('qty-val');
if (qtyVal) {
  document.getElementById('qty-dec').addEventListener('click', () => { let v=+qtyVal.textContent; if(v>1) qtyVal.textContent=v-1; });
  document.getElementById('qty-inc').addEventListener('click', () => { qtyVal.textContent=(+qtyVal.textContent)+1; });
}
document.querySelectorAll('.swatch').forEach(s => s.addEventListener('click', () => {
  document.querySelectorAll('.swatch').forEach(x=>x.classList.remove('active')); s.classList.add('active');
}));
const stickyBuy = document.getElementById('sticky-buy');
const buyBtn = document.getElementById('buy-anchor');
if (stickyBuy && buyBtn) {
  const io = new IntersectionObserver(([e]) => stickyBuy.classList.toggle('show', !e.isIntersecting), {threshold:0});
  io.observe(buyBtn);
}
