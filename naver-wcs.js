// 네이버 검색광고 전환추적(프리미엄 로그분석). 방문을 기록하고, 전화 버튼을 누르면 전환 1건을 보냅니다.
if (window.wcs) {
  if (!window.wcs_add) window.wcs_add = {};
  window.wcs_add.wa = 's_48ec4f7dd2c1';
  if (!window._nasa) window._nasa = {};
  window.wcs.inflow('baroah.co.kr');
  window.wcs_do(window._nasa);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) window.wcs.trans({ type: 'custom001' });
  }, true);
}
