/* =========================================================
   The Manesmith — site script
   All prices live in MENU / EXTRAS below. Edit them here and
   the price list, extras cards and booking estimator update.
   ========================================================= */

const LENGTHS_5 = ['Shoulder', 'Mid-Back', 'Waist', 'Hip', 'Thigh'];
const LENGTHS_4 = ['Shoulder', 'Mid-Back', 'Waist', 'Hip'];

// Main braid styles (shown as tabs)
const MENU = [
  {
    id: 'knotless', name: 'Knotless Braids', type: 'grid', cols: LENGTHS_5,
    rows: [
      ['Jumbo',        [130, 140, 150, 160, 170]],
      ['Large',        [150, 160, 170, 180, 190]],
      ['Medium',       [190, 200, 220, 230, 240]],
      ['Small/Medium', [230, 240, 250, 260, 275]],
      ['Small',        [270, 290, 310, 330, 350]],
      ['X-Small',      [330, 350, 370, 390, 410]],
    ],
  },
  {
    id: 'boho', name: 'Boho Braids', type: 'grid', cols: LENGTHS_5,
    rows: [
      ['Jumbo',        [160, 170, 180, 190, 200]],
      ['Large',        [180, 190, 200, 210, 220]],
      ['Medium',       [220, 230, 240, 250, 260]],
      ['Small/Medium', [250, 270, 280, 295, 310]],
      ['Small',        [300, 320, 340, 360, 380]],
      ['X-Small',      [370, 390, 420, 450, 470]],
    ],
  },
  {
    id: 'gypsy', name: 'Gypsy Braids', type: 'grid', cols: LENGTHS_5,
    rows: [
      ['Jumbo',        [170, 180, 190, 200, 210]],
      ['Large',        [190, 200, 210, 220, 230]],
      ['Medium',       [230, 240, 250, 260, 270]],
      ['Small/Medium', [260, 280, 290, 310, 320]],
      ['Small',        [310, 330, 350, 370, 390]],
      ['X-Small',      [380, 400, 430, 460, 480]],
    ],
  },
  {
    id: 'tribal', name: 'Tribal Braids', type: 'grid', cols: LENGTHS_4,
    rows: [
      ['Medium',       [210, 220, 230, 240]],
      ['Small/Medium', [240, 260, 270, 280]],
      ['Small',        [290, 310, 330, 350]],
    ],
  },
  { id: 'crochet', name: 'Crochet Braids', type: 'list', label: 'Length',
    items: [['Shoulder', 120], ['Mid-Back', 135], ['Waist', 150]] },
  { id: 'senegalese', name: 'Senegalese Twists', type: 'list', label: 'Size',
    items: [['Large', 170], ['Medium', 190], ['Small/Medium', 220], ['Small', 240]] },
  { id: 'tree', name: 'Tree Braids', type: 'list', label: 'Length',
    items: [['Shoulder', 180], ['Mid-Back', 200], ['Waist', 220], ['Hip', 240]] },
  { id: 'miracle', name: 'Miracle Knots', type: 'list', label: 'Length',
    items: [['Shoulder', 180], ['Mid-Back', 200], ['Waist', 220], ['Hip', 240]] },
  { id: 'jayda', name: 'Jayda Wayda Braids', type: 'list', label: 'Length',
    items: [['Shoulder', 140], ['Mid-Back', 160], ['Waist', 180], ['Hip', 200], ['Thigh', 220]] },
  { id: 'cornrows', name: 'Cornrows', type: 'list', label: 'Option',
    items: [['2 Cornrows', 40], ['4 Cornrows', 55], ['6 Cornrows', 70], ['8 Cornrows', 85], ['10+ Cornrows', 100], ['Freestyle', 110, 'start']] },
  { id: 'stitch', name: 'Stitch Braids', type: 'list', label: 'Option',
    items: [['2 Stitch Braids', 45], ['4 Stitch Braids', 65], ['6 Stitch Braids', 80], ['8 Stitch Braids', 95], ['10 Stitch Braids', 115], ['Freestyle', 125, 'start']] },
  { id: 'mens', name: "Men's Braids", type: 'list', label: 'Option',
    items: [['Straight Backs', 45], ['Stitch Braids', 60], ['Freestyle', 75], ['Two-Strand Twists', 85]] },
];

