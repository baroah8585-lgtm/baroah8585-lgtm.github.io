(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.documentElement.classList.add('px-on');
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.08});
 for(const el of document.querySelectorAll('.ck-card,.dr,.ph-shots figure,.ck-head h2,.faq h2,.dt-sign,.dt-step,.dt-eq')){el.classList.add('rv');io.observe(el)}
 const head=document.querySelector('.pg-head .ph-media'),copy=document.querySelector('.pg-head>.wrap'),
  shots=[...document.querySelectorAll('.ph-shots img')],eqbs=[...document.querySelectorAll('.eqb')],bands=[...document.querySelectorAll('.dz')],labs=[...document.querySelectorAll('.lab')],
  signs=[...document.querySelectorAll('.dt-sign')],steps=[...document.querySelectorAll('.dt-step')],dbands=[...document.querySelectorAll('.dt-band')];
 let y=scrollY,raf=0;
 const move=(el,x,yy,s)=>{el.style.transform=`translate3d(${x.toFixed(1)}px,${yy.toFixed(1)}px,0)`+(s?` scale(${s.toFixed(4)})`:'')};
 // y는 실제 스크롤을 부드럽게 따라간다. 모든 움직임을 y 기준으로 계산해 함께 미끄러지듯 멈춘다.
 const frame=()=>{
  const d=scrollY-y;y+=Math.abs(d)<.5?d:d*.12;
  const vh=innerHeight,k=innerWidth<860?.6:1,lag=scrollY-y;
  const at=el=>{const r=el.getBoundingClientRect(),top=r.top+lag;return top+r.height<-80||top>vh+80?null:(top+r.height/2-vh/2)/vh};
  if(head){const t=Math.min(y,700);move(head,0,t*.24*k,1+t*.00012);
   move(copy,0,t*.09*k);copy.style.opacity=Math.max(.35,1-Math.max(0,t-160)/420).toFixed(3)}
  for(const b of eqbs){const c=at(b);if(c===null)continue;move(b.querySelector('.eqb-shot'),0,c*170*k);move(b.querySelector('.eqb-word'),c*-200*k,0)}
  for(const im of shots){const c=at(im.parentElement);if(c!==null)move(im,0,c*-28,1.14)}
  for(const b of bands){const c=at(b);if(c===null)continue;
   move(b.querySelector('img'),0,c*-120*k,1.06+Math.min(Math.abs(c),1)*.08);move(b.querySelector('p'),0,c*46*k)}
  for(const b of labs){const c=at(b);if(c===null)continue;const m=innerWidth<=800;
   move(b.querySelector('.lab-img'),0,c*(m?-24:-70),m?0:1.02+Math.min(Math.abs(c),1)*.03);move(b.querySelector('.lab-copy'),0,c*(m?20:90))}
  // 치과 카드: 두 열이 서로 다른 속도로, 아이콘은 카드보다 조금 더 늦게 (translate 는 등장 효과의 transform 과 겹치지 않는다)
  signs.forEach((b,i)=>{const c=at(b.parentElement);if(c!==null)b.style.translate=`0 ${(c*(i%2?64:20)*k).toFixed(1)}px`});
  for(const b of steps){const c=at(b);if(c===null)continue;b.style.translate=`0 ${(c*26*k).toFixed(1)}px`;b.querySelector('span').style.translate=`0 ${(c*-14*k).toFixed(1)}px`}
  // 장비 띠: 글과 장비마다 다른 속도(data-speed)로 움직인다
  for(const b of dbands){const c=at(b);if(c===null)continue;const s=Math.max(-1,Math.min(1,c))*k;
   for(const el of b.querySelectorAll('[data-speed]'))el.style.translate=`0 ${(s*el.dataset.speed*(innerWidth<900?.4:1)).toFixed(1)}px`}
  raf=y===scrollY?0:requestAnimationFrame(frame)};
 const req=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
})();
