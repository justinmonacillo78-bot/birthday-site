/* ============ SPLASH ============ */
const splash = document.getElementById('splash');
const beginBtn = document.getElementById('beginBtn');
const mainContent = document.getElementById('mainContent');

beginBtn.addEventListener('click', () => {
  startMusic();
  splash.classList.add('hidden');
  mainContent.classList.add('visible');
  setTimeout(() => {
    createConfetti();
    splash.style.display = 'none';
  }, 900);
});

/* ============ MUSIC ============ */
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let userPaused = false;

function startMusic() {
  if (!music || !music.querySelector('source').src) return;
  music.volume = 0;
  music.play().then(() => {
    fadeInMusic(0.4, 2000);
    musicBtn.textContent = '🔊';
  }).catch(() => { musicBtn.textContent = '🔇'; });
}

function fadeInMusic(target = 0.4, duration = 2000) {
  music.volume = 0;
  const steps = 40, stepTime = duration / steps;
  let current = 0;
  const timer = setInterval(() => {
    current += target / steps;
    if (current >= target) { music.volume = target; clearInterval(timer); }
    else { music.volume = current; }
  }, stepTime);
}

musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(() => {});
    musicBtn.textContent = '🔊';
    userPaused = false;
  } else {
    music.pause();
    musicBtn.textContent = '🔇';
    userPaused = true;
  }
});

// Pause music during video, resume after
document.querySelectorAll('video').forEach(vid => {
  vid.addEventListener('play', () => {
    if (!music.paused) { music.pause(); vid.dataset.musicWasPlaying = 'true'; }
  });
  vid.addEventListener('pause', () => {
    if (vid.dataset.musicWasPlaying === 'true' && !userPaused) {
      music.play().catch(() => {});
      vid.dataset.musicWasPlaying = 'false';
    }
  });
  vid.addEventListener('ended', () => {
    if (vid.dataset.musicWasPlaying === 'true' && !userPaused) {
      music.play().catch(() => {});
      vid.dataset.musicWasPlaying = 'false';
    }
  });
});

/* ============ SLIDESHOW ============ */
let slideIndex = 0;
const slides = document.querySelectorAll('#slides img');
const dotsContainer = document.getElementById('dots');

slides.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => showSlide(i));
  dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll('span');

function showSlide(i) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  slideIndex = (i + slides.length) % slides.length;
  slides[slideIndex].classList.add('active');
  dots[slideIndex].classList.add('active');
}
function changeSlide(step) { showSlide(slideIndex + step); }
showSlide(0);
setInterval(() => changeSlide(1), 4000);

/* ============ FADE IN ON SCROLL ============ */
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

sections.forEach(s => {
  s.style.opacity = 0;
  s.style.transform = 'translateY(30px)';
  s.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  observer.observe(s);
});

/* ============ CONFETTI ============ */
function createConfetti() {
  const colors = ['#d6336c', '#ffd1dc', '#ffe4e1', '#b03060', '#ffb6c1'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.style.cssText = `
      position: fixed; top: -10px; left: ${Math.random() * 100}vw;
      width: 8px; height: 14px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      opacity: 0.9; z-index: 9999; pointer-events: none;
      border-radius: 2px; transform: rotate(${Math.random() * 360}deg);
    `;
    document.body.appendChild(piece);
    const duration = 2500 + Math.random() * 2000;
    piece.animate([
      { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
      { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration, easing: 'ease-in' }).onfinish = () => piece.remove();
  }
}