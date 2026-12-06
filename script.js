/* ============ SETTINGS: edit these ============ */
const CONFIG = {
  PAYSTACK_PUBLIC_KEY: 'pk_test_REPLACE_WITH_YOUR_PUBLIC_KEY', // from dashboard.paystack.com > Settings > API Keys
  WHATSAPP: '2347031326953',                                   // country code + number, no + or spaces
  CURRENCY: 'NGN',
  SHIPPING: { delta: 2500, ng: 4500, intl: 0 }                 // intl shipping is confirmed on WhatsApp
};

/* ============ PRODUCTS: edit, add, remove ============
   img: put your photos in /images and use the file name. Missing photos show a grey placeholder. */
const PRODUCTS = [
  { id:'o1', cat:'outfits', tag:'Best Seller', name:'Yellow Bomber Set', price:85000, img:'images/outfit-yellow.jpg',
    desc:'Yellow bomber jacket, white distressed jeans, chain and belt. Matching cap and yellow sneakers available.', sizes:['S','M','L','XL'] },
  { id:'o2', cat:'outfits', tag:'New', name:'Pink Pattern Fit', price:72000, img:'images/outfit-pink.jpg',
    desc:'Pink patterned top with jewelled cap and white trousers. A full look for events and weekends.', sizes:['S','M','L','XL'] },
  { id:'o3', cat:'outfits', tag:'New', name:'Blue Check Shirt Set', price:55000, img:'images/outfit-blue.jpg',
    desc:'Short sleeve blue check shirt with matching shorts. Light, crisp and easy to wear.', sizes:['S','M','L','XL'] },
  { id:'o4', cat:'outfits', tag:'Limited', name:'Black Luxe Set', price:98000, img:'images/outfit-black.jpg',
    desc:'All black tailored set with a clean silhouette. Limited quantity per drop.', sizes:['M','L','XL'] },
  { id:'s1', cat:'sneakers', tag:'Best Seller', name:'Yellow Low Sneakers', price:65000, img:'images/sneaker-yellow.jpg',
    desc:'Statement yellow sneakers with laced detail. Pair with the Yellow Bomber Set.', sizes:['41','42','43','44','45'] },
  { id:'s2', cat:'sneakers', tag:'New', name:'Blue Runner Sneakers', price:58000, img:'images/sneaker-blue.jpg',
    desc:'Bright blue runners with a cushioned sole for all-day wear.', sizes:['41','42','43','44','45'] },
  { id:'s3', cat:'sneakers', tag:'Everyday', name:'White Court Sneakers', price:48000, img:'images/sneaker-white.jpg',
    desc:'Clean white court sneakers that go with everything in your wardrobe.', sizes:['41','42','43','44','45'] },
  { id:'c1', cat:'caps', tag:'Everyday', name:'Green Fitted Cap', price:15000, img:'images/cap-green.jpg',
    desc:'Dark green fitted cap with embroidered front. Adjustable strap.', sizes:['One size'] },
  { id:'c2', cat:'caps', tag:'Limited', name:'Jewelled Cap', price:28000, img:'images/cap-jewel.jpg',
    desc:'Hand finished cap with crystal detail. Made to stand out.', sizes:['One size'] },
  { id:'a1', cat:'accessories', tag:'Everyday', name:'Gold Link Chain', price:18000, img:'images/chain.jpg',
    desc:'Layered link chain that hangs from the belt loop or around the neck.', sizes:['One size'] },
  { id:'a2', cat:'accessories', tag:'New', name:'Studded Belt', price:22000, img:'images/belt.jpg',
    desc:'Black studded belt with a strong buckle. Adjustable fit.', sizes:['30–34','36–40'] },
  { id:'a3', cat:'accessories', tag:'Everyday', name:'Silver Wears Tote', price:12000, img:'images/tote.jpg',
    desc:'Carry your day in a sturdy canvas tote with the Silver Wears mark.', sizes:['One size'] }
];

