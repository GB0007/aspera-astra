(function () {
  const sky = document.getElementById('night-sky');
  if (!sky) return;

  const belowHero = sky.dataset.belowHero === 'true';
  const track = document.createElement('div');
  track.className = 'night-sky__track';
  sky.appendChild(track);

  function seededRandom(seed) {
    let state = seed % 233280;
    return function next() {
      state = (state * 9301 + 49297) % 233280;
      return state / 233280;
    };
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function getHeroEnd(vh) {
    const hero = document.querySelector('.hero');
    if (hero) {
      return hero.offsetTop + hero.offsetHeight + vh * 0.03;
    }
    return vh * 1.02;
  }

  function createStar(rng, x, y) {
    const star = document.createElement('span');
    const roll = rng();
    const size = roll > 0.92 ? 4 : roll > 0.72 ? 3.25 : roll > 0.4 ? 2.5 : 1.75;
    const opacity = 0.28 + rng() * 0.72;

    star.className = 'night-sky__star';
    if (size >= 2.75) star.classList.add('night-sky__star--bright');
    if (rng() > 0.55) star.classList.add('night-sky__star--twinkle');

    star.style.left = x + 'px';
    star.style.top = y + 'px';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.setProperty('--star-opacity', opacity.toFixed(3));
    star.style.opacity = opacity.toFixed(3);

    if (star.classList.contains('night-sky__star--twinkle')) {
      star.style.setProperty('--twinkle-duration', (3 + rng() * 4).toFixed(2) + 's');
      star.style.setProperty('--twinkle-delay', (rng() * 5).toFixed(2) + 's');
    }

    track.appendChild(star);
  }

  function scatter() {
    track.innerHTML = '';

    const docHeight = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    const viewWidth = window.innerWidth;
    const vh = window.innerHeight;
    const startY = belowHero ? getHeroEnd(vh) : 0;
    const endY = docHeight - vh * 0.04;
    const span = Math.max(endY - startY, vh * 0.4);

    track.style.height = docHeight + 'px';

    const rng = seededRandom(Math.floor(viewWidth * 13 + docHeight * 7 + 911));
    const count = clamp(Math.floor(span * viewWidth / 4200), 130, 280);

    for (let i = 0; i < count; i += 1) {
      createStar(rng, rng() * viewWidth, startY + rng() * span);
    }
  }

  function update() {
    track.style.transform = 'translate3d(0,' + (-window.scrollY) + 'px,0)';
  }

  function rebuild() {
    scatter();
    update();
  }

  rebuild();
  window.addEventListener('scroll', function () {
    requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener('resize', rebuild);
  window.addEventListener('load', rebuild);
})();
