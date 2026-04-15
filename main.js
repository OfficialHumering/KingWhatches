    const swiper = new Swiper('.mySwiper', {
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      speed: 800,
      on: {
        init() { syncBodyBg(this.slides[this.activeIndex]); updateDots(this); },
        slideChange() { syncBodyBg(this.slides[this.activeIndex]); updateDots(this); }
      }
    });

    // Привязка стрелок рядом с картинкой
    function bindSideNav() {
      document.querySelectorAll('.navPrev').forEach(btn => {
        btn.addEventListener('click', () => swiper.slidePrev());
      });
      document.querySelectorAll('.navNext').forEach(btn => {
        btn.addEventListener('click', () => swiper.slideNext());
      });
    }
    bindSideNav();

    // Синхронизируем фон body с data-bg активного слайда
    function syncBodyBg(slideEl) {
      if (!slideEl) return;
      const bg = slideEl.getAttribute('data-bg') || getComputedStyle(slideEl).background;
      document.body.style.background = bg;
    }

    // Обновляем точки под каждой картинкой (каждый .dots содержит 3 точки)
    function updateDots(sw) {
      const idx = sw.realIndex || 0;
      document.querySelectorAll('.dots').forEach(dots => {
        dots.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
      });
    }

    // Останавливаем autoplay при наведении на стрелки (опционально)
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('.navPrev') || e.target.closest('.navNext')) swiper.autoplay.stop();
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('.navPrev') || e.target.closest('.navNext')) swiper.autoplay.start();
    });