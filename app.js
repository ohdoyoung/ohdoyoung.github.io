const $ = (s, root=document) => root.querySelector(s);
const all = (s, root=document) => [...root.querySelectorAll(s)];
const icons = {
  chat:'<path d="M5 18 3 21l6-1a10 10 0 1 0-4-2Z"/><path d="M8 11h.1M12 11h.1M16 11h.1"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h6"/>',
  stack:'<path d="m12 2 10 5-10 5L2 7zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  moon:'<path d="M21.1 13A9.3 9.3 0 0 1 11 2.9 9.3 9.3 0 1 0 21.1 13z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  plus:'<path d="M4 12h16m-8-8v16"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
  bot:'<path d="M2 20V8h3V5h3V3h8v2h3v3h3v12h-4v-3h-4v3h-4v-3H6v3zM8 9v3m8-3v3"/>',
  heart:'<path d="M20 5C17 2 13 4 12 6 9 2 5 3 3 6S2 13 12 21C23 12 23 8 20 5z"/>',
  spark:'<path d="M12 2c0 5-5 10-10 10 5 0 10 5 10 10 0-5 5-10 10-10-5 0-10-5-10-10Z"/>'
};
function icon(name,size=19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}
const tags = stack => stack.map(t => '<span>'+t+'</span>').join('');
const selectButton = (buttons,b) => buttons.forEach(t=>t.setAttribute('aria-pressed',b===t));
all('[data-icon]').forEach(i => i.innerHTML=icon(i.dataset.icon));
all('[data-name]').forEach(n=>n.textContent=profile[n.dataset.name]);
document.title = profile.name + " · " + profile.full + " — " + profile.role;
const skillRows=skillGroups.map(([title,items])=>
  '<div class="skill-line"><dt>'+title+'</dt><dd>'+items.map(([name,logo])=>
    `<span class="skill-item"><img src="assets/skills/${logo}.svg" alt="" width="34" height="34">${name}</span>`
  ).join('')+'</dd></div>'
).join('');
$('#skill-grid').innerHTML=skillRows;
const jobs = profile.jobs.map(([period, place, role]) => `<div class="job"><span>${period}</span><strong>${place}</strong><p>${role}</p></div>`).join('');
$('#jobs').innerHTML=jobs;
$('#ghprofile').href=profile.github;
$('#ghprofile').textContent=profile.github.replace('https://','');
$('#blog').href=profile.blog;
let messageTimer;
$('#copy').onclick = async () => {
  const toast = $('#toast');
  try {
    await navigator.clipboard.writeText(profile.github);
    toast.textContent='GitHub 주소를 복사했어요.';
  } catch {
    const r=document.createRange();
    r.selectNodeContents($('#ghprofile'));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    toast.textContent='선택된 주소를 복사해 주세요.';
  }
  toast.classList.add('visible');
  clearTimeout(messageTimer);
  messageTimer=setTimeout(()=>toast.classList.remove('visible'),2200);
};
const theme=$('#theme'), menu=$('#menu'), nav=$('#nav');
function updateTheme() {
  const dark=document.documentElement.dataset.theme==='dark';
  theme.innerHTML = icon(dark?'sun':'moon',21);
  theme.setAttribute('aria-label',dark?'라이트 모드':'다크 모드');
  $('meta[name="theme-color"]').content=dark?'#171717':'#ffffff';
}
theme.onclick=()=>{
  const root=document.documentElement;
  root.dataset.theme = root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('doyoung-theme',root.dataset.theme)}catch{}
  updateTheme();
};
updateTheme();
function expand(open) {
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
  menu.innerHTML=icon(open?'x':'menu',22);
  nav.classList.toggle('open',open);
}
menu.onclick=()=>expand(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.composedPath().includes(menu))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){expand(false);menu.focus()}});
const anchorLinks = all('#nav a');
function activeNav(){
  const current = all('main>section,#modeling,footer').filter(s=>s.getBoundingClientRect().top<150).pop();
  for (const a of anchorLinks) a.classList.toggle('current',a.hash==='#'+(current?.id==='workflow'?'notes':current?.id));
}
addEventListener('scroll',activeNav,{passive:true});
activeNav();

