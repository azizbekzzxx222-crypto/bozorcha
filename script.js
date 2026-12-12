'use strict';
/* Mahsulotlar: nom | tur | narx (so‘m) | eski narx | reyting | sharhlar | rang
   Narxlar NAMUNAVIY (demo). */
const RAW = `Smartfon Galaxy A15 128GB|phone|2290000|2790000|4.7|1280|#2a3a5c
Smartfon Redmi 13C 256GB|phone|1790000|2190000|4.6|3410|#1f1f24
Smartfon iPhone 13 128GB|phone|6490000|7290000|4.9|890|#c5c8cf
Smartfon Realme C55|phone|1990000|2490000|4.5|760|#0e7c66
Noutbuk Lenovo IdeaPad 15|laptop|5490000|6290000|4.6|420|#9aa0a8
Noutbuk HP 255 G9|laptop|4690000|5290000|4.4|310|#4a4f57
Noutbuk ASUS VivoBook 14|laptop|5890000|6790000|4.7|265|#2c3e63
Noutbuk Acer Aspire 3|laptop|4990000|5690000|4.5|198|#7a7f87
Simsiz quloqchin TWS Pro|headphones|189000|349000|4.3|5200|#e8e8e8
Quloqchin JBL Tune 520BT|headphones|399000|549000|4.8|2100|#1c1c1c
Gaming quloqchin RGB|headphones|259000|399000|4.4|1500|#7000ff
Quloqchin Sony WH-CH520|headphones|529000|690000|4.7|980|#3b6fd8
Smart soat Watch 9|watch|299000|499000|4.4|3300|#222222
Smart soat Band 8|watch|349000|449000|4.7|4100|#d93f3f
Fitnes bilakuzuk M8|watch|99000|179000|4.1|6200|#17a2b8
Smart soat Bip 5|watch|599000|790000|4.6|740|#2f855a
Televizor 43" Full HD Smart|tv|3190000|3790000|4.6|610|#111111
Televizor 50" 4K UHD|tv|4590000|5390000|4.7|450|#111111
Televizor 32" HD|tv|1790000|2190000|4.4|1320|#111111
Televizor 55" QLED|tv|6290000|7490000|4.8|220|#111111
Erkaklar futbolkasi (paxta)|shirt|79000|129000|4.5|8900|#3b82f6
Ayollar ko‘ylagi|shirt|159000|249000|4.6|2300|#e5568c
Polo futbolka|shirt|99000|159000|4.4|4500|#16a34a
Bolalar futbolkasi|shirt|59000|99000|4.5|3800|#f59e0b
Erkaklar krossovkasi|sneaker|289000|459000|4.5|3200|#d1d5db
Ayollar krossovkasi|sneaker|259000|399000|4.6|2700|#f472b6
Sport krossovka Run|sneaker|349000|520000|4.7|1900|#ef4444
Yozgi shippak|sneaker|129000|199000|4.3|5100|#0ea5e9
Sumka-ryukzak 25L|bag|169000|279000|4.6|3600|#374151
Ayollar sumkasi|bag|219000|349000|4.5|1700|#b45309
Sayohat sumkasi|bag|249000|389000|4.4|980|#1e3a8a
Maktab ryukzagi|bag|189000|299000|4.7|2900|#7c3aed
Qozon 5L (cho‘yan)|pot|349000|499000|4.7|1450|#444444
Kastryulya to‘plami 6 dona|pot|399000|590000|4.6|1120|#9ca3af
Choynak 2L zanglamas|pot|129000|199000|4.5|2200|#cbd5e1
Tova 28 sm|pot|159000|239000|4.6|3100|#2b2b2b
Stol lampasi LED|lamp|99000|159000|4.5|2600|#fbbf24
Torsher lampa|lamp|249000|379000|4.4|640|#f97316
Tungi chiroq|lamp|59000|99000|4.3|3300|#a78bfa
LED gulchambar|lamp|89000|149000|4.4|1900|#34d399
Yuz kremi namlovchi 50 ml|bottle|79000|129000|4.6|5400|#f9a8d4
Shampun 400 ml|bottle|59000|89000|4.5|7200|#60a5fa
Atir (parfyum) 50 ml|bottle|299000|449000|4.7|1300|#a855f7
Dush geli 250 ml|bottle|45000|69000|4.4|6100|#34d399
‘O‘tkan kunlar’ romani|book|55000|75000|4.9|2100|#b91c1c
‘Mehrobdan chayon’ romani|book|48000|68000|4.8|1600|#1d4ed8
Ingliz tili grammatikasi|book|69000|99000|4.6|2800|#059669
Daftarlar to‘plami (10 dona)|book|39000|59000|4.5|4300|#f59e0b`;

