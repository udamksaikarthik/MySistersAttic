/* ====  Sticky Nav  ==== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

/* ====  Mobile Menu  ==== */
const toggle = document.getElementById('menuToggle');
const links  = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  links.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    toggle.classList.remove('active');
    links.classList.remove('open');
  });
});

/* ====  Reveal on Scroll  ==== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ====  Gallery Slider  ==== */
(function () {
  const track    = document.getElementById('galleryTrack');
  const prevBtn  = document.getElementById('galleryPrev');
  const nextBtn  = document.getElementById('galleryNext');
  const counter  = document.getElementById('galleryCurrent');
  const total    = track.children.length;
  let current    = 0;

  function visibleCount() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 980) return 2;
    return 3;
  }

  function update() {
    const vis     = visibleCount();
    const gap     = 16;
    const vpWidth = track.parentElement.clientWidth;
    const slideW  = (vpWidth - gap * (vis - 1)) / vis;
    track.style.transform = `translateX(-${current * (slideW + gap)}px)`;
    counter.textContent   = String(current + 1).padStart(2, '0');
    prevBtn.disabled      = current === 0;
    nextBtn.disabled      = current >= total - vis;
  }

  prevBtn.addEventListener('click', () => { if (current > 0) { current--; update(); } });
  nextBtn.addEventListener('click', () => { if (current < total - visibleCount()) { current++; update(); } });
  window.addEventListener('resize', update);
  update();
})();

/* ====  Year  ==== */
document.getElementById('year').textContent = new Date().getFullYear();
