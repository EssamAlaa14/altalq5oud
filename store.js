{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ASK = 'السعر على الواتساب';

/* No prices online: the customer asks on WhatsApp. */
const P = [
  { id: 'sadaf', n: 'كسر صدف ذهبي', k: 'oud', i: 'DSC00183', c: '#c98a52', d: 'هادئ وناعم، ليومك العادي' },
  { id: 'barq', n: 'عود برّي عريض', k: 'oud', i: 'DSC00188', c: '#b7683f', d: 'خشبي عميق للمجالس' },
  { id: 'layl', n: 'عود الليل', k: 'oud', i: 'DSC00204', c: '#8d6450', d: 'ثقيل ودخانه طويل' },
  { id: 'daqqa', n: 'دقّة موروكي', k: 'daqqa', i: 'DSC00229', c: '#cf9a62', d: 'دافئ وسريع الانتشار' },
  { id: 'saghir', n: 'دقّة ناعمة', k: 'daqqa', i: 'DSC00242-2', c: '#b7683f', d: 'خفيف للاستعمال اليومي' },
  { id: 'ramadi', n: 'دقّة رمادية', k: 'daqqa', i: 'DSC00245', c: '#a08d72', d: 'حادّ في أوله ثم يهدأ' },
  { id: 'waraq', n: 'كسر ورق العود', k: 'oud', i: 'DSC00247', c: '#c98a52', d: 'متوازن، يناسب الضيافة' },
  { id: 'hajar', n: 'كسر كبير', k: 'oud', i: 'DSC00257', c: '#8d6450', d: 'قطع كبيرة للمناسبات' },
  { id: 'fahm', n: 'فحم وادي حلفا', k: 'tool', i: 'DSC00270', c: '#d9b387', d: 'أقراص سريعة الاشتعال' },
  { id: 'walaa', n: 'ولاعة لهب', k: 'tool', i: 'DSC00277', c: '#c98a52', d: 'لهب مركّز لإشعال الفحم' },
  { id: 'malqat', n: 'ملقاط ذهبي', k: 'tool', i: 'DSC00279', c: '#8f3f24', d: 'لتقليب الجمر والكسر' },
  { id: 'ilba', n: 'علبة الطلق', k: 'gift', i: 'box', c: '#a8502f', d: 'علبة سحب مبطّنة بالذهبي' }
];
const B = [
  { n: 'فضية مزخرفة', i: 'b_9804', t: '#7c6a62', s: [28.5, 25, 22.5] },
  { n: 'خشب داكن بدائرة', i: 'b_9810', t: '#b5774b', s: [28.5, 25, 22.5, 20] },
  { n: 'خشب داكن بمثلث', i: 'b_9822', t: '#a8502f', s: [28.5, 25, 22.5, 20] },
  { n: 'بأحزمة مسامير', i: 'b_9826', t: '#6d4a35', s: [28.5, 25, 22.5, 20] },
  { n: 'خشب فاتح', i: 'b_9844', t: '#5b2f22', s: [28.5, 22.5, 20] }
];
const by = id => P.find(p => p.id === id);

/* ---------- smoke: soft puffs that lean toward the pointer ---------- */
const puff = rgb => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, `rgba(${rgb},.55)`); r.addColorStop(.5, `rgba(${rgb},.18)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return c; };
const sprite = puff('255,240,222');
let px = 0, py = 0, vx = 0;
function smoke(cv, source, power) {
  const g = cv.getContext('2d'); let W = 0, H = 0, parts = [], on = false, t = 0, last = 0;
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const step = () => {
    t += .016; const f = power(), box = cv.getBoundingClientRect(), mx = px - box.left, my = py - box.top;
    if (Math.random() < f && parts.length < 130) { const s = source(box); parts.push({ x: s[0] + (Math.random() - .5) * s[2], y: s[1], a: 0, r: 12 + Math.random() * 12, k: Math.random() * 6, v: 1.1 + Math.random() * .8 }); }
    g.clearRect(0, 0, W, H);
    parts = parts.filter(q => q.a < 1);
    for (const q of parts) {
      q.a += .0042; q.y -= q.v; q.x += Math.sin(t * 1.3 + q.k + q.y * .011) * .9 * (.3 + q.a);
      const dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy); if (d < 170) { const m = (1 - d / 170); q.x += vx * .09 * m + dx / (d + 1) * m * 1.4; }
      const R = q.r + q.a * 120; g.globalAlpha = Math.sin(Math.min(q.a * 1.15, 1) * Math.PI) * .42; g.drawImage(sprite, q.x - R, q.y - R, R * 2, R * 2);
    }
  };
  const loop = ts => { if (!on) return; if (ts - last > 15) { last = ts; step(); } requestAnimationFrame(loop); };
  const sizeWatch = new ResizeObserver(() => { size(); if (calm) for (let i = 0; i < 220; i++) step(); }); sizeWatch.observe(cv);
  if (!calm) { const seen = new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }); seen.observe(cv); }
}
const from = (el, fx, fy, w) => box => { const r = el.getBoundingClientRect(); return [r.left - box.left + r.width * fx, r.top - box.top + r.height * fy, r.width * w]; };

let heat = 0;
smoke($('#smoke1'), from($('.box'), .24, .55, .12), () => .5);
smoke($('#smoke2'), from($('#burner'), .5, .1, .34), () => calm ? .5 : Math.max(0, heat - .12) * (innerWidth < 760 ? .4 : 1.1));
smoke($('#smoke3'), box => [box.width * (.5 + Math.sin(performance.now() / 4000) * .4), box.height + 10, 60], () => .18);

/* ---------- pointer and scroll ---------- */
$$('[data-d]').forEach(e => e.style.setProperty('--d', e.dataset.d));
const hero = $('#hero'); let tx = 0, ty = 0, cx = 0, cy = 0;
addEventListener('pointermove', e => { vx = Math.max(-14, Math.min(14, e.clientX - px)); px = e.clientX; py = e.clientY; tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
const ember = $('#ember'), stage = $('.stage'), steps = $$('#steps li');
const onScroll = () => { const r = ember.getBoundingClientRect(); heat = calm ? .8 : Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))); stage.style.setProperty('--p', heat.toFixed(4)); const s = heat < .34 ? 0 : heat < .68 ? 1 : 2; steps.forEach((l, i) => l.classList.toggle('on', i === s)); };
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
if (!calm) (function ease() { cx += (tx - cx) * .07; cy += (ty - cy) * .07; vx *= .92; if (hero.getBoundingClientRect().bottom > 0) { hero.style.setProperty('--mx', cx.toFixed(4)); hero.style.setProperty('--my', cy.toFixed(4)); } requestAnimationFrame(ease); })();

const words = ['كسر العود', 'دقّة موروكي', 'مباخر مرصّعة', 'صناديق هدايا', 'فحم سريع الاشتعال', 'ملاقط وولاعات'];
$('#belt').innerHTML = [...words, ...words, ...words, ...words].map(w => `<span>${w}</span>`).join('');

/* ---------- cart ---------- */
let cart = {}; try { cart = JSON.parse(localStorage.getItem('talaq-cart')) || {}; } catch {}
const dlg = $('#cart'), cartBtn = $('#cartBtn');
function draw() {
  try { localStorage.setItem('talaq-cart', JSON.stringify(cart)); } catch {}
  const L = Object.entries(cart); $('#count').textContent = L.reduce((a, [, l]) => a + l.q, 0);
  $('#lines').innerHTML = L.map(([k, l]) => `<div class="item"><img src="img/${l.i}.webp" alt=""><div><b>${l.n}</b><br>${ASK}</div><div class="qty"><button data-k="${k}" data-v="1" aria-label="زيادة ${l.n}">+</button><span>${l.q}</span><button data-k="${k}" data-v="-1" aria-label="إنقاص ${l.n}">−</button></div></div>`).join('') || '<p>السلة فارغة. ابدأ بكسرة عود من المتجر.</p>';
  $('#total').textContent = ASK; const pay = $('#pay'); pay.setAttribute('aria-disabled', !L.length); if (L.length) pay.href = 'https://wa.me/966540614840?text=' + encodeURIComponent('السلام عليكم، أبغى أطلب:\n' + L.map(([, l]) => `- ${l.n} × ${l.q}`).join('\n') + '\nكم السعر؟'); else pay.removeAttribute('href');
}
function fly(img, to, done) {
  if (calm || !img) return done();
  const a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), f = img.cloneNode(); f.className = 'fly'; f.removeAttribute('id'); f.alt = '';
  f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(f);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
  f.animate([{ transform: 'none' }, { transform: `translate(${x * .4}px,${Math.min(y, 0) * .6 - 120}px) scale(.7) rotate(-14deg)`, offset: .45 }, { transform: `translate(${x}px,${y}px) scale(.1) rotate(24deg)` }], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { f.remove(); done(); };
}
function add(k, n, p, i, img) {
  (cart[k] ??= { n, p, i, q: 0 }).q++;
  fly(img, cartBtn, () => { draw(); cartBtn.classList.remove('pop'); void cartBtn.offsetWidth; cartBtn.classList.add('pop'); });
}
cartBtn.onclick = () => { draw(); dlg.showModal(); }; $('#close').onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX > r.right) dlg.close(); return; } const b = e.target.closest('[data-k]'); if (!b) return; const l = cart[b.dataset.k]; l.q += +b.dataset.v; if (l.q < 1) delete cart[b.dataset.k]; draw(); };

/* ---------- burners at true scale ---------- */
let bi = 0, bs = 28.5; const sec = $('#burners');
$('#ruler').innerHTML = Array.from({ length: 31 }, (_, c) => `<i class="${c % 5 ? '' : 'big'}" style="bottom:${c / 30 * 100}%">${c % 5 ? '' : `<span>${c}</span>`}</i>`).join('') + '<b></b>';
$('#bTabs').innerHTML = B.map((b, i) => `<button data-i="${i}" aria-label="${b.n}"><img src="img/${b.i}.webp" alt=""></button>`).join('');
function burner(swap) {
  const b = B[bi]; if (!b.s.includes(bs)) bs = b.s[0];
  sec.style.setProperty('--tone', b.t); sec.style.setProperty('--cm', bs);
  const im = $('#bImg'); if (swap) { im.src = `img/${b.i}.webp`; im.alt = 'مبخرة ' + b.n; im.classList.remove('swap'); void im.offsetWidth; im.classList.add('swap'); }
  $('#bText').textContent = `${b.n}، بارتفاع ${bs} سم. غيّر المقاس وشاهدها تكبر وتصغر بجانب المسطرة.`; $('#bPrice').textContent = ASK;
  $('#bSizes').innerHTML = b.s.map(s => `<button data-s="${s}" aria-pressed="${s === bs}">${s} سم</button>`).join('');
  $$('#bTabs button').forEach((e, i) => e.setAttribute('aria-pressed', i === bi));
}
$('#bTabs').onclick = e => { const b = e.target.closest('button'); if (b) { bi = +b.dataset.i; burner(true); } };
$('#bSizes').onclick = e => { const b = e.target.closest('button'); if (b) { bs = +b.dataset.s; burner(); $(`[data-s="${bs}"]`).focus({ preventScroll: true }); } };
$('#bAdd').onclick = () => add(`b${bi}-${bs}`, `مبخرة ${B[bi].n} ${bs} سم`, 0, B[bi].i, $('#bImg')); burner();

/* ---------- shop ---------- */
const F = [['all', 'الكل'], ['oud', 'كسر'], ['daqqa', 'دقّات'], ['tool', 'أدوات'], ['gift', 'هدايا']]; let flt = 'all';
$('#filters').innerHTML = F.map(([k, n]) => `<button data-f="${k}">${n}</button>`).join('');
$('#grid').innerHTML = P.map(p => `<article class="card" data-c="${p.k}" style="--c:${p.c};view-transition-name:p-${p.id}"><div class="pic"><img src="img/${p.i}.webp" alt="${p.n}"></div><h3>${p.n}</h3><p>${p.d}</p><div class="row"><strong>${ASK}</strong><button class="add" data-id="${p.id}" aria-label="أضف ${p.n} إلى السلة">أضف</button></div></article>`).join('');
const filter = () => { $$('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === flt)); $$('.card').forEach(c => c.hidden = flt !== 'all' && c.dataset.c !== flt); $$('.card').forEach(c => c.style.display = c.hidden ? 'none' : ''); };
$('#filters').onclick = e => { const b = e.target.closest('button'); if (!b) return; flt = b.dataset.f; document.startViewTransition && !calm ? document.startViewTransition(filter) : filter(); }; filter();
$('#grid').onclick = e => { const b = e.target.closest('.add'); if (!b) return; const p = by(b.dataset.id); add(p.id, p.n, 0, p.i, $('img', b.closest('.card'))); };
if (matchMedia('(hover:hover)').matches && !calm) $$('.card').forEach(c => { const q = $('.pic', c); c.onpointermove = e => { const r = q.getBoundingClientRect(); q.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * 16); q.style.setProperty('--ry', (.5 - (e.clientY - r.top) / r.height) * 12); }; c.onpointerleave = () => { q.style.setProperty('--rx', 0); q.style.setProperty('--ry', 0); }; });

/* ---------- finder ---------- */
const Q = [['متى تتبخّر؟', ['كل يوم', 'مع الضيوف', 'في مناسبة']], ['كيف تحب الدخان؟', ['خفيف', 'متوسط', 'كثيف']]];
const S = { saghir: [0, 0, 0], daqqa: [0, 1, 0], ramadi: [1, 2, 0], sadaf: [0, 0, 1], waraq: [1, 1, 1], barq: [1, 2, 1], hajar: [2, 1, 2], layl: [2, 2, 2] };
const A = [1, 1];
$('#qs').innerHTML = Q.map(([q, o], i) => `<fieldset><legend>${q}</legend><div>${o.map((t, j) => `<button type="button" data-q="${i}" data-a="${j}">${t}</button>`).join('')}</div></fieldset>`).join('');
function advise() {
  $$('#qs button').forEach(b => b.setAttribute('aria-pressed', A[b.dataset.q] === +b.dataset.a));
  const best = Object.entries(S).sort((a, b) => (d => d(a) - d(b))(([, s]) => s.slice(0, 2).reduce((t, v, i) => t + Math.abs(v - A[i]) * [1, 1.2, .5][i], 0)))[0][0], p = by(best);
  $('#answer').innerHTML = `<img src="img/${p.i}.webp" alt="${p.n}"><h3>${p.n}</h3><p>${p.d}. ${ASK}</p><button class="btn light" id="aAdd">أضف إلى السلة</button>`;
  $('#aAdd').onclick = () => add(p.id, p.n, 0, p.i, $('#answer img'));
}
$('#qs').onclick = e => { const b = e.target.closest('button'); if (b) { A[b.dataset.q] = +b.dataset.a; advise(); } }; advise();

/* ---------- gift box ---------- */
const G = ['sadaf', 'waraq', 'daqqa', 'ramadi', 'layl', 'fahm', 'walaa', 'malqat']; let slots = ['waraq', 'malqat', null, null];
$('#items').innerHTML = G.map(k => `<button data-g="${k}"><img src="img/${by(k).i}.webp" alt=""><span>${by(k).n}</span></button>`).join('');
function gift(hot = -1) {
  $('#slots').innerHTML = slots.map((k, i) => k ? `<button data-x="${i}" aria-label="إزالة ${by(k).n}"><img src="img/${by(k).i}.webp" alt="${by(k).n}" ${i === hot ? '' : 'style="animation:none"'}></button>` : '<button disabled>مكان فارغ</button>').join('');
  const full = slots.every(Boolean); $('#gAdd').disabled = !full; $('#gTotal').textContent = ASK;
  $('.crate').classList.toggle('full', full);
}
$('#items').onclick = e => { const b = e.target.closest('button'), i = slots.indexOf(null); if (!b || i < 0) return; slots[i] = b.dataset.g; fly($('img', b), $$('#slots button')[i], () => gift(i)); };
$('#slots').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { slots[b.dataset.x] = null; gift(); } };
$('#gAdd').onclick = () => { const k = [...slots].sort(); add('g-' + k.join('-'), 'صندوق هدية: ' + slots.map(s => by(s).n).join('، '), 0, 'box', $('#slots img')); slots = [null, null, null, null]; gift(); }; gift();
draw();

/* ---------- embers: sparks that rise, flicker and scatter from the pointer ---------- */
function sparks(cv, power, spot) {
  if (calm) return; const g = cv.getContext('2d'); let W, H, on = false, L = [], last = 0;
  const fit = new ResizeObserver(() => { const r = cv.getBoundingClientRect(); W = cv.width = r.width; H = cv.height = r.height; }); fit.observe(cv);
  const loop = ts => { if (!on) return; requestAnimationFrame(loop); if (ts - last < 15) return; last = ts;
    if (Math.random() < power() && L.length < 90) { const s = spot ? spot(cv.getBoundingClientRect()) : [Math.random() * W, H + 6, 0]; L.push({ x: s[0] + (Math.random() - .5) * s[2], y: s[1], v: .8 + Math.random() * 2.2, k: Math.random() * 9, r: 1 + Math.random() * 2.6, a: 1 }); }
    g.clearRect(0, 0, W, H); const b = cv.getBoundingClientRect(), mx = px - b.left, my = py - b.top; L = L.filter(q => q.a > 0 && q.y > -10);
    for (const q of L) { q.a -= .0042; q.y -= q.v; q.x += Math.sin(ts / 420 + q.k) * 1.1; const dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy); if (d < 120) { q.x += dx / (d + 1) * 3; q.y += dy / (d + 1) * 2; }
      g.globalAlpha = Math.max(0, q.a) * (.6 + .4 * Math.sin(ts / 70 + q.k)); g.fillStyle = q.k > 4 ? '#ff7a2e' : '#ffc46b'; g.beginPath(); g.arc(q.x, q.y, q.r, 0, 7); g.fill(); } };
  const see = new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }); see.observe(cv);
}
sparks($('#fire1'), () => .22); sparks($('#fire2'), () => heat * .85, from($('#burner'), .5, .12, .5));

/* ---------- intro, title, logo ---------- */
const h1 = $('h1'); h1.innerHTML = h1.textContent.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
const redraw = e => { e.classList.remove('sketch'); void e.getBoundingClientRect(); e.classList.add('sketch'); };
if (!calm) {
  let seen = false; try { seen = sessionStorage.getItem('talaq-intro'); sessionStorage.setItem('talaq-intro', 1); } catch {}
  const intro = $('#intro'); if (!seen && scrollY < 50) { intro.classList.add('go', 'sketch'); document.body.style.setProperty('--wait', '1.7s'); setTimeout(() => intro.remove(), 2700); } else intro.remove();
  document.body.classList.add('play'); $('#logo').onpointerenter = () => redraw($('#logo'));
  const foot = new IntersectionObserver(e => e[0].isIntersecting && redraw($('#biglogo')), { threshold: .4 }); foot.observe($('#biglogo'));
} else $('#intro').remove();
$('#logo').onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); if (!calm) { redraw($('#logo')); burst(e.currentTarget, 8); } };

/* ---------- wood chips burst out ---------- */
function burst(el, n = 10) {
  if (calm) return; const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < n; i++) { const c = new Image(); c.src = `img/chip${i % 4 + 1}.webp`; c.alt = ''; c.className = 'bit'; c.style.left = x - 40 + 'px'; c.style.top = y - 30 + 'px'; document.body.append(c);
    const a = i / n * 6.28 + Math.random(), d = 160 + Math.random() * 260, X = Math.cos(a) * d, Y = Math.sin(a) * d, z = .4 + Math.random() * .8;
    c.animate([{ transform: `scale(.2)` }, { transform: `translate(${X}px,${Y - 120}px) rotate(${X}deg) scale(${z})`, offset: .45, easing: 'ease-in' }, { transform: `translate(${X * 1.3}px,${innerHeight}px) rotate(${X * 3}deg) scale(${z})` }], { duration: 1500 + Math.random() * 500, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => c.remove(); }
}
const box = $('.box'); box.onclick = () => { burst(box, 14); box.classList.remove('hit'); void box.offsetWidth; box.classList.add('hit'); };
$('#gAdd').addEventListener('click', () => burst($('.crate'), 12));

/* ---------- page progress, belt speed, magnetic buttons, burner tilt ---------- */
const belt = $('#belt'); let ly = scrollY, sp = 1;
addEventListener('scroll', () => { $('#bar').style.setProperty('--s', scrollY / (document.documentElement.scrollHeight - innerHeight)); if (!calm) hero.style.setProperty('--h', Math.min(1, scrollY / 700).toFixed(3)); sp = Math.min(7, 1 + Math.abs(scrollY - ly) / 12); ly = scrollY; }, { passive: true });
if (!calm) {
  setInterval(() => { sp += (1 - sp) * .12; const a = belt.getAnimations()[0]; if (a) a.playbackRate = sp; }, 60);
  if (matchMedia('(hover:hover)').matches) $$('.btn').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }); b.addEventListener('pointerleave', () => b.style.transform = ''); });
  const st = $('.stand'); st.onpointermove = e => { const r = st.getBoundingClientRect(); st.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - .5) * 34}deg)`; }; st.style.transition = 'transform .3s'; st.onpointerleave = () => st.style.transform = '';
}
$('#copyTel').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('+966505142461'); b.textContent = 'تم نسخ الرقم'; } catch { b.textContent = '+966505142461'; } setTimeout(() => b.textContent = 'انسخ رقم الجوال', 2500); };
}