// 얼굴은 투명한 모니터 그림 위에 겹친 도트 그래픽입니다.
const face=$('#expression'), mascot=$('#mascot');
const faces=[
 ['0110','1111','1111','1111','1111','1111','0110'],
 ['01110','11011','10001'],
 ['0110110','1111111','1111111','0111110','0011100','0001000'],
 ['11000','01100','00110','00011','00110','01100','11000']
];
const smile=['11000000000011','01100000000110','00110000001100','00011111111000','00001111110000'];
function pixelPath(pattern, x, y, n, color='currentColor') {
  let d='';
  pattern.forEach((row,r)=>[...row].forEach((v,i)=>{if(v==='1')d+='M'+(x+(i-row.length/2)*n)+' '+(y+r*n)+'h'+(n+.15)+'v'+(n+.15)+'h-'+(n+.15)+'Z'}));
  return '<path fill="'+color+'" d="'+d+'"/>';
}
let mood=0;
function drawFace() {
  const eye=faces[mood], size=[6,7,6.5,6][mood], top=[16,32,20,17][mood];
  face.innerHTML='<g class="eyelids">'+pixelPath(eye,44,top,size,mood===2?'#ff6a4a':undefined)+pixelPath(eye.map(r=>[...r].reverse().join('')),136,top,size,mood===2?'#ff6a4a':undefined)+'</g>'+pixelPath(smile,90,77,6.5);
}
drawFace();
const calm=matchMedia('(prefers-reduced-motion: reduce)');
mascot.onclick=()=>{
  mood=(mood+1)%faces.length;
  drawFace();
  if(!calm.matches)mascot.animate([{transform:'translateY(0)'},{transform:'translateY(-9px) rotate(-2deg)'},{transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
};
$('.hero').onpointermove=e=>{
  if(calm.matches||e.pointerType!=='mouse')return;
  const r=mascot.getBoundingClientRect();
  const clamp=n=>Math.max(-10,Math.min(10,n))+'px';
  face.style.setProperty('--x',clamp((e.clientX-r.left-r.width*.4)*.055));
  face.style.setProperty('--y',clamp((e.clientY-r.top-r.height*.34)*.048));
};
$('.hero').onpointerleave=()=>face.removeAttribute('style');

const article = parts => '<div class="article">'+parts.map(([label,body])=>'<h4>'+label+'</h4><p>'+body+'</p>').join('')+'</div>';
$('#cards').innerHTML=works.map(w=>`<button class="project" data-work="${w.id}" aria-haspopup="dialog" aria-label="${w.title} 프로젝트 보기">
  <span aria-hidden="true"><span class="cover"><span class="media"><img src="assets/${w.id}-diagram.svg" width="1536" height="1024" alt=""></span></span></span>
  <span class="info"><b>${w.title}</b><span class="tagline">${w.tagline}</span><span class="tags">${tags(w.stack)}</span></span></button>`).join('');
const diagrams = {
  motion:['연속 영상','움직임 추적','압박 깊이 추정'],
  edge:['실습 영상','Jetson 검출','Spark 판정'],
  capture:['다중 촬영','재생 시점 동기화','선택 전송'],
  medibot:['일정 등록','복약 알림','기록 확인'],
  ink:['문양 선택','획 연결','이야기 진행']
};
function projectFigure(w){
  return '<figure class="project-diagram"><img src="assets/'+w.id+'-diagram.svg" alt="'+w.title+' 설명용 도식" width="600" height="400"><figcaption>'+diagrams[w.id].map(t=>'<span>'+t+'</span>').join('')+'</figcaption><small>기능 설명을 위해 재구성한 예시입니다.</small></figure>';
}
$('#side').innerHTML=sideProjects.map(p=>`<button class="sideproject" data-work="${p.id}" aria-haspopup="dialog">
  <span class="miniart ${p.id}"><img src="assets/${p.id}-diagram.svg" alt=""></span>
  <span><span class="category">${p.category}</span><b>${p.title}</b><span class="tagline">${p.tagline}</span></span>
  ${icon('plus',22)}</button>`).join('');
const viewButtons=all('[data-view]');
viewButtons.forEach(b=>b.onclick=()=>{
  selectButton(viewButtons,b);
  $('#cards').classList.toggle('list',b.dataset.view==='list');
});
$('#stories').innerHTML=works.map((w,i)=>`<details><summary><span>${w.title} · ${w.type}</span><b>${w.note}</b>${icon('plus',23)}</summary>${article(w.notes)}<button class="btn outline" data-work="${w.id}" data-visual>${w.title} 시각화 보기</button></details>`).join('');
$('#flowtabs').innerHTML=flow.map((step,i)=>`<button data-step="${i}">${step[0]}</button>`).join('');
const steps=all('[data-step]');
steps.forEach((b,i)=>b.onclick=()=>{
  selectButton(steps,b);
  const [,title,body,aside]=flow[i];
  $('#flowcontent').innerHTML=`<h3>${title}</h3><p>${body}</p><aside>${aside}</aside>`;
});
steps[0].click();

const dialog=$('#modal'), inside=$('#inside');
let cleanup;
function openModal(title,html) {
  $('#modtitle').textContent=title;
  inside.innerHTML=html;
  dialog.showModal();
  dialog.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
function clearDemo() {if(cleanup)cleanup();cleanup=undefined}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
};
dialog.onclose=()=>{clearDemo();inside.replaceChildren()};
const pages = [...works,...sideProjects];
const demoLabels = {edge:'연결 시뮬레이션',capture:'동기화 체험',medibot:'화면 체험',ink:'문양 그리기'};
function openMotion(w,fromNotes){
  const chapters=[
    {
      name:'모델 구현',
      intro:'마네킹을 누르는 영상을 분석해 가슴압박 시점과 깊이를 추정하는 cpr_motion을 직접 구현했습니다.',
      stack:['Optical Flow','Feature Fusion','CNN Ensemble'],
      body:projectFigure(w)+article([
        ['영상에서 압박 한 번 찾기','옵티컬 플로우로 손과 마네킹의 움직임을 추적했습니다. 손이 내려가기 시작한 순간과 가장 깊이 눌린 순간을 찾고, 압박 전후 20프레임을 분석했습니다.'],
        ['CNN 7개로 깊이 추정하기','움직임과 윤곽을 따로 분석한 모델 3개, 같은 위치에서 두 특징을 결합한 모델 3개, 움직임만 읽는 모델 1개를 구성했습니다. 각 예측값을 깊이 구간의 경계에서 보정해 최종 깊이를 계산했습니다.']
      ])+`<div class="stats"><div><b>2.95 mm</b><span>깊이 평균 절대오차</span></div><div><b>1,615회</b><span>전체 1,633회 중 깊이 측정</span></div></div>
      <p class="model-note">학습과 모델 선택에 쓰지 않은 녹화 32경기에서 평가했습니다. 오차는 미측정 18회를 제외하고 계산했습니다.</p>`
    },
    {
      name:'C++ 최적화',
      intro:'Python으로 작성한 비전 처리와 채점 로직을 C++ 엔진으로 옮겼습니다. 엣지 장비에서 중복 연산과 전송 대기를 줄여 화면 지연 중앙값을 34.8% 낮췄습니다.',
      stack:['C++20','ARM64','ROCK 5C'],
      body:'<div class="example"></div>'+article([
        ['한 번 회전한 프레임을 두 분석에 공유','자세 추정과 압박 분석이 같은 프레임을 사용하도록 바꿨습니다. 압박 깊이를 계산하는 동안 다음 프레임의 움직임을 추적하도록 작업을 겹쳤습니다.'],
        ['전송을 기다리는 영상은 최신 프레임으로 교체','전송 중인 프레임은 끝까지 보내고 대기 중인 프레임만 교체했습니다. 압박 위치는 계속 갱신하면서 화면 효과를 그리는 횟수는 줄였습니다.'],
        ['Python과 C++ 결과 대조','개발 환경에서 압박 7,592건과 경기 요약 160건을 기존 Python 결과와 대조해 이식한 코드를 검증했습니다.']
      ])
    }
  ];
  openModal(w.title,`<div class="modtabs" role="group" aria-label="소생의 달인 페이지">
    ${chapters.map((c,i)=>`<button>0${i+1}　${c.name}</button>`).join('')}</div>
    <div id="panel" class="motion-pages"></div>`);
  const tabs=all('.modtabs button',inside),panel=$('#panel',inside);
  function show(i){
    const c=chapters[i];
    selectButton(tabs,tabs[i]);
    panel.innerHTML=`<p class="description">${c.intro}</p>${c.body}
      <div class="tags">${tags(c.stack)}</div>
      <div class="chapter-nav"><span>${i+1} / 2</span><button class="btn ${i?'outline':'black'}">${i?'← 모델 구현':'C++ 최적화 →'}</button></div>`;
    if(i) demos.motion($('.example',panel));
    $('.chapter-nav button',panel).onclick=()=>{show(1-i);tabs[1-i].focus({preventScroll:true})};
    dialog.scrollTop=0;
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>show(i));
  show(fromNotes?1:0);
}
all('[data-work]').forEach(btn=>btn.onclick=()=>{
  const w=pages.find(p=>p.id===btn.dataset.work);
  if(w.id==='motion')return openMotion(w,btn.hasAttribute('data-visual'));
  const stats = w.facts ? '<div class="stats">'+w.facts.map(([value,label])=>'<div><b>'+value+'</b><span>'+label+'</span></div>').join('')+'</div>' : '';
  openModal(w.title,`<p class="description">${w.summary}</p>
    <div class="modtabs"><button>${w.facts?'구현과 검증':'프로젝트 소개'}</button><button>${demoLabels[w.id]}</button></div>
    <div id="panel"></div><div class="tags">${tags(w.stack)}</div>
    ${w.repo?'<a class="btn outline repo" href="'+w.repo+'" target="_blank" rel="noopener">GitHub 저장소</a>':''}`);
  const panel=$('#panel'), tabs=all('.modtabs button');
  tabs.forEach((t,i)=>t.onclick=()=>{
    selectButton(tabs,t);
    clearDemo();
    if(i){
      panel.innerHTML='<div class="example"></div>';
      cleanup=demos[w.id]($('.example',panel));
    }else panel.innerHTML=projectFigure(w)+stats+article(w.article);
  });
  tabs[(btn.hasAttribute('data-visual'))?1:0].click();
});
all('[data-resume]').forEach(b=>b.onclick=()=>{
  openModal('이력서',`<div class="resume">
    <div class="cv-heading"><img src="assets/resume-photo.jpg" alt="오도영" width="413" height="532">
    <h3>${profile.name} <small>${profile.role}</small></h3>
    <p class="cv-contact"><a href="mailto:dhehdud456@naver.com">dhehdud456@naver.com</a> <a href="https://ohdoyoung.github.io/">포트폴리오</a> <a href="${profile.github}" target="_blank" rel="noopener">github.com/ohdoyoung</a> <a href="${profile.blog}" target="_blank" rel="noopener">velog.io/@ohdoyoung</a></p>
    </div>
    <h4>강점</h4>
    <div class="strengths">
      <p><strong>모델 구현부터 장비 연동까지</strong> 영상 분석 모델을 직접 만들고 C++ 엔진과 엣지 장비에 연결합니다.</p>
      <p><strong>측정으로 찾는 병목</strong> 프레임 처리와 전송 시간을 나눠 측정하고, 지연이 큰 단계부터 개선합니다.</p>
      <p><strong>결과를 검증하는 습관</strong> 같은 녹화로 Python과 C++의 출력을 대조하고, 미측정 사례도 따로 기록합니다.</p>
    </div>
    <h4>경력</h4>${jobs}
    <h4>실무 프로젝트</h4>
    ${works.map(w=>'<strong>'+w.title+'</strong><p>'+w.cv+'</p>').join('')}
    <h4>팀 프로젝트</h4>
    <strong>MediBot</strong><p>Flutter 기반 복약 관리 앱의 UI·UX, 백엔드 API와 데이터베이스 구성을 담당했습니다.</p>
    <h4>주요 기술</h4>
    <dl class="cv-skills">${skillRows}</dl>
    <button class="btn black" id="print">${icon('file')} 인쇄 / PDF 저장</button></div>`);
  $('#print').onclick=()=>window.print();
});
