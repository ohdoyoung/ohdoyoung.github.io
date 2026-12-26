// 공개용 설명과 모의 데이터만 사용합니다. 회사 시스템이나 장비에 연결하지 않습니다.
function motionDemo(root) {
  const trials = [
    {name:'화면 지연',before:109.1,after:71.1,unit:'ms',diff:'38.0ms 감소',hint:'공유 메모리 기록부터 실제 화면 관측까지의 중앙값입니다. 개선 전 97장, 개선 후 107장을 비교했습니다.'},
    {name:'CPU',before:75.6,after:70.5,unit:'%',diff:'5.1%p 감소',hint:'ROCK 5C 보드 전체 사용률입니다. 같은 합성 영상을 버전별 두 차례 재생했고, 프레임을 공유하면서 비전 메모리는 11MB 늘었습니다.'},
    {name:'그리기',before:40.5,after:31,unit:'ms',diff:'9.5ms 감소',hint:'합성 영상에서 카메라 읽기부터 브라우저 그리기 호출 완료까지 측정했습니다. 실제 화면에 보일 때까지의 시간과 측정 구간이 다릅니다.'}
  ];
  root.innerHTML = '<div class="compare"><div class="chips">'+trials.map(t=>'<button>'+t.name+'</button>').join('')+'</div><div class="numbers" aria-live="polite"></div></div>';
  const options = all('button',root);
  options.forEach((option,i)=>option.onclick=()=>{
    selectButton(options,option);
    const d=trials[i];
    $('.numbers',root).innerHTML='<h3>'+d.diff+'</h3>'+[d.before,d.after].map((n,j)=>
      '<div class="pair"><span>'+(j?'개선 후':'개선 전')+'</span><b>'+n.toFixed(1)+d.unit+'</b></div><div class="rail"><span style="width:'+(100*n/d.before)+'%"></span></div>'
    ).join('')+'<p>'+d.hint+'</p>';
  });
  options[0].click();
}

function edgeDemo(root) {
  const states = [true,true];
  root.innerHTML = `<div class="station">
    <div class="stationTitle"><b>실습대 A</b><span>모의 연결</span></div>
    <div class="devices">${['상단','측면'].map((name,i)=>`<button data-device="${i}">
      <svg viewBox="0 0 42 32" width="38" stroke="currentColor" stroke-width="2" fill="none"><rect x="2" y="5" width="38" height="25" rx="6"/><circle cx="21" cy="17" r="7"/><path d="M12 5l2-4h14l2 4"/><circle cx="34" cy="11" r="1"/></svg>
      <strong>${name} Jetson</strong><span></span>
    </button>`).join('')}</div>
    <div class="bus"></div><div class="sparkbox">DGX Spark <b></b></div>
    <p role="status"></p></div>`;
  const devices=all('button',root);
  function update(i) {
    devices.forEach((b,j)=>{
      b.setAttribute('aria-pressed',states[j]);
      $('span',b).textContent=states[j]?'연결 끊기':'재연결';
    });
    const n = states.filter(Boolean).length;
    $('.sparkbox b',root).textContent=n+' / 2 연결';
    $('[role=status]',root).textContent=i===undefined?'장비를 눌러 연결을 끊고 다시 연결해 보세요.':
      n===0?'두 장비가 모두 끊겼습니다. 순서를 바꿔 다시 연결해 보세요.':
      (i?'측면':'상단')+(states[i]?' 카메라가 원래 위치로 돌아왔습니다.':' 연결이 끊겼습니다. 다른 카메라의 배정은 유지됩니다.');
  }
  devices.forEach((b,i)=>b.onclick=()=>{states[i]=!states[i];update(i)});
  update();
}

