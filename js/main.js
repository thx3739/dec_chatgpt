// 페이지 동작을 담당하는 JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // 모바일 메뉴 열기/닫기
  const menuButton = document.querySelector('.mobile-menu-button');
  const nav = document.querySelector('.main-nav');

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });

  // 메뉴 링크를 누르면 모바일 메뉴 닫기
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });

  // Swiper는 모바일에서만 켜고, 큰 화면에서는 카드 3개를 나란히 표시
  let menuSwiper = null;
  const startOrStopSwiper = () => {
    const isMobile = window.matchMedia('(max-width: 600px)').matches;
    if (isMobile && !menuSwiper) {
      menuSwiper = new Swiper('.menu-swiper', {
        slidesPerView: 1.18,
        spaceBetween: 14,
        centeredSlides: false,
        pagination: { el: '.menu-swiper .swiper-pagination', clickable: true },
        breakpoints: { 420: { slidesPerView: 1.35 } }
      });
    } else if (!isMobile && menuSwiper) {
      menuSwiper.destroy(true, true);
      menuSwiper = null;
    }
  };
  startOrStopSwiper();
  window.addEventListener('resize', startOrStopSwiper);
});