// Services shown as cards in "Extras" (also bookable)
const EXTRAS = [
  { id: 'takedown', name: 'Braids Take Down', icon: 'fa-scissors', type: 'list', label: 'Length',
    note: 'Price varies by length and thickness.',
    items: [['Short Styles', 40], ['Shoulder Length', 55], ['Mid-Back', 65], ['Waist & Longer', 80, true]] },
  { id: 'prep', name: 'Preparing (Hair Prep)', icon: 'fa-wind', type: 'list', label: 'Option',
    note: '*Hair must be clean and blow dried for all braiding appointments.',
    items: [['Wash, Blow Dry & Detangle', 30], ['Detangling Only', 20], ['Blow Dry Only', 20]] },
  { id: 'wig', name: 'Wig Revamps', icon: 'fa-wand-magic-sparkles', type: 'list', label: 'Option',
    items: [['Wash & Style', 50], ['Deep Clean & Restyle', 70], ['Full Revamp', 90, true, 'Wash, deep condition, style & minor repairs']] },
];

const ADDONS = [
  ['Boho / Gypsy Curls', 40],
  ['Extra Thick Hair', 20],
  ['Extra Length (beyond thigh)', 25, true],
  ['Colored Hair', 15],
  ['Beads', 10],
  ['Knotless Ends (Curly)', 15],
];

const REVIEWS = [
  ['The best braids I have ever had! Lasted for weeks and looked amazing the whole time.', 'Tomachi E.'],
  ['So gentle with my hair and the braids were perfectly even. Will definitely be back!', 'Nikita L.'],
  ['She is very affordable for students who want to get their hair done.', 'Toluwani O.'],
  ['My Fulani french curls turned out better than the picture I showed her!', 'Barbara H.'],
  ['The knotless braids are a game-changer! No discomfort. My go-to braider from now on!', 'Ezije N.'],
  ['Obsessed with my Boho Bob! She is a true artist. Perfect braids, zero headache. 10/10!', 'Ezije N.'],
  ['Worth every dollar! The braids are neat, and the parts are clean.', 'Vanessa E.'],
];

const ALL = [...MENU, ...EXTRAS];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n, from) => `$${n}${from ? '+' : ''}`;
const DEPOSIT = 30; // non-refundable deposit to book
// Stripe Payment Link for the deposit (set in stripe-config.js)
const DEPOSIT_LINK = (window.STRIPE_DEPOSIT_LINK || '').trim();
const depositUrl = email => {
  if (!DEPOSIT_LINK) return '';
  try {
    const url = new URL(DEPOSIT_LINK);
    if (email) url.searchParams.set('prefilled_email', email);
    return url.toString();
  } catch { return ''; }
};
if (depositUrl()) {
  $$('.js-pay-deposit').forEach(a => { a.href = depositUrl(); });
  const box = $('#payDepositBox');
  if (box) box.hidden = false;
}
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Nav ---------------- */
const nav = $('#nav');
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', open);
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}));
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 40);
  const hero = $('.hero');
  const book = $('#book');
  const past = window.scrollY > hero.offsetHeight * 0.8;
  const atBook = book.getBoundingClientRect().top < window.innerHeight && book.getBoundingClientRect().bottom > 0;
  $('#floatBook').classList.toggle('is-visible', past && !atBook);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------------- Price menu ---------------- */
const tabs = $('#styleTabs');
const panel = $('#menuPanel');

MENU.forEach((cat, i) => {
  const b = document.createElement('button');
  b.className = 'tab';
  b.setAttribute('role', 'tab');
  b.textContent = cat.name;
  b.dataset.id = cat.id;
  b.setAttribute('aria-selected', i === 0);
  b.addEventListener('click', () => showCategory(cat.id));
  tabs.appendChild(b);
});

function priceBtn(cat, size, opt, price, from) {
  const shown = from === 'start' ? `<small>Starting at</small> $${price}` : money(price, from);
  return `<button class="price" data-style="${cat.id}" data-size="${size ?? ''}" data-opt="${opt}"
    aria-label="Book ${cat.name}${size ? ', ' + size : ''}, ${opt}: ${from === 'start' ? 'starting at $' + price : money(price, from)}">${shown}</button>`;
}

function renderCategory(cat) {
  let body;
  if (cat.type === 'grid') {
    body = `
      <div class="table-scroll">
        <table class="ptable">
          <thead><tr><th scope="col">Size</th>${cat.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
          <tbody>
            ${cat.rows.map(([size, prices]) => `
              <tr><th scope="row">${size}</th>${prices.map((p, j) => `<td>${priceBtn(cat, size, cat.cols[j], p)}</td>`).join('')}</tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;
  } else {
    body = `
      <ul class="plist">
        ${cat.items.map(([label, p, from, sub]) => `
          <li><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><i></i>${priceBtn(cat, null, label, p, from)}</li>
        `).join('')}
      </ul>`;
  }
  return `
    <div class="menu-card__head">
      <h3>${cat.name}</h3>
      ${cat.type === 'grid' ? `<span class="pill">${cat.rows.length} sizes · ${cat.cols.length} lengths</span>` : ''}
    </div>
    ${body}
    ${cat.note ? `<p class="menu-card__note">${cat.note}</p>` : ''}`;
}

