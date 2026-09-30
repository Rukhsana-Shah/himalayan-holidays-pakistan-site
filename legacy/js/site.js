// Himalayan Holidays Pakistan — shared behaviour (all pages)
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll); onScroll();

const navLinks = document.getElementById('navLinks');
document.getElementById('hamburger').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Lightbox for any link inside [data-lightbox]
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  document.querySelectorAll('[data-lightbox] a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    lbImg.src = a.getAttribute('href');
    lbImg.alt = a.querySelector('img').alt;
    lightbox.classList.add('open');
  }));
  lightbox.addEventListener('click', e => { if (e.target !== lbImg) lightbox.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });
}