const CATS = {
  all: ['Hammasi'], elektronika: ['Elektronika', ['phone', 'laptop', 'headphones', 'watch', 'tv']],
  kiyim: ['Kiyim va poyabzal', ['shirt', 'sneaker', 'bag']], uy: ['Uy uchun', ['pot', 'lamp']],
  gozallik: ['Go‘zallik', ['bottle']], kitob: ['Kitoblar', ['book']]
};
const PRODUCTS = RAW.split('\n').map((l, i) => {
  const [name, type, price, old, rate, rev, color] = l.split('|');
  return { id: i + 1, name, type, price: +price, old: +old, rate: +rate, rev: +rev, color, disc: Math.round((1 - price / old) * 100) };
});

/* ========== RASM (SVG) — har bir mahsulot uchun turiga mos rasm ========== */
const shade = (hex, k) => '#' + hex.slice(1).match(/../g).map(h => Math.max(0, Math.min(255, Math.round(parseInt(h, 16) * k))).toString(16).padStart(2, '0')).join('');
const ART = {
  phone: c => `<rect x="68" y="26" width="64" height="148" rx="12" fill="${c}"/><rect x="74" y="36" width="52" height="124" rx="6" fill="#0d1b2a"/><rect x="74" y="36" width="52" height="124" rx="6" fill="url(#sh)" opacity=".5"/><circle cx="100" cy="44" r="2.5" fill="#444"/>`,
  laptop: c => `<rect x="42" y="50" width="116" height="78" rx="6" fill="${shade(c, .6)}"/><rect x="48" y="56" width="104" height="66" rx="3" fill="#0d1b2a"/><rect x="48" y="56" width="104" height="66" fill="url(#sh)" opacity=".5"/><path d="M26 134h148l-10 14H36z" fill="${c}"/>`,
  headphones: c => `<path d="M48 112V98a52 52 0 0 1 104 0v14" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><rect x="38" y="104" width="26" height="46" rx="12" fill="${c}"/><rect x="136" y="104" width="26" height="46" rx="12" fill="${c}"/><rect x="44" y="114" width="10" height="26" rx="5" fill="${shade(c, .6)}"/><rect x="146" y="114" width="10" height="26" rx="5" fill="${shade(c, .6)}"/>`,
  watch: c => `<rect x="82" y="22" width="36" height="156" rx="10" fill="${c}"/><rect x="62" y="64" width="76" height="76" rx="18" fill="${shade(c, .55)}"/><rect x="68" y="70" width="64" height="64" rx="14" fill="#0d1b2a"/><path d="M100 84v18l12 8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="138" y="94" width="5" height="16" rx="2" fill="${shade(c, .55)}"/>`,
  tv: c => `<rect x="22" y="44" width="156" height="98" rx="6" fill="${c}"/><rect x="28" y="50" width="144" height="86" fill="#102a43"/><path d="M28 50h144L28 136z" fill="#fff" opacity=".08"/><path d="M88 142h24l8 18H80z" fill="#444"/><rect x="66" y="160" width="68" height="6" rx="3" fill="#555"/>`,
  shirt: c => `<path d="M70 36l30 12 30-12 42 26-18 30-17-9v90H63V83L46 92 28 62z" fill="${c}"/><path d="M82 38q18 20 36 0" fill="none" stroke="${shade(c, .65)}" stroke-width="5"/>`,
  sneaker: c => `<path d="M26 128V92q34-4 48-24l22 10q22 12 52 18 28 6 28 32z" fill="${c}"/><path d="M26 128V108q22-2 40-14" fill="none" stroke="${shade(c, .7)}" stroke-width="4"/><path d="M82 82l8 12M96 88l8 12M110 94l8 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="22" y="128" width="160" height="16" rx="8" fill="#f5f5f5" stroke="#bbb"/>`,
  bag: c => `<path d="M72 70V56a28 28 0 0 1 56 0v14" fill="none" stroke="${shade(c, .6)}" stroke-width="9"/><rect x="42" y="68" width="116" height="100" rx="16" fill="${c}"/><rect x="62" y="106" width="76" height="40" rx="8" fill="${shade(c, .75)}"/><path d="M42 98h116" stroke="${shade(c, .6)}" stroke-width="3"/>`,
  pot: c => `<path d="M48 88h104v52a22 22 0 0 1-22 22H70a22 22 0 0 1-22-22z" fill="${c}"/><rect x="44" y="76" width="112" height="16" rx="8" fill="${shade(c, 1.2)}"/><rect x="92" y="62" width="16" height="14" rx="6" fill="#222"/><rect x="26" y="100" width="22" height="9" rx="4" fill="#222"/><rect x="152" y="100" width="22" height="9" rx="4" fill="#222"/>`,
  lamp: c => `<path d="M64 30h72l22 62H42z" fill="${c}"/><path d="M64 30h72l22 62H42z" fill="url(#sh)" opacity=".4"/><rect x="96" y="92" width="8" height="64" fill="#555"/><ellipse cx="100" cy="162" rx="36" ry="8" fill="#444"/>`,
  bottle: c => `<rect x="88" y="26" width="24" height="22" rx="5" fill="#222"/><rect x="92" y="46" width="16" height="16" fill="#ccc"/><rect x="62" y="60" width="76" height="112" rx="18" fill="${c}"/><rect x="72" y="92" width="56" height="48" rx="6" fill="#fff" opacity=".85"/><path d="M80 108h40M80 120h28" stroke="${shade(c, .6)}" stroke-width="4" stroke-linecap="round"/>`,
  book: c => `<rect x="48" y="28" width="104" height="144" rx="6" fill="${c}"/><rect x="48" y="28" width="12" height="144" rx="4" fill="${shade(c, .6)}"/><rect x="72" y="52" width="66" height="34" rx="4" fill="#fff" opacity=".9"/><path d="M76 106h58M76 120h58M76 134h38" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`
};
function art(p) {
  const bg = shade(p.color, 1) ;
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.name}"><defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <rect width="200" height="200" fill="${bg}" opacity=".13"/><circle cx="100" cy="100" r="82" fill="#fff" opacity=".65"/>${ART[p.type](p.color)}</svg>`;
}