function showCategory(id) {
  const cat = MENU.find(c => c.id === id);
  $$('.tab', tabs).forEach(t => {
    const on = t.dataset.id === id;
    t.setAttribute('aria-selected', on);
    if (on && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: t.offsetLeft - tabs.offsetLeft - 20, behavior: 'smooth' });
  });
  panel.classList.remove('is-in');
  void panel.offsetWidth; // restart flip-in animation
  panel.innerHTML = renderCategory(cat);
  panel.classList.add('is-in');
}
showCategory(MENU[0].id);

/* ---------------- Extras ---------------- */
const extrasGrid = $('#extrasGrid');
extrasGrid.innerHTML = EXTRAS.map(cat => `
  <article class="xcard reveal" data-tilt>
    <div class="xcard__icon"><i class="fa-solid ${cat.icon}"></i></div>
    <h3>${cat.name}</h3>
    <ul class="plist plist--tight">
      ${cat.items.map(([label, p, from, sub]) => `
        <li><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><i></i>${priceBtn(cat, null, label, p, from)}</li>
      `).join('')}
    </ul>
    ${cat.note ? `<p class="xcard__note">${cat.note}</p>` : ''}
  </article>
`).join('') + `
  <article class="xcard xcard--dark reveal" data-tilt>
    <div class="xcard__icon"><i class="fa-solid fa-gem"></i></div>
    <h3>Add-Ons</h3>
    <ul class="plist plist--tight">
      ${ADDONS.map(([label, p, from]) => `<li><span>${label}</span><i></i><b>+${money(p, from)}</b></li>`).join('')}
    </ul>
    <p class="xcard__note">Add these to any style when you book.</p>
  </article>`;

/* ---------------- Booking estimator ---------------- */
const fStyle = $('#fStyle'), fSize = $('#fSize'), fOpt = $('#fOpt');
const fSizeWrap = $('#fSizeWrap'), fOptLabel = $('#fOptLabel');
const fAddons = $('#fAddons'), estimateEl = $('#estimate'), fEstimate = $('#fEstimate');

fStyle.innerHTML = `
  <optgroup label="Braids & Twists">${MENU.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</optgroup>
  <optgroup label="Extras">${EXTRAS.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</optgroup>`;

fAddons.innerHTML = ADDONS.map(([label, p, from], i) => `
  <label class="chip"><input type="checkbox" name="addons" value="${label} (+${money(p, from)})" data-price="${p}" data-from="${from ? 1 : 0}"><span>${label} <b>+${money(p, from)}</b></span></label>
`).join('');

function fillStyleFields() {
  const cat = ALL.find(c => c.id === fStyle.value);
  if (cat.type === 'grid') {
    fSizeWrap.hidden = false;
    fSize.innerHTML = cat.rows.map(([s]) => `<option>${s}</option>`).join('');
    fOptLabel.textContent = 'Length';
    fOpt.innerHTML = cat.cols.map(c => `<option>${c}</option>`).join('');
  } else {
    fSizeWrap.hidden = true;
    fSize.innerHTML = '';
    fOptLabel.textContent = cat.label || 'Option';
    fOpt.innerHTML = cat.items.map(([l, p, from]) => `<option value="${l}">${l} · ${from === 'start' ? 'from $' + p : money(p, from)}</option>`).join('');
  }
}

function updateEstimate() {
  const cat = ALL.find(c => c.id === fStyle.value);
  let base = 0, from = false;
  if (cat.type === 'grid') {
    const row = cat.rows.find(r => r[0] === fSize.value);
    base = row ? row[1][cat.cols.indexOf(fOpt.value)] : 0;
  } else {
    const item = cat.items.find(i => i[0] === fOpt.value);
    base = item ? item[1] : 0;
    from = !!(item && item[2]);
  }
  let total = base;
  $$('input[name="addons"]:checked', fAddons).forEach(cb => {
    total += +cb.dataset.price;
    if (cb.dataset.from === '1') from = true;
  });
  const deposit = DEPOSIT;
  const balance = total + deposit; // due at checkout = estimated total + deposit
  estimateEl.textContent = money(total, from);
  $('#depositAmt').textContent = money(deposit);
  $('#balanceAmt').textContent = money(balance, from);
  fEstimate.value = `${money(total, from)} (${cat.name}${fSize.value ? ', ' + fSize.value : ''}, ${fOpt.value}); deposit ${money(deposit)}, due at checkout ${money(balance, from)}`;
  estimateEl.classList.remove('bump');
  void estimateEl.offsetWidth;
  estimateEl.classList.add('bump');
}

