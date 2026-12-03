/* 首頁：捲動到區塊時依序浮現。只依 class 找元素，
   所以「最新動態」被 site_sync 重新產生後一樣會套用；沒有 JS 時內容照常顯示。 */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var groups = ['.home .sec-head', '.home .home-news .btn', '.home .news-row', '.home .pillar', '.home .cta'];
  var vh = window.innerHeight || document.documentElement.clientHeight;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add('is-in');
      // 進場結束後拿掉屬性，讓元件原本的滑鼠互動動畫（transition）恢復
      setTimeout(function () {
        el.removeAttribute('data-reveal');
        el.classList.remove('is-in');
        el.style.transitionDelay = '';
      }, 1500);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  groups.forEach(function (sel) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el, i) {
      if (el.getBoundingClientRect().top < vh * 0.9) return;   // 一開始就在畫面內的不藏
      el.setAttribute('data-reveal', '');
      el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
      io.observe(el);
    });
  });
})();
