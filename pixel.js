// Pixel grows on the owner's PC. The public profile supplies only a level.
(() => {
  const badge=$('#meet-pixel');
  const storageKey='doyoung-pixel-level';
  const valid=n=>Number.isSafeInteger(n)&&n>=1&&n<=9999;
  let level=27;
  try {
    const saved=Number(localStorage.getItem(storageKey));
    if(valid(saved))level=Math.max(level,saved);
  } catch {}
  const accessory=n=>'<svg aria-hidden="true" viewBox="0 0 88 66">'+pixelLook(n).art+'</svg>';
  function redraw(){
    $('.hat',mascot).innerHTML=accessory(level);
    $('b',badge).textContent='Lv. '+level;
    badge.setAttribute('aria-label','픽셀 레벨 '+level+' · 성장 기록 보기');
    if(dialog.open && $('.pixel-journal',dialog))journal();
  }
  redraw();
  if(location.protocol==='https:' || location.protocol==='http:'){
    fetch('https://raw.githubusercontent.com/ohdoyoung/ohdoyoung/main/level.json',{
      credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache'
    }).then(r=>r.ok?r.json():null).then(data=>{
      if(!valid(data?.level)||data.level<=level)return;
      level=data.level;
      redraw();
      try{localStorage.setItem(storageKey,level)}catch{}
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
  function journal(){
    const look=pixelLook(level), next=level-level%5+5;
    const previous=Array.from(new Set([1,5,10,15,20,25,next-10,next-5,level,next].filter(n=>n>0&&n<=next))).sort((a,b)=>a-b);
    const milestones=previous.filter(n=>n===1||n%5===0||n===level).filter(n=>n!==next-5||n===level||n===1).slice(-7);
    const levelButton=n=>'<button data-trophy="'+n+'" aria-pressed="'+(n===level)+'" aria-label="레벨 '+n+' '+pixelLook(n).name+(n===level?' 현재':n>level?' 다음 단계':'')+'">'+accessory(n)+'<span>'+(n===level?'현재':n>level?'다음':'Lv. '+n)+'</span></button>';
    const html='<div class="pixel-journal"><p class="description">Codex로 작업할수록 자라는 제 책상 위 컴퓨터예요. 레벨이 오르면 별이 하나씩 생기고, 다섯 레벨마다 장식이 바뀝니다.</p>'+
      '<div class="pixel-stage"><div class="little-pixel" aria-hidden="true">'+mascot.innerHTML+'</div><div aria-live="polite"><small></small><h3></h3><p></p></div></div>'+
      '<div class="trophies" role="group" aria-label="픽셀의 장식 미리 보기">'+milestones.map(levelButton).join('')+'</div>'+
      '<p class="pixel-info">제 PC에 기록된 Codex 누적 토큰으로 레벨을 계산합니다. 대화와 사용량은 공개하지 않고, GitHub와 이곳에 같은 레벨을 표시합니다.</p></div>';
    if(dialog.open)inside.innerHTML=html;
    else openModal('픽셀의 성장 기록',html);
    const toy=$('.little-pixel',dialog);
    all('.pixel-spark',toy).forEach(s=>s.remove());
    const eyes=$('#expression',toy);eyes.removeAttribute('id');eyes.removeAttribute('style');
    const choices=all('[data-trophy]',dialog);
    function preview(b,play){
      const n=Number(b.dataset.trophy);
      selectButton(choices,b);
      $('.hat',toy).innerHTML=accessory(n);
      $('.pixel-stage small',dialog).textContent=(n===level?'현재':n>level?'다음 단계':'이전 단계')+' · Lv. '+n;
      $('.pixel-stage h3',dialog).textContent=pixelLook(n).name;
      $('.pixel-stage p',dialog).textContent=n===level?'다음 장식까지 '+(5-look.count)+'레벨':n>level?'Lv. '+next+'에 열려요.':'이미 획득했어요.';
      if(play)burst(toy);
    }
    choices.forEach(b=>b.onclick=()=>preview(b,true));
    preview(choices.find(b=>+b.dataset.trophy===level),false);
  }
  badge.onclick=journal;
  // Direct project links in the profile should open the matching case study.
  const targets=new Map(pages.map(w=>[w.id,$('.project[data-work="'+w.id+'"],.sideproject[data-work="'+w.id+'"]')]));
  targets.set('pixel',badge);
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
      const section=activeLink==='pixel'?'home':targets.get(activeLink).closest('section').id;
      history.replaceState(null,'','#'+section);
      document.getElementById(section).scrollIntoView({behavior:'instant'});
    }
    activeLink='';
  });
  addEventListener('hashchange',route);
  route();
})();
