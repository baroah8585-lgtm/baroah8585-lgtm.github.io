// 여덟 페이지가 함께 쓰는 동작: 휴대폰 메뉴 닫기, 홈의 장비 더 보기.
// 이 파일이 없어도 메뉴는 열리고 장비는 모두 보인다.
(() => {
  const menu = document.querySelector('.mnb');
  if (menu) {
    const close = () => { menu.open = false; };
    menu.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (menu.open) { close(); menu.querySelector('summary').focus(); }
      else if (document.activeElement.closest('.gnb .sub')) document.activeElement.blur();
    });
    matchMedia('(min-width:981px)').addEventListener('change', close);
  }

  const box = document.querySelector('.eq-all'), more = document.querySelector('.eq-more');
  if (box && more) {
    const btn = more.querySelector('button');
    const rest = box.querySelectorAll('.eq:not(.rep)').length;
    const set = fold => {
      box.classList.toggle('fold', fold);
      btn.setAttribute('aria-expanded', String(!fold));
      btn.textContent = fold ? `장비 ${rest}종 더 보기` : '장비 접기';
      dispatchEvent(new Event('resize'));
    };
    btn.addEventListener('click', () => {
      const fold = !box.classList.contains('fold');
      set(fold);
      if (fold) document.getElementById('facility').scrollIntoView();
    });
    more.hidden = false;
    set(true);
  }
})();