/* ========== HAQIQIY FOTO ==========
   1) Internetdan: PHOTO_URLS ichiga mahsulot raqami va rasm havolasini yozing, masalan {1:'https://.../a15.jpg'}
   2) Yoki fayldan: images/1.jpg, images/2.jpg ... (raqam = mahsulot tartib raqami)
   Rasm topilmasa avtomatik chizilgan SVG ko‘rinadi. */
const PHOTO_URLS = {};
const photo = (p, h) => `<img src="${PHOTO_URLS[p.id] || 'images/' + p.id + '.jpg'}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:${h || '100%'};object-fit:cover;display:block" onerror="this.outerHTML=art(get(${p.id}))">`;

/* ========== HOLAT ========== */
const $ = s => document.querySelector(s);
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let cart = store.get('uz_cart', {}), favs = store.get('uz_favs', []);
const S = { cat: 'all', q: '', sort: 'pop', onlyFav: false };
const fmt = n => n.toLocaleString('en-US').replace(/,/g, ' ') + ' so‘m';
const get = id => PRODUCTS[id - 1];
let tt; const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('show'), 2200); };

/* ========== KATALOG ========== */
function list() {
  const q = S.q.trim().toLowerCase(), types = CATS[S.cat][1];
  let r = PRODUCTS.filter(p => (!types || types.includes(p.type)) && (!q || p.name.toLowerCase().includes(q)) && (!S.onlyFav || favs.includes(p.id)));
  const by = { pop: (a, b) => b.rev - a.rev, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price, disc: (a, b) => b.disc - a.disc };
  return r.sort(by[S.sort]);
}
function card(p) {
  const on = favs.includes(p.id);
  return `<article class="card"><span class="disc">-${p.disc}%</span><button class="hrt ${on ? 'on' : ''}" data-fav="${p.id}" aria-label="Sevimli">${on ? '♥' : '♡'}</button>
  <button class="pic" data-open="${p.id}" aria-label="${p.name}">${photo(p)}</button>
  <div class="cb"><div class="nm">${p.name}</div><div class="rt"><b>★ ${p.rate}</b> (${p.rev.toLocaleString('en-US').replace(/,/g, ' ')} sharh)</div>
  <div class="old">${fmt(p.old)}</div><div class="pr">${fmt(p.price)}</div>
  <div class="inst">${fmt(Math.round(p.price / 12 / 1000) * 1000)} × 12 oy</div>
  <button class="add" data-add="${p.id}">Savatga</button></div></article>`;
}
function render() {
  const r = list();
  $('#grid').innerHTML = r.map(card).join('') || '<p class="empty">Hech narsa topilmadi. Boshqa so‘z yoki bo‘limni sinab ko‘ring.</p>';
  $('#count').textContent = (S.onlyFav ? 'Sevimlilar: ' : 'Topildi: ') + r.length;
  $('#favN').textContent = favs.length;
  $('#favBtn').style.background = S.onlyFav ? '#efe5ff' : '';
}
$('#chips').innerHTML = Object.entries(CATS).map(([k, v]) => `<button class="chip ${k === 'all' ? 'on' : ''}" data-cat="${k}">${v[0]}</button>`).join('');

