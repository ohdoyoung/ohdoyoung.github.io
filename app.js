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
const skillIcons={
  vision:'<path d="M2 8V3h5m10 0h5v5M2 16v5h5m10 0h5v-5M4 12q8-11 16 0-8 11-16 0Z"/><circle cx="12" cy="12" r="2"/>',
  chart:'<path d="M3 3v18h18M7 17v-4m5 4V9m5 8v-6M6 9l6-5 5 3 4-4"/>',
  code:'<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
  server:'<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.1M6 17.5h.1M15 6.5h3m-3 11h3"/>',
  data:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
  layout:'<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 9h20M9 9v12M6 6h.1"/>',
  pen:'<path d="m3 21 4-13 7-3 5 5-3 7zM3 21l7-7M14 5l3-3 5 5-3 3"/><circle cx="11.5" cy="12.5" r="2"/>',
  phone:'<rect x="5" y="1.5" width="14" height="21" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  cube:'<path d="m12 1 10 5.5v11L12 23 2 17.5v-11zm0 22V12L2 6.5M12 12l10-5.5"/>',
  plug:'<path d="m9 15 6-6m-8 3-2 2a4 4 0 0 0 6 6l3-3M10 7l3-3a4 4 0 0 1 6 6l-2 2"/>',
  box:'<path d="M7 18H6a5 5 0 0 1-1-10 7 7 0 0 1 14 2 4 4 0 0 1 0 8h-2m-5 4V10m-4 4 4-4 4 4"/>',
  check:'<path d="M12 2 3 5v6q0 7 9 11 9-4 9-11V5zM8 12l3 3 5-6"/>'
};
function setupSkills(){
  const field=$('#find-skill'),filters=$('.skill-areas'),grid=$('#skill-grid');
  const areas=['전체',...new Set(skillGroups.map(g=>g.area))];
  filters.innerHTML=areas.map(a=>'<button type="button" aria-controls="skill-grid">'+a+'</button>').join('');
  const buttons=all('button',filters);
  let current=0;
  const normalize=s=>s.trim().toLowerCase().replace(/[\s_.·/-]/g,'');
  const aliases={
    "C++20":"cpp 씨플플","C#":"csharp","Python":"파이썬","Java":"자바","Swift":"스위프트",
    "Vue 3":"Vue.js 뷰","React":"React.js 리액트","Flutter":"플러터","Next.js":"넥스트",
    "TypeScript":"타입스크립트","JavaScript":"자바스크립트","Spring Boot":"스프링 부트",
    "PyTorch":"파이토치","scikit-learn":"sklearn 사이킷런","FastAPI":"패스트API",
    "Three.js":"ThreeJS 쓰리","PostgreSQL":"postgres 포스트그레스","Docker":"도커",
    "SQLAlchemy":"SQL 알케미","MySQL":"마이에스큐엘","Kakao Maps API":"카카오맵 카카오 지도"
  };
  const matches=(name,q)=>normalize(name).includes(q)||!!(aliases[name]&&normalize(aliases[name]).includes(q));
  const chips=(items,q)=>items.map(label=>'<span'+(q&&matches(label,q)?' class="matched"':'')+'>'+label+'</span>').join('');
  function render(){
    const q=normalize(field.value);
    selectButton(buttons,buttons[current]);
    const groups=skillGroups.filter(g=>(!current||g.area===areas[current])&&
      (!q||[g.title,g.area,...g.primary,...g.tools].some(s=>matches(s,q))));
    grid.innerHTML=groups.map(g=>`<article class="skill-set">
      <h3><svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${skillIcons[g.icon]}</svg>${g.title}</h3>
      <p>${g.note}</p><div class="tags">${chips(g.primary,q)}</div>
      <div class="skill-tools">${chips(g.tools,q)}</div>
    </article>`).join('');
    $('.skill-empty').hidden=!!groups.length;
    $('.skill-status').textContent=groups.length+'개 분야 표시';
  }
  buttons.forEach((b,index)=>b.onclick=()=>{current=index;field.value='';render()});
  field.oninput=()=>{if(field.value.trim())current=0;render()};
  $('.skill-empty button').onclick=()=>{buttons[0].click();field.focus()};
  render();
}
setupSkills();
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
  const current = all('main>section,footer').filter(s=>s.getBoundingClientRect().top<150).pop();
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
  <span aria-hidden="true"><span class="cover"><span class="media"><img src="assets/${w.id}.webp" width="1536" height="1024" alt=""></span></span></span>
  <span class="info"><b>${w.title}</b><span class="tagline">${w.tagline}</span><span class="tags">${tags(w.stack)}</span></span></button>`).join('');
const marks = {
  medibot:'<svg viewBox="0 0 96 96" width="84" aria-hidden="true"><g transform="rotate(39 48 48)"><rect x="27" y="9" width="42" height="78" rx="21" fill="white"/><path d="M27 48h42v18a21 21 0 0 1-42 0z" fill="#4b8bed"/><path d="M37 32v-2a11 11 0 0 1 11-11" fill="none" stroke="#bdd8ff" stroke-linecap="round" stroke-width="5"/></g><path d="M75 11v14M68 18h14" stroke="#348375" stroke-width="5" stroke-linecap="round"/></svg>',
  ink:'<svg viewBox="0 0 96 96" width="84" aria-hidden="true"><circle cx="48" cy="48" r="35" fill="#ec632e"/><path d="M12 59 31 27 48 69 66 27 84 59 48 44Z" stroke="#fff5db" stroke-width="2.6" fill="none"/><g fill="#fff5db"><circle cx="31" cy="27" r="4"/><circle cx="66" cy="27" r="4"/><circle cx="48" cy="69" r="4"/><circle cx="48" cy="44" r="4"/></g></svg>'
};
$('#side').innerHTML=sideProjects.map(p=>`<button class="sideproject" data-work="${p.id}" aria-haspopup="dialog">
  <span class="miniart ${p.id}">${marks[p.id]}</span>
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
const demoLabels = {motion:'성능 비교',edge:'연결 시뮬레이션',capture:'동기화 체험',medibot:'화면 체험',ink:'문양 그리기'};
all('[data-work]').forEach(btn=>btn.onclick=()=>{
  const w=pages.find(p=>p.id===btn.dataset.work);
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
    }else panel.innerHTML=stats+article(w.article);
  });
  tabs[(btn.hasAttribute('data-visual') || w.id==='ink')?1:0].click();
});
all('[data-resume]').forEach(b=>b.onclick=()=>{
  openModal('이력서',`<div class="resume">
    <h3>${profile.name} <small>${profile.role}</small></h3>
    <p><a href="${profile.github}" target="_blank" rel="noopener">github.com/ohdoyoung</a> · <a href="${profile.blog}" target="_blank" rel="noopener">velog.io/@ohdoyoung</a></p>
    <p>${profile.bio}</p>
    <h4>경력</h4>${jobs}
    <h4>실무 프로젝트</h4>
    ${works.map(w=>'<strong>'+w.title+'</strong><p>'+w.cv+'</p>').join('')}
    <h4>팀 프로젝트</h4>
    <strong>MediBot</strong><p>Flutter 기반 복약 관리 앱의 UI·UX, 백엔드 API와 데이터베이스 구성을 담당했습니다.</p>
    <h4 class="cv-heading">주요 기술 <a href="https://ohdoyoung.github.io/#skills" target="_blank" rel="noopener">전체 기술 보기 ↗</a></h4>
    <dl class="cv-skills">${resumeSkills.map(([name,items])=>'<div><dt>'+name+'</dt><dd>'+items+'</dd></div>').join('')}</dl>
    <button class="btn black" id="print">${icon('file')} 인쇄 / PDF 저장</button></div>`);
  $('#print').onclick=()=>window.print();
});
