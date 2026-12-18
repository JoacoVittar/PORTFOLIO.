{
const P = window.PROJECTS || [], S = window.SERVICES || [];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const pad = n => String(n).padStart(2, '0');
const cover = p => Array.isArray(p.cover) ? p.cover[1] : p.cover;

/* ---------- render ---------- */
const feats = P.filter(p => p.f), rest = P.filter(p => !p.f);
const tags = p => `<div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;
$('#featured').innerHTML = feats.map((p, n) => `
  <button class="feat" data-id="${p.id}" data-cursor="Ver" aria-label="Abrir proyecto ${esc(p.t)}">
    <div class="fi">
      ${Array.isArray(p.cover)
        ? `<div class="col">${p.cover.map(c => `<img src="img/t/${c}.jpg" alt="" loading="lazy">`).join('')}</div>`
        : p.fit ? `<div class="fit"><span class="fb" style="background-image:url(img/t/${p.cover}.jpg)"></span><img src="img/${p.cover}.jpg" alt="" ${n > 1 ? 'loading="lazy"' : ''}></div>` : `<img src="img/${p.cover}.jpg" alt="" ${n > 1 ? 'loading="lazy"' : ''}>`}
      ${tags(p)}
      <span class="open">Ver proyecto ↗</span>
    </div>
    <div class="fm">
      <span class="idx">${pad(n + 1)} / ${pad(feats.length)}</span>
      <h3>${esc(p.t)}</h3>
      <p>${esc(p.d)}</p>
      <span class="idx" style="color:var(--mute)">${esc(p.type)}</span>
    </div>
  </button>`).join('');

$('#list').innerHTML = rest.map(p => `
  <li><button class="row" data-id="${p.id}" data-cursor="Ver" data-peek="img/t/${cover(p)}.jpg" aria-label="Abrir proyecto ${esc(p.t)}">
    <img class="rthumb" src="img/t/${cover(p)}.jpg" alt="" loading="lazy">
    <h4>${esc(p.t)}</h4>
    <span class="rt">${esc(p.tags[0])} · ${esc(p.type)}</span>
    <span class="ra">↗</span>
  </button></li>`).join('');

/* ---------- feeds de Instagram ---------- */
const F = window.FEEDS || [], R = window.REELS || [];
const ic = {
  grid: '<svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
  reels: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M8 3l3 5M14 3l3 5M10 11.5v6l5-3z"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19c1.2-2.5 3.2-3.6 5.5-3.6s4.3 1.1 5.5 3.6"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  add: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
  dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M17 9c1.5 1.5 1.5 4.5 0 6M19.5 6.5c3 3 3 8 0 11"/><path class="x" d="m17 9 5 6m0-6-5 6"/></svg>'
};
const handle = f => f.t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9.]/g, '');
const status = '<div class="ph-status"><b>9:41</b><span class="ph-island"></span><i></i></div>';
$('#phones').innerHTML = F.map(f => `
  <article class="phone" style="--r1:${f.ring[0]};--r2:${f.ring[1]}">
    <div class="ph-screen">
      ${status}
      <div class="ig-top">${ic.back}<b>${esc(handle(f))}</b>${ic.dots}</div>
      <div class="ig-scroll" data-lenis-prevent>
        <div class="ig-prof">
          <div class="ig-av">${f.logo ? `<img src="img/${f.logo}.jpg" alt="Logo de ${esc(f.t)}">` : `<span>${esc(f.ini)}</span>`}</div>
          <div class="ig-stats"><div><b>${f.grid.length}</b><span>publicaciones</span></div></div>
        </div>
        <div class="ig-bio"><b>${esc(f.t)}</b><span>${esc(f.tags.join(' · '))}</span><span class="by">Diseño: @jvcreativestudio_</span></div>
        <div class="ig-btns"><span>Seguir</span><span>Mensaje</span></div>
        <div class="ig-tabs"><i class="on">${ic.grid}</i><i>${ic.reels}</i><i>${ic.tag}</i></div>
        <div class="ig-grid">${f.grid.map((g, k) => `<button data-feed="${f.id}" data-k="${k}" data-cursor="Ver" aria-label="${esc(f.t)}: publicación ${k + 1}"><img src="img/t/${g}.jpg" alt="" loading="lazy"></button>`).join('')}</div>
      </div>
      <div class="ig-nav">${ic.home}${ic.search}${ic.add}${ic.reels}<span class="me"></span></div>
    </div>
    <div class="ph-cap"><h4>${esc(f.t)}</h4><p>${esc(f.d)}</p></div>
  </article>`).join('');

$('#reel-phones').innerHTML = R.map(r => `
  <figure class="phone reel">
    <div class="ph-screen">
      <video src="${r.src}" poster="img/${r.poster}.jpg" muted loop playsinline preload="none" aria-label="Reel: ${esc(r.t)}"></video>
      <div class="rl-top">${status}<b>Reels</b></div>
      <button class="rl-sound" aria-label="Activar sonido" data-cursor="Sonido">${ic.sound}</button>
    </div>
    <figcaption>${esc(r.t)}</figcaption>
  </figure>`).join('');
const vids = $$('#reel-phones video');
const vo = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { v.preload = 'auto'; if (!RM) v.play().catch(() => {}); } else v.pause();
}), { threshold: .35 });
vids.forEach(v => vo.observe(v));
$('#reel-phones').addEventListener('click', e => {
  const b = e.target.closest('.rl-sound'), ph = e.target.closest('.reel'); if (!ph) return;
  const v = $('video', ph);
  if (b) {
    const on = v.muted;
    vids.forEach(x => { x.muted = true; x.closest('.reel').classList.remove('sound'); });
    v.muted = !on; ph.classList.toggle('sound', on);
    b.setAttribute('aria-label', on ? 'Silenciar' : 'Activar sonido');
    if (on) v.play().catch(() => {});
  } else v.paused ? v.play().catch(() => {}) : v.pause();
});

/* visor de publicaciones */
const lb = document.createElement('div');
lb.id = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Publicación');
lb.innerHTML = `<button class="lb-x" aria-label="Cerrar">Cerrar <i>✕</i></button>
  <button class="lb-n lb-p" aria-label="Anterior">←</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="lb-n lb-f" aria-label="Siguiente">→</button>`;
document.body.append(lb);
let lbL = [], lbT = '', lbK = 0, lbFocus = null;
const lbShow = () => {
  const im = $('img', lb);
  im.src = `img/${lbL[lbK]}.jpg`; im.alt = `${lbT}, imagen ${lbK + 1}`;
  $('figcaption', lb).textContent = `${lbT} — ${lbK + 1} / ${lbL.length}`;
};
const lbOpen = (list, k, title) => {
  lbL = list; lbT = title; lbK = k; lbShow(); lbFocus = document.activeElement;
  lb.hidden = false; requestAnimationFrame(() => lb.classList.add('open'));
  if (window.__lenis) window.__lenis.stop();
  $('.lb-x', lb).focus({ preventScroll: true });
};
const lbClose = () => {
  if (lb.hidden) return;
  lb.classList.remove('open'); setTimeout(() => lb.hidden = true, 400);
  if (window.__lenis && $('#case').hidden) window.__lenis.start();
  lbFocus && lbFocus.focus({ preventScroll: true });
};
const lbStep = d => { const n = lbL.length; lbK = (lbK + d + n) % n; lbShow(); };
window.__lbOpen = lbOpen;
$('#phones').addEventListener('click', e => { const b = e.target.closest('[data-feed]'); if (!b) return; const f = F.find(x => x.id === b.dataset.feed); lbOpen(f.grid, +b.dataset.k, f.t); });
if (!FINE) $$('[data-touch]').forEach(el => el.textContent = el.dataset.touch);
lb.addEventListener('click', e => {
  if (e.target.closest('.lb-p')) lbStep(-1);
  else if (e.target.closest('.lb-f')) lbStep(1);
  else if (e.target.closest('.lb-x') || !e.target.closest('figure')) lbClose();
});
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lbClose(); else if (e.key === 'ArrowLeft') lbStep(-1); else if (e.key === 'ArrowRight') lbStep(1);
});

$('#svc').innerHTML = S.map((s, n) => `
  <div class="svc${n === 0 ? ' open' : ''}">
    <button type="button" aria-expanded="${n === 0}" aria-controls="svc-${n}">
      <span class="n">${pad(n + 1)}</span><h3>${esc(s.t)}</h3><span class="pm" aria-hidden="true"></span>
    </button>
    <div class="body" id="svc-${n}"><div><div class="inner"><p>${esc(s.d)}</p>${Array.isArray(s.img)
      ? `<div class="svc-imgs">${s.img.map(m => `<img src="img/t/${m}.jpg" alt="" loading="lazy">`).join('')}</div>`
      : `<img src="img/t/${s.img}.jpg" alt="" loading="lazy">`}</div></div></div>
  </div>`).join('');
$('#svc').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const it = b.parentElement, on = !it.classList.contains('open');
  $$('.svc').forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
  if (on) { it.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  setTimeout(() => ST && ST.refresh(), 750);
});

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!RM && window.Lenis) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  window.__lenis = lenis;
  if (G && ST) {
    lenis.on('scroll', ST.update);
    G.ticker.add(t => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  lenis.stop();
}
const goTo = sel => {
  const el = sel === '#inicio' ? 0 : $(sel);
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 });
  else (el === 0 ? window.scrollTo({ top: 0 }) : el.scrollIntoView());
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute('href'); if (h.length < 2 || !$(h)) return;
  e.preventDefault(); closeMenu(); goTo(h);
});

/* ---------- menu ---------- */
const menu = $('#menu'), burger = $('#burger');
function closeMenu() {
  if (!menu.classList.contains('open')) return;
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menú');
  setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 800);
}
burger.addEventListener('click', () => {
  if (menu.classList.contains('open')) return closeMenu();
  menu.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open')));
  burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Cerrar menú');
});

/* ---------- loader + intro ---------- */
const ldn = $('#ldn'), ldb = $('#ldb');
let shown = 0, target = 0, done = false;
const imgs = $$('.feat .fi > img, .feat .fit > img').slice(0, 2);
let loaded = 0; const bump = () => { loaded++; };
imgs.forEach(i => i.complete ? bump() : (i.addEventListener('load', bump), i.addEventListener('error', bump)));
const t0 = performance.now();
const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
let fontsOk = false; fontsReady.then(() => fontsOk = true);
function tick() {
  const el = performance.now() - t0;
  const real = (loaded / Math.max(1, imgs.length)) * .6 + (fontsOk ? .4 : 0);
  target = Math.min(real, el / 1400) * 100;
  if (el > 5000) target = 100;
  shown += (target - shown) * .12;
  if (target >= 100 && shown > 99.4) shown = 100;
  ldn.textContent = Math.round(shown); ldb.style.width = shown + '%';
  if (shown >= 100 && !done) { done = true; intro(); return; }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

function intro() {
  document.body.classList.remove('loading');
  window.dispatchEvent(new Event('jv:ready'));
  if (lenis) lenis.start();
  const L = $('#loader');
  if (!G || RM) { L.remove(); return; }
  const tl = G.timeline();
  tl.to(L, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' })
    .from('.hero-name .ln > span', { yPercent: 105, duration: 1.3, stagger: .1, ease: 'expo.out' }, '-=.45')
    .from('.hero-intro, .avail, .hero-foot', { y: 24, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out' }, '-=1')
    .from('.bar', { y: -30, opacity: 0, duration: 1, ease: 'expo.out' }, '<')
    .add(() => L.remove());
}

/* ---------- scroll animations ---------- */
$$('[data-split]').forEach(h => {
  const walk = n => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.append(w); return; }
          const o = document.createElement('span'); o.className = 'w';
          const i = document.createElement('span'); i.textContent = w; o.append(i); f.append(o);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
  };
  walk(h);
});

if (G && ST && !RM) {
  G.registerPlugin(ST);

  G.to('.hero-name .ln:first-child', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.hero-name .ln:last-child', { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.hero-top, .hero-foot', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: true } });

  $$('.ch').forEach(ch => {
    const kids = [...ch.children];
    G.timeline({ scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true } })
      .fromTo(kids, { opacity: 0, y: 90 }, { opacity: 1, y: 0, stagger: .06, ease: 'power2.out', duration: .4 })
      .to(kids, { opacity: 1, duration: .2 })
      .to(kids, { opacity: 0, y: -90, stagger: .04, ease: 'power2.in', duration: .4 });
  });

  $$('[data-split]').forEach(h => {
    G.from($$('.w > span', h), { yPercent: 110, duration: 1.2, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
  });

  $$('.feat').forEach(f => {
    const fi = $('.fi', f), media = $('.fi > img, .col, .fit', f);
    G.fromTo(fi, { clipPath: 'inset(18% 10% 18% 10% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'top 35%', scrub: true } });
    G.fromTo(media, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    G.from($$('.fm > *', f), { y: 40, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 70%' } });
  });

  G.from('.row', { y: 50, opacity: 0, stagger: .05, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#list', start: 'top 85%' } });
  G.from('.brand-row span', { y: 40, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.brands', start: 'top 80%' } });
  G.fromTo('.pimg img', { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.from('.stats > div', { y: 40, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });
  G.from('.edu li', { y: 30, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.edu', start: 'top 80%' } });
  G.from('.svc', { y: 40, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#svc', start: 'top 85%' } });
  G.from('.huge span', { yPercent: 60, opacity: 0, stagger: .1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 75%' } });

  addEventListener('load', () => ST.refresh());
}

/* ---------- cursor + peek ---------- */
if (FINE && !RM) {
  const c = $('#cursor'), lab = $('span', c), pk = $('#peek'), pi = $('img', pk);
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, px = mx, py = my, vx = 0;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; c.style.opacity = 1; }, { passive: true });
  document.addEventListener('pointerleave', () => c.style.opacity = 0);
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor]'), h = e.target.closest('a,button,.hero.grab');
    c.classList.toggle('lab', !!t); c.classList.toggle('hov', !t && !!h); c.classList.toggle('dk', !!(t && t.closest('.contact')));
    if (t) lab.textContent = t.dataset.cursor;
    const r = e.target.closest('[data-peek]');
    if (r) { if (pi.getAttribute('src') !== r.dataset.peek) pi.src = r.dataset.peek; pk.classList.add('on'); }
    else pk.classList.remove('on');
  });
  (function loop() {
    cx += (mx - cx) * .2; cy += (my - cy) * .2;
    const nx = px + (mx - px) * .09; vx = nx - px; px = nx; py += (my - py) * .09;
    c.style.transform = `translate(${cx}px,${cy}px)`;
    pk.style.transform = `translate(${px + 28}px,${py - pk.offsetHeight / 2}px) rotate(${Math.max(-12, Math.min(12, vx * .5))}deg) scale(${pk.classList.contains('on') ? 1 : .6})`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- case study ---------- */
const cs = $('#case'), cin = $('#case-in');
let lastFocus = null;
const fig = (p, f, k, c = '') => `<figure${c ? ` class="${c}"` : ''}><img src="img/${f}.jpg" alt="${esc(p.t)}, imagen ${k + 1}" loading="lazy"></figure>`;
function gallery(p) {
  if (p.g === 'mosaic') return `<div class="case-imgs mosaic" style="--big:${p.big};--a:${p.a}">${p.i.map((f, k) => fig(p, f, k, k === 0 ? 'big' : '')).join('')}</div>`;
  if (p.g === 'rows') { let k = 0; return `<div class="case-rows">${p.rows.map(r => `<div class="r">${r.map(f => fig(p, f, k++)).join('')}</div>`).join('')}</div>`; }
  if (p.g === 'mini') return `<div class="case-imgs mini">${p.i.map((f, k) => fig(p, f, k)).join('')}</div>`;
  return `<div class="case-imgs">${p.i.map((f, k) => fig(p, f, k, k === 0 ? 'wide' : '')).join('')}</div>`;
}
function openCase(id, push = true) {
  const n = P.findIndex(p => p.id === id); if (n < 0) return;
  const p = P[n], nx = P[(n + 1) % P.length];
  cin.innerHTML = `
    <header class="case-hero">
      <div class="bg"><img src="img/${cover(p)}.jpg" alt=""></div>
      <p class="kick">${esc(p.type)} · ${esc(p.tags.join(' · '))}</p>
      <h2 id="case-t">${esc(p.t)}</h2>
    </header>
    <div class="case-meta">
      <div><span>Tipo</span><b>${esc(p.type)}</b></div>
      <div><span>Disciplina</span><b>${esc(p.tags.join(', '))}</b></div>
      <div><span>Rol</span><b>${esc(p.role || 'Diseño')}</b></div>
      <div><span>Piezas</span><b>${p.i.length} ${p.i.length > 1 ? 'imágenes' : 'imagen'}</b></div>
    </div>
    <div class="case-desc">
      <p class="kick">El proyecto</p>
      <div><p>${esc(p.d)}</p>${p.l ? `<a class="case-link" href="${p.l.h}" target="_blank" rel="noopener">${esc(p.l.t)} ↗</a>` : ''}</div>
    </div>
    ${gallery(p)}
    <button class="case-next" data-next="${nx.id}" data-cursor="Siguiente"><span>Siguiente proyecto</span><b>${esc(nx.t)}</b></button>`;
  $$('.case-rows img', cin).forEach(im => {
    const set = () => { im.parentElement.style.flex = `${im.naturalWidth / im.naturalHeight} 1 0`; };
    im.complete ? set() : im.addEventListener('load', set);
  });
  $$('.case-imgs:not(.mosaic):not(.mini) img', cin).forEach(im => {
    const set = () => { if (im.naturalWidth > im.naturalHeight * 1.2) im.parentElement.classList.add('wide'); };
    im.complete ? set() : im.addEventListener('load', set);
  });
  if (cs.hidden) lastFocus = document.activeElement;
  cs.hidden = false; cs.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => cs.classList.add('open')));
  if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';
  if (push && location.hash !== '#' + p.id) history.pushState(null, '', '#' + p.id);
  setTimeout(() => $('#case-x').focus({ preventScroll: true }), 50);
}
function closeCase(push = true) {
  if (cs.hidden) return;
  cs.classList.remove('open');
  setTimeout(() => { cs.hidden = true; cin.innerHTML = ''; }, 900);
  if (lenis) lenis.start(); else document.body.style.overflow = '';
  if (push && location.hash) history.pushState(null, '', location.pathname + location.search);
  lastFocus && lastFocus.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const b = e.target.closest('.feat,.row'); if (b) return openCase(b.dataset.id);
  const nx = e.target.closest('[data-next]'); if (nx) openCase(nx.dataset.next);
});
$('#case-x').addEventListener('click', () => closeCase());
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#lb').hidden) { closeCase(); closeMenu(); } });
cin.addEventListener('click', e => {
  const im = e.target.closest('.case-imgs img, .case-rows img'); if (!im) return;
  const p = P.find(x => x.id === location.hash.slice(1)); if (!p) return;
  const all = $$('.case-imgs img, .case-rows img', cin);
  const list = all.map(x => x.getAttribute('src').replace(/^img\//, '').replace(/\.jpg$/, ''));
  window.__lbOpen(list, all.indexOf(im), p.t);
});
const route = () => { const h = location.hash.slice(1); if (P.some(p => p.id === h)) openCase(h, false); else closeCase(false); };
addEventListener('hashchange', route);
addEventListener('popstate', route);
addEventListener('jv:ready', route, { once: true });

/* ---------- contact ---------- */
const clock = $('#clock');
const fmt = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: 'America/Argentina/Buenos_Aires' });
const tickClock = () => { clock.textContent = fmt.format(new Date()) + ' (GMT−3)'; };
tickClock(); setInterval(tickClock, 1000);
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('joakofvittar@gmail.com'); b.textContent = '¡Copiado!'; }
  catch { b.textContent = 'joakofvittar@gmail.com'; }
  setTimeout(() => b.textContent = 'Copiar mail', 2200);
});
}
