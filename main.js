/* ============================================================
   ROCK6 GLOBAL — main.js  (shared across all pages)
   ============================================================ */

/* ── NAV scroll + hamburger ── */
const nav       = document.querySelector('nav');
const hamburger = document.querySelector('.hamburger');
const navMobile = document.querySelector('.nav-mobile');

window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive:true });

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMobile.classList.toggle('open');
    document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
  });
}

document.querySelectorAll('.nav-mobile a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMobile.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* Active link */
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

/* ── Scroll Reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => revealObs.observe(el));

/* ── Count-Up Animation ── */
function animateCount(el) {
  const target   = parseFloat(el.dataset.target);
  const suffix   = el.dataset.suffix  || '';
  const prefix   = el.dataset.prefix  || '';
  const duration = 2000;
  const start    = performance.now();
  const isFloat  = target % 1 !== 0;

  (function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const e = 1 - Math.pow(1 - p, 3);          // ease-out cubic
    const v = isFloat ? (e * target).toFixed(1) : Math.floor(e * target);
    el.textContent = prefix + Number(v).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = '1';
      animateCount(e.target);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => countObs.observe(el));

/* ── Loader (home only) ── */
const loader = document.getElementById('loader');
if (loader) {
  document.body.style.overflow = 'hidden';

  // spawn road particles
  const road = loader.querySelector('.ld-road-wrap');
  if (road) {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const p = document.createElement('div');
        p.style.cssText = `position:absolute;bottom:0;left:${20+Math.random()*55}%;width:3px;height:3px;background:var(--teal-light);border-radius:50%;animation:ldPart .4s ease-out forwards;opacity:0`;
        road.appendChild(p);
      }, 500 + i * 90);
    }
  }

  setTimeout(() => {
    loader.classList.add('ld-exit');
    setTimeout(() => {
      loader.style.display = 'none';
      document.body.style.overflow = '';
    }, 650);
  }, 2000);
}

/* ── 3D Tilt on cards ── */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `perspective(700px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

/* ── Custom cursor (desktop only) ── */
if (window.innerWidth > 1024) {
  const dot  = Object.assign(document.createElement('div'), { style: 'position:fixed;width:7px;height:7px;background:var(--teal);border-radius:50%;pointer-events:none;z-index:9997;transform:translate(-50%,-50%);transition:transform .15s;mix-blend-mode:multiply;opacity:.7' });
  const ring = Object.assign(document.createElement('div'), { style: 'position:fixed;width:30px;height:30px;border:1.5px solid rgba(0,169,143,.35);border-radius:50%;pointer-events:none;z-index:9996;transform:translate(-50%,-50%);transition:all .22s ease' });
  document.body.append(dot, ring);

  document.addEventListener('mousemove', e => {
    dot.style.left  = ring.style.left  = e.clientX + 'px';
    dot.style.top   = ring.style.top   = e.clientY + 'px';
  });
  document.querySelectorAll('a,button,.btn,.card,.ind-card,.ind-home-card').forEach(el => {
    el.addEventListener('mouseenter', () => { dot.style.transform='translate(-50%,-50%) scale(2.2)'; ring.style.transform='translate(-50%,-50%) scale(1.6)'; ring.style.borderColor='rgba(0,169,143,.65)' });
    el.addEventListener('mouseleave', () => { dot.style.transform='translate(-50%,-50%)'; ring.style.transform='translate(-50%,-50%)'; ring.style.borderColor='rgba(0,169,143,.35)' });
  });
}

/* ── Scroll to top button behavior ── */
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  const toggle = () => scrollTopBtn.classList.toggle('show', window.scrollY > 220);
  window.addEventListener('scroll', toggle, { passive: true });
  // initial state
  toggle();
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  // keyboard accessibility: Enter / Space
  scrollTopBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
}
