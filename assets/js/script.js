// Dr BRC Clinic @ Home — scripts

// Footer year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Hero slider
  const slider = document.getElementById('heroSlider');
  if (slider) initSlider(slider);
});

function initSlider(slider){
  const slides = Array.from(slider.querySelectorAll('.slide'));
  if (!slides.length) return;

  const dotsHolder = document.getElementById('sliderDots');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');
  let idx = 0;
  let timer;

  // Build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Go to slide ${i+1}`);
    if (i === 0) b.classList.add('active');
    b.addEventListener('click', () => go(i, true));
    dotsHolder.appendChild(b);
  });

  function go(n, manual){
    slides[idx].classList.remove('active');
    dotsHolder.children[idx].classList.remove('active');
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add('active');
    dotsHolder.children[idx].classList.add('active');
    if (manual) resetTimer();
  }

  function next(){ go(idx + 1); }
  function prev(){ go(idx - 1, true); }

  function start(){ timer = setInterval(next, 5000); }
  function resetTimer(){ clearInterval(timer); start(); }

  prevBtn && prevBtn.addEventListener('click', prev);
  nextBtn && nextBtn.addEventListener('click', () => { next(); resetTimer(); });

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', start);

  start();
}