/* ========== SAVAT ========== */
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((s, [id, n]) => s + get(+id).price * n, 0);
function saveCart() { store.set('uz_cart', cart); renderCart(); }
function renderCart() {
  const ids = Object.keys(cart);
  $('#cartN').textContent = cartCount();
  $('#items').innerHTML = ids.length ? ids.map(id => { const p = get(+id), n = cart[id];
    return `<div class="it">${art(p)}<div><div>${p.name}</div><small>${fmt(p.price)}</small>
    <div class="qty"><button data-dec="${id}" aria-label="Kamaytirish">−</button><span>${n}</span><button data-inc="${id}" aria-label="Ko‘paytirish">+</button></div></div>
    <button class="rm" data-rm="${id}" aria-label="O‘chirish">🗑</button></div>`; }).join('') : '<p class="empty">Savat bo‘sh. Mahsulot qo‘shing!</p>';
  $('#total').textContent = fmt(cartTotal());
  $('#checkout').disabled = !ids.length;
}
function openCart(o) { $('#drawer').classList.toggle('open', o); $('#shade').classList.toggle('on', o); }

/* ========== MODAL ========== */
const modal = $('#modal'), box = $('#box');
function openModal(h) { box.innerHTML = `<button class="x" data-close aria-label="Yopish">×</button>${h}`; modal.classList.add('open'); }
const closeModal = () => modal.classList.remove('open');
function detail(id) {
  const p = get(id);
  openModal(`<div class="dsvg">${photo(p,'280px')}</div><h3>${p.name}</h3><div class="rt"><b>★ ${p.rate}</b> (${p.rev} sharh)</div>
  <div class="old">${fmt(p.old)} · -${p.disc}%</div><div class="pr" style="font-size:1.4rem">${fmt(p.price)}</div>
  <p class="rt" style="margin:8px 0">Bepul yetkazib berish (namuna). Muddatli to‘lov: ${fmt(Math.round(p.price / 12 / 1000) * 1000)} × 12 oy.</p>
  <button class="add" style="width:100%" data-add="${p.id}" data-closeafter>Savatga qo‘shish</button>`);
}
function checkout() {
  openModal(`<h3>Buyurtma berish</h3><p class="rt">Jami: <b>${fmt(cartTotal())}</b> (${cartCount()} ta mahsulot)</p>
  <form id="coForm" novalidate><input id="cName" placeholder="Ismingiz" autocomplete="name"><input id="cPhone" type="tel" placeholder="Telefon (+998...)" autocomplete="tel">
  <textarea id="cAddr" rows="2" placeholder="Yetkazib berish manzili"></textarea><div class="err" id="cErr"></div><button class="buy">Buyurtmani tasdiqlash</button></form>`);
  $('#coForm').onsubmit = e => {
    e.preventDefault();
    const n = $('#cName').value.trim(), ph = $('#cPhone').value, a = $('#cAddr').value.trim();
    const err = n.length < 2 ? 'Ismni kiriting.' : ph.replace(/\D/g, '').length < 9 ? 'Telefon raqam noto‘g‘ri.' : a.length < 5 ? 'Manzilni kiriting.' : '';
    if (err) { $('#cErr').textContent = err; return; }
    const orders = store.get('uz_orders', []);
    orders.push({ name: n, phone: ph, addr: a, total: cartTotal(), items: { ...cart }, date: new Date().toISOString() });
    store.set('uz_orders', orders); cart = {}; saveCart(); closeModal(); openCart(false); toast('Buyurtma qabul qilindi! ✅');
  };
}