fStyle.addEventListener('change', () => { fillStyleFields(); updateEstimate(); });
[fSize, fOpt].forEach(el => el.addEventListener('change', updateEstimate));
fAddons.addEventListener('change', updateEstimate);
fillStyleFields();
updateEstimate();

// Tap a price anywhere → prefill booking
document.addEventListener('click', e => {
  const btn = e.target.closest('.price');
  if (!btn) return;
  fStyle.value = btn.dataset.style;
  fillStyleFields();
  if (btn.dataset.size) fSize.value = btn.dataset.size;
  fOpt.value = btn.dataset.opt;
  updateEstimate();
  $('#book').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
});

// Date: no past dates
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
$('#fDate').min = today.toISOString().split('T')[0];

/* ---------------- Booking submit (Web3Forms) ---------------- */
const form = $('#bookingForm');
const status = $('#bookStatus');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    const first = form.querySelector(':invalid');
    if (first) first.focus();
    status.className = 'form__status is-error';
    status.textContent = 'Please fill in the highlighted fields.';
    return;
  }
  const btn = form.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending…';
  status.className = 'form__status';
  status.textContent = '';

  const data = new FormData(form);
  const customerEmail = (data.get('email') || '').toString().trim();
  // send readable style name instead of id
  data.set('style', ALL.find(c => c.id === fStyle.value).name);
  const addons = data.getAll('addons');
  data.delete('addons');
  data.set('addons', addons.length ? addons.join(', ') : 'None');

  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Request failed');
    form.classList.remove('was-validated');
    form.reset();
    fillStyleFields();
    updateEstimate();
    status.className = 'form__status is-success';
    const payUrl = depositUrl(customerEmail);
    if (payUrl) {
      status.innerHTML = '<i class="fa-solid fa-circle-check"></i> Request sent! Pay your $30 deposit now to secure your spot. The Manesmith will reach out to confirm your date.';
      const pay = document.createElement('a');
      pay.className = 'btn btn--gold btn--block';
      pay.href = payUrl;
      pay.target = '_blank';
      pay.rel = 'noopener';
      pay.innerHTML = '<i class="fa-solid fa-lock"></i> Pay $30 Deposit';
      status.appendChild(pay);
    } else {
      status.innerHTML = '<i class="fa-solid fa-circle-check"></i> Request sent! The Manesmith will reach out to confirm your date and collect the $30 deposit.';
    }
  } catch (err) {
    status.className = 'form__status is-error';
    status.innerHTML = 'Something went wrong. Please call or text <a href="tel:4047162267">404-716-2267</a> to book.';
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
});

/* ---------------- Reviews carousel (3D) ---------------- */
const stage = $('#carouselStage');
const dots = $('#reviewDots');
stage.innerHTML = REVIEWS.map(([text, who]) => `
  <figure class="review">
    <div class="review__stars">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
    <blockquote>“${text}”</blockquote>
    <figcaption>${who}</figcaption>
  </figure>`).join('');
dots.innerHTML = REVIEWS.map((_, i) => `<button aria-label="Review ${i + 1}"></button>`).join('');
const cards = $$('.review', stage);
const dotBtns = $$('button', dots);
let cur = 0;

function layout() {
  const n = cards.length;
  cards.forEach((card, i) => {
    let off = i - cur;
    if (off > n / 2) off -= n;
    if (off < -n / 2) off += n;
    const abs = Math.abs(off);
    card.style.transform = `translateX(calc(${off} * var(--step))) translateZ(${-abs * 140}px) rotateY(${off * -22}deg)`;
    card.style.opacity = abs > 1 ? 0 : 1;
    card.style.zIndex = 10 - abs;
    card.style.pointerEvents = abs > 1 ? 'none' : 'auto';
    card.classList.toggle('is-active', off === 0);
    card.onclick = off === 0 ? null : () => go(i);
  });
  dotBtns.forEach((d, i) => d.classList.toggle('is-active', i === cur));
}
function go(i) { cur = (i + cards.length) % cards.length; layout(); }
$('#prevReview').addEventListener('click', () => go(cur - 1));
$('#nextReview').addEventListener('click', () => go(cur + 1));
dotBtns.forEach((d, i) => d.addEventListener('click', () => go(i)));
layout();

let auto = reduceMotion ? null : setInterval(() => go(cur + 1), 5500);
$('#carousel').addEventListener('mouseenter', () => clearInterval(auto));
$('#carousel').addEventListener('mouseleave', () => { if (!reduceMotion) auto = setInterval(() => go(cur + 1), 5500); });
// swipe
let sx = null;
stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', e => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
  sx = null;
});

/* ---------------- Reveal on scroll ---------------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- 3D tilt cards ---------------- */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      el.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
      el.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

$('#year').textContent = new Date().getFullYear();
