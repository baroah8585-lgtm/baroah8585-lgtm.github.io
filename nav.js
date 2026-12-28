// 모든 페이지가 함께 쓰는 동작: 휴대폰 메뉴 닫기, 홈의 장비 더 보기, 길찾기 지도 창, 쇼츠 재생 창.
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

  // 휴대폰 아래 줄의 길찾기: 지도 창을 띄운다. 지도는 처음 누를 때만 불러오고, 창을 못 띄우는 브라우저에서는 네이버 지도로 간다.
  const way = document.querySelector('.mbar a[href^="https://map.naver.com/"]');
  if (way && window.HTMLDialogElement) {
    let d;
    const build = () => {
      d = document.createElement('dialog');
      d.className = 'mapd';
      d.setAttribute('aria-labelledby', 'mapd-t');
      d.innerHTML = `<div class="mapd-h"><h2 id="mapd-t">오시는 길</h2><button type="button" aria-label="닫기"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button></div>
<iframe src="/map/" title="송파바로동물병원 약도 (카카오맵)"></iframe>
<div class="mapd-f"><p>서울 송파구 새말로 125, 1층 (어은회관)<small>지번 문정동 85 · 건물 주차장 무료 이용</small></p><div><a class="btn pri" href="${way.href}">네이버 지도</a><a class="btn" href="https://map.kakao.com/?q=${encodeURIComponent('송파바로동물병원')}">카카오맵</a></div></div>`;
      document.body.append(d);
      d.querySelector('button').addEventListener('click', () => d.close());
      d.addEventListener('click', e => {
        const r = d.getBoundingClientRect();
        if (e.target === d && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) d.close();
      });
    };
    way.setAttribute('aria-haspopup', 'dialog');
    way.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (!d) build();
      d.showModal();
    });
  }

  // 쇼츠 카드: 누르면 창을 띄워 그 자리에서 재생한다. 유튜브는 누를 때만 불러오고, 닫으면 지운다. 창을 못 띄우면 유튜브로 간다.
  if (window.HTMLDialogElement) {
    let v;
    const build = () => {
      v = document.createElement('dialog');
      v.className = 'mapd vidd';
      v.setAttribute('aria-labelledby', 'vidd-t');
      v.innerHTML = `<div class="mapd-h"><h2 id="vidd-t">쇼츠 영상</h2><button type="button" aria-label="닫기"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button></div>
<div class="mapd-f"><div><a class="btn pri" href="tel:024008575">전화 문의</a><a class="btn" target="_blank" rel="noopener noreferrer">유튜브로 보기</a></div></div>`;
      document.body.append(v);
      v.querySelector('button').addEventListener('click', () => v.close());
      v.addEventListener('close', () => v.querySelector('iframe')?.remove());
      v.addEventListener('click', e => {
        const r = v.getBoundingClientRect();
        if (e.target === v && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) v.close();
      });
    };
    document.querySelectorAll('a.vd').forEach(a => {
      const id = a.href.split('/shorts/')[1];
      a.setAttribute('aria-haspopup', 'dialog');
      a.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        if (!v) build();
        const f = document.createElement('iframe');
        f.title = a.querySelector('b').textContent;
        f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;
        v.querySelector('.mapd-h').after(f);
        v.querySelector('.btn:not(.pri)').href = a.href;
        v.showModal();
      });
    });
  }
})();
