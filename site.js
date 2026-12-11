/* Shared by every page: the floating pill menu and its panels, the phone sheet, the footer word and name,
   the cookie banner, colour scenes (subpages) and the Dot Field canvas (templates page).
   The home page keeps its own scene code (body[data-scenes=custom]). */
(() => {
const root = document.documentElement, body = document.body;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = id => document.getElementById(id);

/* menu: the pill; Work, Templates, Services and Pricing open a glass panel under it */
const pill = $('fpill'), fly = $('fly'), sheet = $('sheet'), hl = $('hl');
const burgers = [...document.querySelectorAll('.burger')];
const panels = [...fly.querySelectorAll('.fp')], pl = [...document.querySelectorAll('#plinks a')];
panels.forEach(p => [...p.querySelectorAll('.fc>*')].forEach((el, i) => el.style.setProperty('--i', i)));
[...sheet.children].forEach((el, i) => el.style.setProperty('--i', i));
let cur = body.dataset.nav || '', flyOpen = '', flyT = 0;
const moveHl = a => { if (a) { hl.style.left = a.offsetLeft + 'px'; hl.style.width = a.offsetWidth + 'px'; hl.style.opacity = 1 } else hl.style.opacity = 0 };
const mark = id => { cur = id; if (flyOpen) return; const a = pl.find(x => x.dataset.k === id); pl.forEach(x => x.classList.toggle('on', x === a)); moveHl(a) };
const showFly = name => {
  clearTimeout(flyT); if (name === flyOpen) return; flyOpen = name; const p = panels.find(x => x.dataset.p === name);
  panels.forEach(x => x.classList.toggle('on', x === p)); fly.style.height = p ? p.offsetHeight + 'px' : '0px';
  fly.classList.toggle('open', !!p); root.classList.toggle('flyopen', !!p); if (!p) mark(cur)
};
const hideFly = () => { clearTimeout(flyT); flyT = setTimeout(() => showFly(''), 180) };
if (fine) {
  for (const a of pl) a.addEventListener('pointerenter', () => {
    pl.forEach(x => x.classList.toggle('on', x === a)); moveHl(a); clearTimeout(flyT);
    if (a.dataset.fly) flyT = setTimeout(() => showFly(a.dataset.fly), flyOpen ? 0 : 90); else showFly('')
  });
  $('plinks').addEventListener('pointerleave', () => { if (!flyOpen) { clearTimeout(flyT); mark(cur) } });
  for (const el of pill.querySelectorAll('.me,.seg,.btn')) el.addEventListener('pointerenter', () => showFly(''));
  pill.addEventListener('pointerleave', hideFly); pill.addEventListener('pointerenter', () => { if (flyOpen) clearTimeout(flyT) });
  fly.addEventListener('pointerenter', () => clearTimeout(flyT)); fly.addEventListener('pointerleave', hideFly);
}
for (const a of pl) a.addEventListener('focus', () => showFly(a.dataset.fly || ''));
for (const el of [pill, fly]) el.addEventListener('focusout', e => { if (!pill.contains(e.relatedTarget) && !fly.contains(e.relatedTarget)) showFly('') });
for (const a of fly.querySelectorAll('a')) a.addEventListener('click', () => {
  showFly(''); const c = a.dataset.card; if (c == null) return;
  setTimeout(() => { const g = $('gal'), card = g && g.querySelectorAll('.gc')[+c]; if (card) g.scrollBy({ left: card.getBoundingClientRect().left - g.getBoundingClientRect().left - parseFloat(getComputedStyle(g).paddingLeft || 0), behavior: 'smooth' }) }, 650)
});
const setSheet = o => { sheet.classList.toggle('open', o); burgers.forEach(b => b.setAttribute('aria-expanded', o)); root.style.overflow = o ? 'hidden' : '' };
burgers.forEach(b => b.addEventListener('click', () => setSheet(!sheet.classList.contains('open'))));
for (const a of sheet.querySelectorAll('a')) a.addEventListener('click', () => setSheet(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { setSheet(false); showFly('') } });
const spied = document.querySelectorAll('[data-spy]');
if (spied.length) { const spy = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) mark(e.target.dataset.spy) }, { rootMargin: '-45% 0px -50% 0px' }); spied.forEach(el => spy.observe(el)) }
addEventListener('load', () => mark(cur)); mark(cur);

/* footer: the changing word, the name rising in */
const rot = $('rot');
if (rot && !still) { const words = rot.dataset.words.split(','); let wi = 0;
  setInterval(() => { rot.classList.add('out'); setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); rot.classList.add('pre'); rot.offsetWidth; rot.classList.remove('pre') }, 450) }, 2600) }
const ftn = $('ftname');
if (ftn) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { ftn.classList.add('in'); o.disconnect() } }, { threshold: .2 }).observe(ftn);