/* ============ helpers ============ */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const naira = n => '₦' + Number(n).toLocaleString('en-NG');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ART = {
  jacket:'<path d="M128 138L172 118Q200 142 228 118L272 138L334 256L298 278L276 230V410H124V230L102 278L66 256Z"/><path d="M172 118L200 160L228 118" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><path d="M200 160V410" stroke="#fff" stroke-opacity=".4" stroke-width="3"/><path d="M150 300Q175 330 200 300M250 300Q225 330 200 300" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>',
  shirt:'<path d="M134 132L180 114Q200 138 220 114L266 132L324 204L288 240L270 210V396H130V210L112 240L76 204Z"/><path d="M180 114L200 170L220 114" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><path d="M200 170V396" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-dasharray="2 14" stroke-linecap="round"/>',
  sneaker:'<path d="M56 318Q64 262 128 258L178 292Q238 300 302 312Q356 324 350 358V380H56Z"/><rect x="56" y="366" width="294" height="22" rx="11" fill="#fff" fill-opacity=".85"/><path d="M130 262L150 296M152 272L172 304M174 284L192 312" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>',
  cap:'<path d="M96 300Q100 188 200 184Q300 188 304 300Z"/><path d="M92 302Q200 286 308 302Q372 312 392 338Q250 322 92 334Z" fill-opacity=".8"/><circle cx="200" cy="190" r="7"/><path d="M200 200V296" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>',
  chain:'<g fill="none" stroke="currentColor" stroke-width="9">'+Array.from({length:13},(_,i)=>{const t=i/12,x=70+t*260,y=170+Math.sin(t*Math.PI)*180;return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="19" ry="11" transform="rotate(${(i%2?40:-40)+(t-.5)*90} ${x.toFixed(0)} ${y.toFixed(0)})"/>`}).join('')+'</g>',
  belt:'<rect x="40" y="226" width="320" height="44" rx="4"/><rect x="170" y="214" width="62" height="68" rx="6" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="7"/>'+Array.from({length:9},(_,i)=>`<circle cx="${60+i*34}" cy="248" r="4" fill="#fff" fill-opacity=".55"/>`).join(''),
  bag:'<path d="M110 190H290L316 410H84Z"/><path d="M150 190V150Q150 100 200 100Q250 100 250 150V190" fill="none" stroke="currentColor" stroke-width="10"/><text x="200" y="320" text-anchor="middle" font-family="Impact,Arial Narrow,sans-serif" font-size="38" fill="#fff" fill-opacity=".8">SW</text>',
  figure:'<circle cx="200" cy="120" r="34"/><path d="M200 156L140 176Q92 200 84 300L70 500H330L316 300Q308 200 260 176Z"/><path d="M200 156V500" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>',
  store:'<rect x="30" y="170" width="340" height="8" rx="4"/><path d="M60 180V460M340 180V460" stroke="currentColor" stroke-width="8"/>'+Array.from({length:7},(_,i)=>`<path d="M${74+i*42} 178l-14 40h28z M${74+i*42} 200v150" stroke="currentColor" stroke-width="5" fill="currentColor" fill-opacity=".5"/>`).join('')
};
function kindOf(p){
  if (p.cat==='sneakers') return 'sneaker'; if (p.cat==='caps') return 'cap';
  if (p.cat==='outfits') return /shirt/i.test(p.name)?'shirt':'jacket';
  return /chain/i.test(p.name)?'chain':/belt/i.test(p.name)?'belt':'bag';
}
function placeholder(label, kind){
  kind = ART[kind] ? kind : 'figure';
  const dark = kind==='figure' || kind==='store';
  const bg = dark ? ['#3a3a3a','#080808'] : ['#e8e8e4','#b4b4b0'];
  const fg = dark ? '#d9d9d5' : '#0c0c0c';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500' preserveAspectRatio='xMidYMid slice'>
<defs><radialGradient id='g' cx='.5' cy='.3' r='.9'><stop offset='0' stop-color='${bg[0]}'/><stop offset='1' stop-color='${bg[1]}'/></radialGradient>
<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .22 0'/></filter>
<filter id='s'><feGaussianBlur stdDeviation='9'/></filter></defs>
<rect width='400' height='500' fill='url(#g)'/>
<g color='${fg}' fill='${fg}' transform='translate(0 8)'><g filter='url(#s)' opacity='.25' transform='translate(10 18)'>${ART[kind]}</g>${ART[kind]}</g>
<rect width='400' height='500' filter='url(#n)'/>
<text x='20' y='478' font-family='Impact,Arial Narrow,sans-serif' font-size='22' letter-spacing='2' fill='${dark?'#fff':'#000'}' fill-opacity='.55'>SILVER WEARS</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
function armImages(root=document){
  $$('img', root).forEach(img => {
    if (img.dataset.armed) return; img.dataset.armed = 1;
    const fb = () => { img.src = placeholder(img.dataset.ph || 'SILVER', img.dataset.kind); };
    img.addEventListener('error', fb, { once:true });
    if (img.complete && img.naturalWidth === 0) fb();
  });
}

/* ============ cart ============ */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('sw_cart') || '[]'); } catch(e){ cart = []; }
const save = () => { try { localStorage.setItem('sw_cart', JSON.stringify(cart)); } catch(e){} };
const find = id => PRODUCTS.find(p => p.id === id);
const subtotal = () => cart.reduce((s,i) => s + find(i.id).price * i.qty, 0);
const count = () => cart.reduce((s,i) => s + i.qty, 0);

/* ============ panels ============ */
const overlay = $('#overlay');
let openPanel = null;
function show(el){
  hideAll(true);
  el.classList.add('open'); el.setAttribute('aria-hidden','false');
  overlay.classList.add('on'); document.body.classList.add('lock'); openPanel = el;
}
function hideAll(keepOverlay){
  ['#sheet','#drawer','#checkout'].forEach(s => { const e=$(s); e.classList.remove('open'); e.setAttribute('aria-hidden','true'); });
  if (!keepOverlay){ overlay.classList.remove('on'); document.body.classList.remove('lock'); }
  openPanel = null;
}
overlay.addEventListener('click', () => hideAll());
$$('[data-close]').forEach(b => b.addEventListener('click', () => hideAll()));
document.addEventListener('keydown', e => { if (e.key === 'Escape'){ hideAll(); closeMenu(); } });

/* ============ menu ============ */
const menu = $('#menu'), menuBtn = $('#menuBtn');
function closeMenu(){ menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); menuBtn.setAttribute('aria-expanded','false'); document.body.classList.remove('lock'); }
menuBtn.addEventListener('click', () => {
  const o = menu.classList.toggle('open');
  menu.setAttribute('aria-hidden', String(!o)); menuBtn.setAttribute('aria-expanded', String(o));
  document.body.classList.toggle('lock', o);
});
$$('#menu a').forEach(a => a.addEventListener('click', closeMenu));

/* ============ shop grid ============ */
let currentCat = 'all';
function renderGrid(){
  const list = PRODUCTS.filter(p => currentCat === 'all' || p.cat === currentCat);
  $('#grid').innerHTML = list.map((p,i) => `
    <button class="card" data-id="${p.id}" style="animation-delay:${i*50}ms" aria-label="${esc(p.name)}, ${naira(p.price)}">
      <div class="card-img"><img data-kind="${kindOf(p)}" data-ph="${esc(p.name.split(' ')[0])}" src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"><span class="tag">${esc(p.tag)}</span></div>
      <div class="card-meta"><b>${esc(p.name)}</b><span>${naira(p.price)}</span></div>
    </button>`).join('');
  armImages($('#grid'));
  $$('.card').forEach(c => c.addEventListener('click', () => openProduct(c.dataset.id)));
}
['all','outfits','sneakers','caps','accessories'].forEach(c => {
  const n = c === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c).length;
  $('#n-'+c).textContent = n;
});
$$('#tabs button').forEach(b => b.addEventListener('click', () => {
  $$('#tabs button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  currentCat = b.dataset.cat; renderGrid();
}));

/* ============ product sheet ============ */
function openProduct(id){
  const p = find(id); let size = p.sizes.length === 1 ? p.sizes[0] : null; let qty = 1;
  const body = $('#sheetBody');
  body.innerHTML = `
    <div class="sheet-img"><img data-kind="${kindOf(p)}" data-ph="${esc(p.name.split(' ')[0])}" src="${esc(p.img)}" alt="${esc(p.name)}"></div>
    <div class="sheet-info">
      <div><h3>${esc(p.name)}</h3><p class="price">${naira(p.price)}</p></div>
      <p class="desc">${esc(p.desc)}</p>
      <div class="field">Size<div class="sizes">${p.sizes.map(s => `<button type="button" data-s="${esc(s)}" class="${s===size?'on':''}">${esc(s)}</button>`).join('')}</div></div>
      <div class="field">Quantity<div class="qty"><button type="button" id="qm" aria-label="Less">−</button><span id="qv">1</span><button type="button" id="qp" aria-label="More">+</button></div></div>
      <p class="err" id="pErr" role="alert"></p>
      <button class="btn btn-dark" id="addBtn">Add to cart</button>
    </div>`;
  armImages(body);
  $$('.sizes button', body).forEach(b => b.addEventListener('click', () => {
    size = b.dataset.s; $$('.sizes button', body).forEach(x => x.classList.toggle('on', x === b)); $('#pErr').textContent = '';
  }));
  $('#qm').onclick = () => { qty = Math.max(1, qty-1); $('#qv').textContent = qty; };
  $('#qp').onclick = () => { qty = Math.min(10, qty+1); $('#qv').textContent = qty; };
  $('#addBtn').onclick = () => {
    if (!size){ $('#pErr').textContent = 'Choose a size to continue.'; return; }
    const ex = cart.find(i => i.id === id && i.size === size);
    ex ? ex.qty += qty : cart.push({ id, size, qty });
    save(); renderCart(); show($('#drawer'));
  };
  $('#sheet').scrollTop = 0; show($('#sheet'));
}

/* ============ cart drawer ============ */
function renderCart(){
  $('#cartCount').textContent = count();
  const box = $('#cartItems'), foot = $('#cartFoot');
  if (!cart.length){
    box.innerHTML = '<p class="empty">Your cart is empty. Pick an outfit to get started.</p>'; foot.innerHTML = ''; return;
  }
  box.innerHTML = cart.map((i,idx) => { const p = find(i.id); return `
    <div class="line"><img data-kind="${kindOf(p)}" data-ph="${esc(p.name.split(' ')[0])}" src="${esc(p.img)}" alt="">
      <div><h4>${esc(p.name)}</h4><p>Size ${esc(i.size)} · ${naira(p.price)}</p>
        <div class="line-row"><div class="qty"><button data-a="m" data-i="${idx}" aria-label="Less">−</button><span>${i.qty}</span><button data-a="p" data-i="${idx}" aria-label="More">+</button></div>
        <button class="rm" data-a="r" data-i="${idx}">Remove</button></div></div></div>`; }).join('');
  armImages(box);
  foot.innerHTML = `<div class="tot"><span>Subtotal</span><b>${naira(subtotal())}</b></div><p class="fine">Delivery is added at checkout.</p><button class="btn btn-dark" id="toCheckout">Checkout</button>`;
  $('#toCheckout').onclick = openCheckout;
}
$('#cartItems').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const i = +b.dataset.i;
  if (b.dataset.a === 'p') cart[i].qty = Math.min(10, cart[i].qty+1);
  if (b.dataset.a === 'm') cart[i].qty = Math.max(1, cart[i].qty-1);
  if (b.dataset.a === 'r') cart.splice(i,1);
  save(); renderCart();
});
$('#openCart').addEventListener('click', () => { renderCart(); show($('#drawer')); });

/* ============ checkout + paystack ============ */
const form = $('#coForm');
const shipFee = () => CONFIG.SHIPPING[$('#region').value] || 0;
function renderSum(){
  const r = $('#region').value, fee = shipFee();
  $('#sum').innerHTML = `
    <div><span>Subtotal</span><span>${naira(subtotal())}</span></div>
    <div><span>Delivery</span><span>${r === 'intl' ? 'Confirmed on WhatsApp' : naira(fee)}</span></div>
    <div class="grand"><span>Total today</span><span>${naira(subtotal() + fee)}</span></div>`;
}
$('#region').addEventListener('change', renderSum);
function openCheckout(){ $('#coErr').textContent=''; renderSum(); show($('#checkout')); }

function orderLines(){
  return cart.map(i => { const p = find(i.id); return `${i.qty} x ${p.name} (size ${i.size}) - ${naira(p.price*i.qty)}`; }).join('\n');
}
function waLink(text){ return `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(text)}`; }

form.addEventListener('submit', e => {
  e.preventDefault();
  const err = $('#coErr'); err.textContent = '';
  const d = Object.fromEntries(new FormData(form));
  if (!cart.length){ err.textContent = 'Your cart is empty.'; return; }
  if (!d.name.trim() || !d.address.trim()){ err.textContent = 'Add your name and delivery address.'; return; }
  if (!/^\S+@\S+\.\S+$/.test(d.email)){ err.textContent = 'Enter a valid email address for your receipt.'; return; }
  if (d.phone.replace(/\D/g,'').length < 10){ err.textContent = 'Enter a phone number with at least 10 digits.'; return; }
  if (typeof PaystackPop === 'undefined'){ err.textContent = 'Payment could not load. Check your connection and try again.'; return; }
  if (CONFIG.PAYSTACK_PUBLIC_KEY.includes('REPLACE')){ err.textContent = 'Store owner: add your Paystack public key in script.js.'; return; }

  const total = subtotal() + shipFee();
  const ref = 'SW' + Date.now();
  const summary = orderLines();
  const handler = PaystackPop.setup({
    key: CONFIG.PAYSTACK_PUBLIC_KEY,
    email: d.email.trim(),
    amount: Math.round(total * 100),            // kobo
    currency: CONFIG.CURRENCY,
    ref,
    metadata: { custom_fields: [
      { display_name:'Name', variable_name:'name', value:d.name },
      { display_name:'Phone', variable_name:'phone', value:d.phone },
      { display_name:'Region', variable_name:'region', value:d.region },
      { display_name:'Address', variable_name:'address', value:d.address },
      { display_name:'Items', variable_name:'items', value:summary }
    ]},
    callback: function(res){ finish(res.reference || ref, d, summary, total); },
    onClose: function(){ err.textContent = 'Payment window closed. Your cart is saved.'; }
  });
  handler.openIframe();
});

function finish(ref, d, summary, total){
  // Optional server check (see api/verify.js). Only an explicit failure blocks the confirmation.
  fetch('/api/verify?reference=' + encodeURIComponent(ref)).then(r => r.json()).then(v => {
    if (v && v.verified === false) $('#doneMsg').textContent = 'We could not confirm this payment yet. Send us your reference ' + ref + ' on WhatsApp.';
  }).catch(() => {});
  const intl = d.region === 'intl';
  const msg = `Hello Silver Wears, I just paid.\nRef: ${ref}\nName: ${d.name}\nPhone: ${d.phone}\nAddress: ${d.address}\n\n${summary}\n\nTotal paid: ${naira(total)}${intl ? '\nPlease confirm my shipping cost.' : ''}`;
  $('#doneMsg').textContent = `Thank you, ${d.name.split(' ')[0]}. Payment of ${naira(total)} received (ref ${ref}). ` + (intl ? 'We will confirm your shipping cost on WhatsApp.' : 'We will contact you to confirm delivery.');
  $('#doneWa').href = waLink(msg);
  cart = []; save(); renderCart(); form.reset(); hideAll();
  const done = $('#done'); done.classList.add('open'); done.setAttribute('aria-hidden','false'); document.body.classList.add('lock');
}
$('#doneClose').addEventListener('click', () => { const d=$('#done'); d.classList.remove('open'); d.setAttribute('aria-hidden','true'); document.body.classList.remove('lock'); });

/* ============ init ============ */
$('#waLink').href = waLink('Hello Silver Wears, I want to place an order.');
$('#waDrop').href = waLink('Hello Silver Wears, please tell me when the next drop is ready.');
$('#yr').textContent = new Date().getFullYear();
armImages(); renderGrid(); renderCart();

// one calm reveal for the main sections
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.12 }) : null;
$$('.shop-head, .story-text, .delivery h2, .countries li, .visit-in').forEach(el => { el.classList.add('rv'); io ? io.observe(el) : el.classList.add('in'); });
