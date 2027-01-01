// Public milestones only. Exact usage never reaches the browser.
(() => {
  const levelText=$('#pixel-caption b');
  const storageKey='doyoung-pixel-level';
  const valid=n=>Number.isSafeInteger(n)&&n>=1&&n<=9999;
  const tokensText=$('.pixel-tokens');
  const tokensKey='doyoung-pixel-billions';
  const validB=n=>Number.isSafeInteger(n)&&n>0&&n<=99999;
  let level=103,billions=10;
  try {
    const saved=Number(localStorage.getItem(storageKey));
    if(valid(saved))level=Math.max(level,saved);
    const cachedB=Number(localStorage.getItem(tokensKey));
    if(validB(cachedB))billions=Math.max(billions,cachedB);
  } catch {}
  const accessory=n=>'<svg aria-hidden="true" viewBox="0 0 88 66">'+pixelLook(n).art+'</svg>';
  function redraw(){
    $('.hat',mascot).innerHTML=accessory(level);
    levelText.textContent='Lv. '+level;
    tokensText.textContent=billions+'B+ Tokens';
  }
  redraw();
  if(location.protocol==='https:' || location.protocol==='http:'){
    fetch('https://raw.githubusercontent.com/ohdoyoung/ohdoyoung/main/level.json',{
      credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache'
    }).then(r=>r.ok?r.json():null).then(data=>{
      if(!valid(data?.level))return;
      level=Math.max(level,data.level);
      if(validB(data.tokenBillions))billions=Math.max(billions,data.tokenBillions);
      redraw();
      try{localStorage.setItem(storageKey,level);localStorage.setItem(tokensKey,billions)}catch{}
    }).catch(()=>{}); // GitHub may be unavailable. Keep the last verified appearance.
  }
  function burst(el){
    if(calm.matches||!el.animate)return;
    for(let i=0;i<9;i++){
      const star=document.createElement('span');
      star.className='pixel-spark';
      star.style.background=['#ff6124','#ffba24','#fa6749'][i%3];
      el.appendChild(star);
      const a=(i/8)*Math.PI, dx=Math.cos(a)*el.offsetWidth*.49, dy=-Math.sin(a)*el.offsetHeight*.33;
      const move=star.animate([
        {transform:'translate(0,0) scale(.1)',opacity:0},
        {transform:'translate('+dx*.72+'px,'+dy*.86+'px) scale(1.25)',opacity:1,offset:.5},
        {transform:'translate('+dx+'px,'+(dy+13)+'px) scale(.3)',opacity:0}
      ],{duration:620+i*19,easing:'ease-out'});
      move.oncancel=move.onfinish=()=>star.remove();
    }
  }
  mascot.addEventListener('click',()=>burst(mascot));
  addEventListener('resize',()=>all('.pixel-spark').forEach(s=>s.remove()),{passive:true});
  // Direct project links in the profile should open the matching case study.
  const targets=new Map(pages.map(w=>[w.id,$('.project[data-work="'+w.id+'"],.sideproject[data-work="'+w.id+'"]')]));
  let activeLink='';
  function route(){
    const id=location.hash.slice(1);
    const trigger=targets.get(id);
    if(!trigger||dialog.open)return;
    activeLink=id;
    trigger.focus({preventScroll:true});
    trigger.click();
  }
  dialog.addEventListener('close',()=>{
    if(activeLink && location.hash==='#'+activeLink){
      const section=targets.get(activeLink).closest('section').id;
      history.replaceState(null,'','#'+section);
      document.getElementById(section).scrollIntoView({behavior:'instant'});
    }
    activeLink='';
  });
  addEventListener('hashchange',route);
  route();
})();