/* cookie banner: nothing is loaded in this preview, the choice is only remembered */
const ck = $('ck');
if (ck) {
  const KEY = 'pb-consent';
  const open = () => { ck.hidden = false; requestAnimationFrame(() => ck.classList.add('on')) };
  const close = v => { try { localStorage.setItem(KEY, v) } catch (e) {} ck.classList.remove('on'); setTimeout(() => { ck.hidden = true }, 400) };
  let seen = null; try { seen = localStorage.getItem(KEY) } catch (e) {}
  if (!seen && (!root.classList.contains('wd') || location.search.includes('cookies'))) setTimeout(open, 900);
  ck.querySelector('[data-ck=all]').addEventListener('click', () => close('all'));
  ck.querySelector('[data-ck=min]').addEventListener('click', () => close('necessary'));
  ck.querySelector('[data-ck=set]').addEventListener('click', () => ck.classList.toggle('more'));
  ck.querySelector('[data-ck=save]').addEventListener('click', () => close([...ck.querySelectorAll('input:checked')].map(i => i.name).join('+') || 'necessary'));
  for (const a of document.querySelectorAll('[data-cookies]')) a.addEventListener('click', e => { e.preventDefault(); open() });
}

/* colour scenes on subpages: one sky per page, night for dark bands and the footer */
if (body.dataset.scenes !== 'custom') {
  const SC = { dawn: { ink: '#2B2B2B', accent: '#21B30B' }, night: { ink: '#DADAE6', accent: '#8AB4FF' }, sky: { ink: '#22314A', accent: '#2F7BF6' }, blush: { ink: '#3A2F35', accent: '#D6457E' }, lilac: { ink: '#2D2B42', accent: '#6366F1' }, mint: { ink: '#1F3330', accent: '#21B30B' } };
  const base = body.dataset.scene || 'dawn', nights = [...document.querySelectorAll('[data-night]')], foot = $('foot');
  let scene = '';
  const setScene = n => { if (n === scene) return; scene = n; root.dataset.scene = n; window.__bpTint = SC[n]; dispatchEvent(new CustomEvent('bp:tint', { detail: SC[n] })) };
  const pick = () => { const vh = innerHeight;
    for (const el of nights) { const r = el.getBoundingClientRect(); if (r.top < vh * .55 && r.bottom > vh * .45) return setScene('night') }
    if (foot && foot.getBoundingClientRect().top < vh * .72) return setScene('night');
    setScene(base) };
  let raf = 0; const queue = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; pick() }) };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue); pick();
}

/* contact form: the preview sends nothing */
for (const f of document.querySelectorAll('form[data-preview]')) f.addEventListener('submit', e => {
  e.preventDefault(); const n = f.querySelector('.f-note'); if (n) { n.hidden = false; n.textContent = f.dataset.preview }
});

/* Dot Field canvas (templates page): 3D dots in plain canvas, they lean toward the pointer */
for (const cv of document.querySelectorAll('canvas[data-dots]')) {
  const box = cv.parentElement, ctx = cv.getContext('2d'); let W = 0, H = 0, run = true, tilt = 0, tiltT = 0; const C = 58, R = 22, dark = cv.dataset.dots === 'dark';
  const size = () => { const r = box.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(performance.now()) };
  const draw = now => { const t = now / 1000; tilt += (tiltT - tilt) * .06; ctx.clearRect(0, 0, W, H);
    for (let j = R - 1; j >= 0; j--) { const z = j / (R - 1);
      for (let i = 0; i < C; i++) { const x = (i / (C - 1) - .5) * 2.4;
        const y = .16 * (Math.sin(x * 2.6 + t * 1.1) + Math.sin(z * 5.2 - t * .9) + .6 * Math.sin((x + z) * 3.4 + t * .6) + .5 * Math.sin(x * 6 - z * 3 + t * 1.7));
        const p = 1 / (1.1 + z * 2.2), sx = W * .5 + (x + tilt * .25 * z) * p * W * .62, sy = H * .2 + (.62 - y) * p * H * .72 + z * H * .08;
        if (sx < -4 || sx > W + 4) continue; const peak = Math.max(0, y - .12) * 2.6;
        ctx.globalAlpha = Math.min(1, .16 + p * .72); ctx.fillStyle = peak > .32 ? (dark ? '#a78bfa' : '#6a0fd6') : (dark ? '#f5f5f7' : '#1d1d1f');
        const r = (.7 + p * 1.5) * (1 + peak * .35); ctx.beginPath(); ctx.arc(sx, sy, r, 0, 6.283); ctx.fill() } }
    ctx.globalAlpha = 1 };
  const loop = now => { if (run && !still) draw(now); requestAnimationFrame(loop) };
  size(); requestAnimationFrame(loop); new ResizeObserver(size).observe(box);
  new IntersectionObserver(e => { run = e[0].isIntersecting }).observe(box);
  box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); tiltT = ((e.clientX - r.left) / r.width - .5) * 2; if (still) draw(performance.now()) });
  box.addEventListener('pointerleave', () => { tiltT = 0 });
}
})();
