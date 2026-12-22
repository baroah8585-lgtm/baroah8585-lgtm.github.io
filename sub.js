(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 if(reduce.matches)return;
 document.documentElement.classList.add('px-on');
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.08});
 for(const el of document.querySelectorAll('.ck-card,.dr,.ph-shots figure,.ck-head h2,.faq h2')){el.classList.add('rv');io.observe(el)}
 const head=document.querySelector('.pg-head .ph-media'),shots=[...document.querySelectorAll('.ph-shots img')];
 let busy=false;
 const frame=()=>{busy=false;const vh=innerHeight,k=innerWidth<860?.55:1;
  if(head)head.style.transform=`translate3d(0,${(Math.min(scrollY,700)*.22*k).toFixed(1)}px,0)`;
  for(const m of document.querySelectorAll('.ph-band .ph-media')){const r=m.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;m.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)/vh*-110*k).toFixed(1)}px,0)`}
  for(const im of shots){const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;
   im.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)/vh*-28).toFixed(1)}px,0) scale(1.14)`}};
 const req=()=>{if(!busy){busy=true;requestAnimationFrame(frame)}};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
})();