/* ========== HODISALAR ========== */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cat],[data-fav],[data-add],[data-open],[data-inc],[data-dec],[data-rm],[data-close]');
  if (e.target === modal) closeModal();
  if (!b) return;
  const d = b.dataset;
  if (d.cat) { S.cat = d.cat; S.onlyFav = false; document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.cat === d.cat)); render(); }
  else if (d.fav) { const id = +d.fav; favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]; store.set('uz_favs', favs); render(); }
  else if (d.add) { const id = +d.add; cart[id] = (cart[id] || 0) + 1; saveCart(); toast('Savatga qo‘shildi'); if ('closeafter' in d) closeModal(); }
  else if (d.open) detail(+d.open);
  else if (d.inc) { cart[d.inc]++; saveCart(); }
  else if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; saveCart(); }
  else if (d.rm) { delete cart[d.rm]; saveCart(); }
  else if ('close' in d) closeModal();
});
$('#searchForm').onsubmit = e => { e.preventDefault(); S.q = $('#q').value; render(); };
$('#q').oninput = e => { S.q = e.target.value; render(); };
$('#sort').onchange = e => { S.sort = e.target.value; render(); };
$('#favBtn').onclick = () => { S.onlyFav = !S.onlyFav; render(); };
$('#logo').onclick = e => { e.preventDefault(); Object.assign(S, { cat: 'all', q: '', onlyFav: false, sort: 'pop' }); $('#q').value = ''; $('#sort').value = 'pop'; document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.cat === 'all')); render(); };
$('#cartBtn').onclick = () => openCart(true);
$('#closeCart').onclick = $('#shade').onclick = () => openCart(false);
$('#checkout').onclick = checkout;
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); openCart(false); } });

// Savatdagi mavjud bo‘lmagan mahsulotlarni tozalash
Object.keys(cart).forEach(id => { if (!PRODUCTS[id - 1]) delete cart[id]; });
render(); renderCart();
