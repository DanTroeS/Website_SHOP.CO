// js/script.js
const root = document.querySelector('.reviews .swiper');
const count = root ? root.querySelectorAll('.swiper-slide').length : 0;

const reviewsSwiper = new Swiper('.reviews .swiper', {
  slidesPerView: 'auto',      // берём ширину из CSS
  centeredSlides: true,
  spaceBetween: 20,
  loop: count > 1,
  watchOverflow: true,
  navigation: {
    nextEl: '.reviews .reviews__nav .swiper-button-next',
    prevEl: '.reviews .reviews__nav .swiper-button-prev',
  },
});

(function () {
  const menu = document.getElementById('burgerMenu');
  const openBtn = document.getElementById('burgerOpen');
  const closeBtn = document.getElementById('burgerClose');
  if (!menu || !openBtn || !closeBtn) return;

  const overlay = menu.querySelector('.burger__menu__overlay');

  function openMenu() {
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });
})();