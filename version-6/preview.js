const carousel = document.querySelector('.bento-swiper');
const track = carousel.querySelector('.swiper-wrapper');
const slides = [...track.children];
const pagination = carousel.querySelector('.swiper-pagination');
const pageCount = Math.min(slides.length, 5);

for (let index = 0; index < pageCount; index += 1) {
  const bullet = document.createElement('button');
  bullet.type = 'button';
  bullet.className = 'swiper-pagination-bullet';
  bullet.setAttribute('aria-label', `Баннер ${index + 1}`);
  bullet.addEventListener('click', () => {
    track.scrollTo({ left: slides[index].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
  });
  pagination.append(bullet);
}

function updatePagination() {
  const step = slides[1]?.offsetLeft - slides[0].offsetLeft || 1;
  const active = Math.min(Math.round(track.scrollLeft / step), pageCount - 1);
  [...pagination.children].forEach((bullet, index) => {
    bullet.classList.toggle('swiper-pagination-bullet-active', index === active);
    bullet.setAttribute('aria-current', index === active ? 'true' : 'false');
  });
}

track.addEventListener('scroll', updatePagination, { passive: true });
updatePagination();

const header = document.querySelector('.v7-header');
const shell = header.parentElement;
const menuToggle = document.querySelector('.mobile-panel .menu-toggle');

function setMenu(open) {
  shell.classList.toggle('-menu-opened', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle?.addEventListener('click', () => {
  setMenu(!shell.classList.contains('-menu-opened'));
});
header.querySelector('.menu-header .close-menu')?.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && shell.classList.contains('-menu-opened')) {
    setMenu(false);
    menuToggle.focus();
  }
});

const cookieBanner = document.querySelector('#preview-cookies');
const cookiePreference = 'dsk-preview-cookies';

try {
  cookieBanner.hidden = localStorage.getItem(cookiePreference) === 'accepted';
} catch {
  // The banner can still be dismissed when storage is unavailable.
}

cookieBanner.querySelector('button').addEventListener('click', () => {
  cookieBanner.hidden = true;
  try {
    localStorage.setItem(cookiePreference, 'accepted');
  } catch {
    // Dismissal still applies to the current page.
  }
});