function captureDemo(root) {
  root.innerHTML = `<div class="sync">
    <div class="stationTitle"><b>공통 재생 시계</b><span>합성 장면</span></div>
    <div class="devices">${['영상 · 30 fps','연속 사진 · 15 fps'].map((name,j)=>`
      <div class="feed"><span>${name}</span><svg aria-hidden="true" viewBox="0 0 220 126">
      <path d="M10 101H210M55 14V110M110 14V110M165 14V110" stroke="#ffffff35" stroke-dasharray="3 4"/>
      <path d="${j?'M33 86Q110 -30 187 86':'M24 86Q110 -32 196 86'}" fill="none" stroke="#fdda70" stroke-dasharray="3 6"/>
      <circle r="12" fill="#ffcf54" stroke="#ffecaa" stroke-width="2"/></svg><b></b></div>`).join('')}</div>
    <input type="range" min="0" max="6000" step="1" value="1700" aria-label="재생 시점">
    <div class="transport"><button class="btn black">재생</button><button class="btn outline" aria-label="재생 속도 변경">1×</button><output></output></div>
    <p>서로 다른 프레임 속도의 화면을 한 번에 움직여 보세요.</p>
  </div>`;
  const range=$('input',root), [play,speed]=all('button',root);
  let rate=1, active=false, handle=0, prev=0;
  function paint(){
    const t=Number(range.value);
    $('output',root).textContent=(t/1000).toFixed(2)+' / 6.00 s';
    all('.feed',root).forEach((d,j)=>{
      const fps=j?15:30;
      const n=Math.min(fps*6-1,Math.floor(t*fps/1000));
      const seconds=n/fps;
      const q=1-Math.abs((seconds%3)/1.5-1);
      const ball=$('circle',d);
      ball.setAttribute('cx',j?187-154*q:24+172*q);
      ball.setAttribute('cy',86-(j?232:236)*q*(1-q));
      $('b',d).textContent='F'+String(n).padStart(3,'0')+' · '+seconds.toFixed(2)+' s';
    });
    range.setAttribute('aria-valuetext',(t/1000).toFixed(2)+'초');
  }
  function stop(){cancelAnimationFrame(handle);active=false;play.textContent=+range.value>=6000?'다시 재생':'재생'}
  function frame(now){
    const next=+range.value+Math.max(0,now-prev)*rate;
    prev=now;
    range.value=String(next);
    paint();
    if(next>=6000)return stop();
    handle=requestAnimationFrame(frame);
  }
  play.onclick=()=>{
    if(active)return stop();
    if(+range.value>=6000)range.value=0;
    active=true;prev=performance.now();play.textContent='정지';
    handle=requestAnimationFrame(frame);
  };
  range.oninput=()=>{stop();paint()};
  speed.onclick=()=>{rate=rate===1?.5:1;speed.textContent=rate+'×'};
  paint();
  return stop;
}

function mediDemo(root) {
  root.innerHTML=`<div class="medi"><div class="stationTitle"><b>오늘의 기록</b><span>화면 구성 예시</span></div>
    <p role="status"></p>
    ${['아침 일정','점심 일정','저녁 일정'].map((l,i)=>`<label><input type="checkbox" ${i?'':'checked'}><strong>${l}</strong><span></span></label>`).join('')}
    <p>일정을 눌러 완료 상태를 바꿔 보세요. 기록은 창을 닫으면 사라집니다.</p></div>`;
  const boxes=all('input',root);
  function render() {
    boxes.forEach(b=>{b.parentNode.lastElementChild.textContent=b.checked?'기록 완료':'예정'});
    $('[role=status]',root).textContent=boxes.filter(b=>b.checked).length+' / 3 완료';
  }
  for(const b of boxes)b.onchange=render;
  render();
}

function inkDemo(root) {
  const order=[1,3,7,5,1,4,7];
  const at=n=>[(n%3)*100+50,Math.floor(n/3)*100+50].join(',');
  root.innerHTML=`<div class="ink">
    <div class="stationTitle"><b>이면록 · 문양 그리기</b><span>취미 프로젝트</span></div>
    <div class="trace">
      <svg viewBox="0 0 300 300" aria-hidden="true">
        <polyline points="${order.map(at).join(' ')}" stroke="#978575" stroke-dasharray="5 7"/>
        <polyline id="drawn" stroke="#ee683c" stroke-width="6"/></svg>
      ${Array.from({length:9},(_,i)=>'<button aria-label="점 '+(i+1)+'"><span></span></button>').join('')}
    </div>
    <div class="stationTitle"><p role="status"></p><button class="reset">다시 그리기</button></div></div>`;
  const board=$('.trace',root), dots=all('.trace button',root);
  let index=0, pointer=null;
  function sync(){
    $('#drawn',root).setAttribute('points',order.slice(0,index).map(at).join(' '));
    dots.forEach((b,n)=>{
      const next=n===order[index];
      b.classList.toggle('next',next);
      b.classList.toggle('visited',order.slice(0,index).includes(n));
      b.setAttribute('aria-label','점 '+(n+1)+(next?' · 다음 점':''));
    });
    $('[role=status]',root).textContent=index===order.length?'문양을 완성했어요.':(index===0?'주황색 점을 순서대로 이으세요.':'다음 점은 '+(order[index]+1)+'번입니다. ' +index+' / '+order.length);
    dots.forEach((b,i)=>$('span',b).textContent=String(i+1));
  }
  function hit(i){if(order[index]===i){index++;sync()}}
  function trace(e){
    const r=board.getBoundingClientRect();
    const x=(e.clientX-r.left)*3/r.width,y=(e.clientY-r.top)*3/r.height;
    if(x>=0&&x<3&&y>=0&&y<3&&Math.hypot(x%1-.5,y%1-.5)<.38)hit(Math.floor(x)+3*Math.floor(y));
  }
  board.onpointerdown=e=>{pointer=e.pointerId;board.setPointerCapture(pointer);trace(e)};
  board.onpointermove=e=>{if(pointer===e.pointerId)trace(e)};
  board.onpointercancel=board.onpointerup=()=>pointer=null;
  dots.forEach((b,i)=>b.onclick=()=>hit(i));
  $('.reset',root).onclick=()=>{index=0;sync()};
  sync();
}
const demos={motion:motionDemo,edge:edgeDemo,capture:captureDemo,medibot:mediDemo,ink:inkDemo};
