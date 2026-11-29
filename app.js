const toast = document.querySelector('.toast');
let toastTimer;

function notify(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

async function copy(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    notify(message);
  } catch {
    notify('Could not copy. Please try again.');
  }
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', () => copy(button.dataset.copy, `${button.dataset.copy} copied`));
});

document.querySelector('#copy-palette').addEventListener('click', () => copy(
  ':root {\n  --qori-olive: #4A6131;\n  --qori-sage: #E3E8DD;\n  --qori-gold: #F5D887;\n  --qori-ivory: #F5F0E4;\n  --qori-white: #FFFFFF;\n}',
  'Palette copied as CSS'
));

const logoColorNames = { gold: 'brand gold', white: 'white', black: 'black' };
const logoSwatches = document.querySelectorAll('button[data-logo-color]');

logoSwatches.forEach(button => {
  button.addEventListener('click', () => {
    const color = button.dataset.logoColor;
    const colorName = logoColorNames[color];
    document.querySelector('#logos').dataset.logoColor = color;
    logoSwatches.forEach(swatch => {
      swatch.setAttribute('aria-pressed', String(swatch === button));
    });
    document.querySelectorAll('[data-logo]').forEach(card => {
      const name = card.dataset.logo;
      const asset = color === 'gold' ? name : `${name}-${color}`;
      const image = card.querySelector('img');
      image.src = `/assets/${asset}.svg`;
      image.alt = `${card.dataset.logoName} in ${colorName}`;
      card.querySelectorAll('[data-format]').forEach(link => {
        const format = link.dataset.format;
        link.href = `/assets/${asset}.${format}`;
        link.download = `${name}-${color}.${format}`;
        link.setAttribute('aria-label', `Download ${card.dataset.logoName} in ${colorName} as ${format.toUpperCase()}`);
      });
    });
  });
});

const navLinks = [...document.querySelectorAll('.section-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let scrollQueued = false;

function updateNavigation() {
  const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 140) active = section;
  }
  if (atBottom) active = sections.at(-1);
  navLinks.forEach(link => {
    const selected = link.hash === `#${active.id}`;
    link.classList.toggle('is-active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollQueued = false;
}

window.addEventListener('scroll', () => {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateNavigation);
  }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();
