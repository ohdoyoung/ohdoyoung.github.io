// 공개용 요약. 그래픽은 실제 입력 영상이나 내부 모델 파일을 포함하지 않는다.
(() => {
const groups = [
  {name:'Computer Vision', short:'Vision', key:'vision', cases:[
    {
      id:'modeling', label:'Optical Flow · CNN 앙상블',
      context:'소생의 달인 · cpr_motion', title:'가슴압박 한 번의 깊이를 영상에서 추정하기',
      intro:'손과 마네킹의 움직임으로 압박 구간을 찾았습니다. 움직임과 윤곽을 서로 다른 방식으로 결합한 CNN 7개의 예측을 모아 깊이를 추정하는 cpr_motion을 직접 구현했습니다.',
      steps:[
        ['flow','Optical Flow','압박 전후 20프레임'],
        ['fusion','Feature Fusion','움직임과 윤곽 결합'],
        ['ensemble','CNN 앙상블','깊이 예측값 7개'],
        ['gauge','경계별 보정','최종 깊이 출력']
      ],
      metrics:[['2.95 mm','추정 깊이 평균 절대오차'],['1,615 / 1,633회','깊이가 나온 압박'],['18회','미측정 압박']],
      detail:'학습과 모델 선택에서 제외한 마네킹 녹화 32경기로 평가했습니다. 오차는 깊이가 나온 1,615회만 대상으로 계산했습니다.',
      branches:[['특징별 요약','움직임과 윤곽을 따로 요약한 뒤 연결',3],['위치별 결합','같은 위치의 두 특징과 두 값의 곱을 결합',3],['움직임 단독','점이 이동한 정보만 입력',1]],
      extra:'7개 모델의 깊이 예측값을 두 경계에서 각각 보정했습니다. 보정식은 데이터를 네 묶음으로 나누고 각 묶음을 학습에서 제외한 채 얻은 예측값으로 만들었습니다.',
      more:'CNN 7개의 내부 구조와 보정 방법'
    },
    {
      id:'modeling-depth', label:'YOLO26m Depth',
      context:'소생의 달인 · 거리 추정 실험', title:'깊이 카메라로 RGB 모델 미세조정하기',
      intro:'D435i로 촬영한 RGB 영상과 실측 깊이를 같은 위치에 맞췄습니다. 사전 학습된 YOLO26m Depth를 미세조정하고 카메라에서 물체까지의 거리 오차를 비교했습니다.',
      steps:[
        ['camera','D435i','RGB·깊이 966쌍'],
        ['split','녹화별 분리','학습 764 · 검증 202'],
        ['layers','YOLO26m','20 epochs'],
        ['depth','깊이 지도','픽셀별 거리 추정']
      ],
      compare:{label:'전체 거리 평균 절대오차',unit:'mm',rows:[['사전 학습',420],['미세조정 후',94]]},
      detail:'같은 촬영 조건의 검증 데이터에서 손까지의 거리 오차도 127&nbsp;mm에서 65&nbsp;mm로 줄었습니다. 이 수치는 물체까지의 거리 기준이며, 가슴압박 깊이는 별도로 평가했습니다.',
      more:'데이터 분할과 실험 한계',
      extra:'같은 녹화의 장면이 학습과 검증에 섞이지 않게 나눴습니다. 검증 데이터는 모델 선택과 배율 보정에도 사용했습니다. 카메라 각도와 거리가 바뀌는 실험에서는 오차가 커져 현장 적용을 보류했습니다.'
    }
  ]},
  {name:'Machine Learning', short:'ML', key:'ml', cases:[
    {
      id:'modeling-tcn', label:'TCN · ExtraTrees',
      context:'소생의 달인 · 초기 시계열 모델', title:'압박 시점과 깊이를 두 모델로 나눠 계산하기',
      intro:'TCN으로 손이 가장 깊이 내려간 시점을 찾았습니다. 그 전후의 움직임과 최근 압박 이력으로 ExtraTrees를 재학습하고, 두 모델의 추론 과정을 C++ 엔진으로 옮겼습니다.',
      steps:[
        ['signal','시계열 입력','프레임별 움직임'],
        ['peak','TCN','압박 시점 검출'],
        ['features','특징 추출','현재·중앙값·차이'],
        ['forest','ExtraTrees','깊이 후보별 점수']
      ],
      metrics:[['167 / 167건','압박 시점 일치'],['156 / 156건','정수 깊이 일치'],['1,668개','깊이 모델 입력 특징']],
      detail:'같은 녹화 두 경기를 개발 PC와 ARM 보드에서 재생해 출력을 비교했습니다. 일치 건수는 C++ 이식 결과를 검증한 값입니다.',
      more:'특징을 줄였을 때 생긴 변화',
      extra:'현재 특징 556개와 최근 중앙값, 두 값의 차이를 묶었습니다. 별도 22경기에서 밝기와 무늬 등의 특징을 제외하고 재학습하자 센서 기준 ±6 mm 이내 적중률이 28.0%에서 23.3%로 낮아졌습니다. 이 실험에는 미검출 압박도 포함했습니다.'
    },
    {
      id:'modeling-forest', label:'Random Forest',
      context:'습관 추천 · 분류 실험', title:'습관 기록에서 추천 여부 분류하기',
      intro:'완료 횟수, 평균 활동 시간, 선호 시간대, 습관 유형으로 추천 여부를 예측했습니다. Python에서 학습한 분류 모델을 iOS에서 사용할 수 있도록 Core ML로 변환했습니다.',
      steps:[
        ['rows','습관 기록','입력 변수 4개'],
        ['features','전처리','범주 인코딩·표준화'],
        ['forest','Random Forest','결정 트리 100개'],
        ['phone','Core ML','추천 여부 출력']
      ],
      metrics:[['10건','예시 데이터'],['100개','결정 트리'],['10','트리 최대 깊이']],
      detail:'소규모 예시 데이터로 학습과 변환 과정을 확인했습니다. 실제 사용자에 대한 추천 정확도는 평가하지 않았습니다.',
      source:['학습 코드','https://github.com/ohdoyoung/HabitIQ/blob/main/HabbitML/HML.py']
    },
    {
      id:'modeling-tfidf', label:'TF-IDF · 코사인 유사도',
      context:'메뉴 추천 · 검색 로직 개선', title:'비슷한 메뉴를 찾고 관련 없는 결과 걸러내기',
      intro:'팀 프로젝트의 메뉴 추천 API에서 TF-IDF 벡터의 코사인 유사도를 기준으로 후보를 정렬했습니다. 자기 자신을 제외하고 유사도가 낮거나 후보가 없는 경우를 처리했습니다.',
      steps:[
        ['text','메뉴 설명','키워드와 재료'],
        ['features','TF-IDF','단어별 가중치'],
        ['angle','코사인 유사도','메뉴 벡터 비교'],
        ['ranking','후보 정렬','자기 자신 제외']
      ],
      metrics:[['0.2','최고 유사도 기준값'],['내림차순','후보 정렬 순서']],
      detail:'가장 비슷한 후보의 점수가 0.2보다 낮을 때 추천을 생략했습니다. 이 값은 검색 결과를 거르는 기준입니다.',
      source:['추천 로직 변경 내역','https://github.com/2024-SMHRD-KDT-LangIntelligence-1/O-Dong/commit/ec4d47f8db15edec461e1d4a7e7be0d0bc5d31ea']
    }
  ]},
  {name:'Edge AI & Optimization', short:'Edge AI', key:'edge', cases:[
    {
      id:'modeling-int8', label:'INT8 양자화 · ONNX',
      context:'소생의 달인 · 모델 경량화 실험', title:'두 깊이 모델의 저장 용량 줄이기',
      intro:'학습용 영상에서 뽑은 프레임으로 수치 범위를 정했습니다. ONNX Runtime에서 합성곱과 완전연결층에 정적 양자화를 적용해 압박 깊이 모델 두 개의 파일 크기를 합계 약 63% 줄였습니다.',
      steps:[
        ['layers','FP32 모델','깊이 모델 2개'],
        ['signal','범위 보정','학습용 512프레임'],
        ['int8','INT8 양자화','채널별 가중치'],
        ['compare','출력 비교','별도 녹화 22경기']
      ],
      compare:{label:'ONNX 파일 2개 합산 크기',unit:'B',rows:[['FP32',845245],['INT8',308625]]},
      detail:'준비한 입력으로 PC의 CPU 한 스레드에서 두 모델을 순차 실행했습니다. 처리시간 중앙값은 0.386 ms에서 0.381 ms로 비슷했습니다.',
      more:'두 모델의 출력을 합치면 오차가 줄었을까?',
      extra:'공통으로 비교할 수 있는 압박 1,059회에서 두 INT8 모델의 예측을 단순 평균하자 RGB 모델 단독보다 평균 절대오차가 4.67 mm에서 4.57 mm로 줄었습니다. 반면 깊은 압박을 맞힌 횟수는 17회에서 1회로 줄었습니다.'
    },
    {
      id:'modeling-pose', label:'혼합 정밀도 · ROCK 5C',
      context:'소생의 달인 · 엣지 추론 최적화', title:'포즈 모델이 한 프레임을 처리하는 시간 줄이기',
      intro:'ROCK 5C에서 YOLO 포즈 모델을 FP16에서 INT8과 FP16을 함께 쓰는 모델로 교체했습니다. 장비의 비전 처리 로그로 프레임당 처리시간을 비교했습니다.',
      steps:[
        ['camera','카메라','영상 프레임'],
        ['crop','전처리','관심 영역 추출'],
        ['chip','ROCK 5C','INT8 + FP16'],
        ['pose','포즈 추정','관절 좌표 출력']
      ],
      metrics:[['87–88 ms','기존 FP16 중앙값'],['31–43 ms','혼합 정밀도 중앙값'],['42–47 ms','혼합 정밀도 95백분위']],
      detail:'각 측정 구간의 처리시간에는 전처리와 후처리도 포함됩니다. 화면 송출 지연은 별도 지표이며, 포즈와 채점 정확도에 미친 영향은 확인하지 않았습니다.'
    },
    {
      id:'modeling-jetson', label:'TensorRT · CUDA',
      context:'OSCE-EYE · C++ 추론 엔진', title:'Jetson에서 검출하고 DGX Spark에서 평가하기',
      intro:'CUDA로 영상 입력을 변환하고 TensorRT로 기구와 손, 장갑을 검출했습니다. MediaPipe로 손과 자세를 추출하고, Spark의 C++ 엔진에 음성 인식과 영상 언어 모델 추론을 연결했습니다.',
      steps:[
        ['camera','Jetson','실습 영상 입력'],
        ['chip','CUDA','입력 영상 변환'],
        ['pose','TensorRT','검출 후 MediaPipe'],
        ['server','DGX Spark','Whisper·VLM 연동']
      ],
      metrics:[['10 / 10개','CPU·CUDA 결과 파일 일치'],['313 / 313행','Python·C++ 분석 결과 일치']],
      detail:'녹화 영상에서 전처리 방식별 검출·좌표 파일을 대조했습니다. 같은 Jetson에서는 Python과 C++의 손·자세 분석 결과도 비교했습니다. 두 수치는 구현 간 일치도입니다.',
      more:'전처리를 바꾼 뒤 남은 병목',
      extra:'측면 영상 한 건에서 CUDA 전처리를 적용한 전체 처리시간 21.84초 중 21.14초가 손의 21개 지점을 추출하는 데 쓰였습니다. 같은 영상의 CPU 전처리 버전은 21.60초가 걸렸습니다.'
    }
  ]}
];


// 구조도 안의 기호. 윤곽선은 테마를 따르고 주황색으로 각 단계에서 달라지는 값을 표시한다.
const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const rect = (x,y,w,h,r=3,fill='var(--bg)') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x,y,r=3,fill='var(--accent)') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`;
const path = (d,hot=false) => `<path d="${d}"${hot?' stroke="var(--accent)"':''}/>`;
const trace = 'M6 42h8l8-18 9 28 10-42 10 44 8-27 8 15h19';
const art = {
  flow:repeat(15,i=>{
    const col=i%5, angle=[20,55,90,125,160][col];
    return `<g transform="translate(${10+18*col} ${8+19*Math.floor(i/5)}) rotate(${angle})">${dot(0,0,2.3,col===2?'var(--accent)':'currentColor')}${path('M1 0h12m-4-4 4 4-4 4',col===2)}</g>`;
  }),
  fusion:rect(6,7,24,22)+rect(6,39,24,22)+path('M12 15h11m-4-4 4 4-4 4m-6 4h8M11 54l6-9 8 10',true)+path('M31 18h7l12 16-12 16h-7M50 34h9')+rect(59,19,28,30)+path('M66 28h13m-6-5 6 5-6 5m-8 10 6-8 10 8',true)+dot(50,34),
  ensemble:repeat(7,i=>path(`M7 34 30 ${7+i*9}H53L79 34`)+rect(30,4+i*9,23,6,2,i%2?'var(--bg)':'var(--accent)'))+dot(7,34,4,'currentColor')+dot(79,34,7)+path('M76 34h6m-3-3v6').replace('<path','<path stroke="#fff"'),
  gauge:rect(29,6,32,55,4)+repeat(7,i=>path(`M30 ${13+7*i}h${i%2?7:13}`))+path('M11 16v26m-5-5 5 5 5-5M51 42h30m-6-5-6 5 6 5',true)+dot(51,42,4),
  camera:rect(6,17,80,34,9)+[20,46,72].map((x,i)=>`<circle cx="${x}" cy="34" r="${i===1?9:6}"/>`+dot(x,34,i===1?4:2)).join('')+path('M46 51v8m-15 0h30'),
  split:rect(5,22,18,24)+path('M23 34h10V17h15m-15 17v17h15')+repeat(4,i=>rect(46+i*8,7,16,20,2,i===3?'var(--accent)':'var(--bg)'))+rect(46,41,16,20)+dot(33,34),
  layers:repeat(4,i=>`<path d="M${9+16*i} 18l22-12v42l-22 13z" fill="${i===3?'var(--accent)':'var(--bg)'}"/>`),
  depth:rect(9,8,74,52,4)+repeat(40,i=>`<rect stroke="none" fill="var(--accent)" opacity="${(.14+Math.max(0,4.5-Math.hypot(i%8-4,Math.floor(i/8)-2))*0.18).toFixed(2)}" x="${14+i%8*8.2}" y="${13+Math.floor(i/8)*8.9}" width="7" height="7.8" rx="1"/>`),
  signal:path('M6 58h80M6 10v48')+path(trace,true)+dot(41,10,3.5),
  peak:path('M7 53q17 0 23-11T44 14q5-8 13 16t28 23')+path('M44 13v43m-7 0h14',true)+dot(44,13,4),
  features:repeat(15,i=>rect(9+i%5*15,13+Math.floor(i/5)*15,12,12,2,[1,4,7,10,13].includes(i)?'var(--accent)':'var(--bg)')),
  forest:repeat(3,i=>`<g transform="translate(${16+i*30} 14)">${path('M0 0v10h-9v10m9-10h9v10m-18 0v10h-5v10m5-10h5v10m13-20v10H4v10m5-10h5v10')}${[-9,9].map(x=>dot(x,20,3,'currentColor')).join('')}${dot(0,0,4,'currentColor')}${[-14,-4,4,14].map((x,k)=>dot(x,40,2.5,i+1===k?'var(--accent)':'currentColor')).join('')}</g>`),
  rows:rect(11,8,70,52,5)+path('M11 21h70M11 34h70M11 47h70M28 8v52')+dot(19,15)+dot(19,41)+path('M36 28h23m-23 13h37M36 54h18',true),
  phone:rect(28,5,36,58,6)+path('M41 11h10M42 57h8')+path('m36 34 7 7 13-15',true),
  text:rect(14,9,64,50,5)+path('M23 20h44M23 30h16m18 0h9M23 40h35M50 49h11')+path('M44 30h8M23 49h20',true),
  angle:path('M13 7v49h68M13 56l39-43m-8 1 8-1v9')+path('M13 56 78 35m-8-3 8 3-4 7M28 40q5 3 6 9',true),
  ranking:repeat(3,i=>dot(11,16+i*18,3,'currentColor')+rect(22,11+i*18,60-17*i,10,3,i?'var(--bg)':'var(--accent)')),
  int8:repeat(16,i=>rect(8+i%8*10,10+Math.floor(i/8)*10,7,7,1))+path('M46 32v9m-4-4 4 4 4-4')+repeat(4,i=>rect(26+i*10,48,7,7,1,'var(--accent)')),
  compare:path('M9 11v46h73')+path('M15 41 28 27 45 42 59 18 76 28')+path('M15 47 28 31 45 45 59 24 76 34',true),
  crop:path('M11 22V9h17m36 0h17v13M11 46v13h17m36 0h17V46')+rect(26,18,40,32,1)+path('M26 18h10M26 18v10M66 50H56m10 0V40',true),
  chip:rect(21,10,50,48,6)+rect(33,21,26,26,3,'var(--accent)')+repeat(5,i=>path(`M${30+i*8} 5v5m0 48v5M15 ${18+i*8}h6m50 0h6`)),
  pose:path('M46 11v10M25 43l8-20 13-2 13 2 10 17M46 21v19l-12 18m12-18 12 18')+[[46,10],[25,43],[33,23],[59,23],[69,40],[46,40],[34,58],[58,58]].map(([x,y])=>dot(x,y,3.6)).join(''),
  server:repeat(3,i=>rect(13,7+i*19,66,16,3)+dot(22,15+i*19,3)+path(`M55 ${15+i*19}h14`))
};

const root = document.querySelector('#modeling');
const list = root.querySelector('.model-list');
const chooser = root.querySelector('.model-select');
const categoryBar = root.querySelector('.model-categories');
const article = root.querySelector('.model-detail');
const items = groups.flatMap(group=>group.cases);
const symbol = (key) => `<svg aria-hidden="true" viewBox="0 0 92 68" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">${art[key]}</svg>`;
const glyph = ({key})=>symbol({vision:'camera',ml:'forest',edge:'chip'}[key]);
list.innerHTML=groups.map(g=>`<div class="model-group">
  <h4>${glyph(g)}${g.name}</h4>
  ${g.cases.map(item=>`<a href="#${item.id}">${item.label}<span aria-hidden="true">→</span></a>`).join('')}
</div>`).join('');
categoryBar.innerHTML=groups.map(g=>`<a href="#${g.cases[0].id}" aria-label="${g.name}">${glyph(g)}${g.short}</a>`).join('');
chooser.innerHTML=groups.map(g=>`<optgroup label="${g.name}">${g.cases.map(item=>`<option value="${item.id}">${item.label}</option>`).join('')}</optgroup>`).join('');
chooser.onchange=()=>{ location.hash=chooser.value; };
// 같은 섹션 안의 개별 사례에도 공유 가능한 앵커를 둔다.
for(const item of items.slice(1)){
  const anchor=document.createElement('span');
  anchor.id=item.id;
  anchor.className='model-anchor';
  root.prepend(anchor);
}
function measurements(item) {
  if(item.compare){
    const {label,unit,rows}=item.compare;
    const max=Math.max(...rows.map(row=>row[1]));
    return `<figure class="model-comparison"><figcaption>${label}</figcaption>
      ${rows.map(([name,n])=>`<div><span>${name}</span><i aria-hidden="true"><i style="width:${100*n/max}%"></i></i><b>${n.toLocaleString('en-US')} ${unit}</b></div>`).join('')}
    </figure>`;
  }
  return `<dl class="model-metrics">${item.metrics.map(([n,label])=>`<div><dt>${label}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
}
function branchView(branches){
  return `<figure class="model-branches">
    <figcaption>가슴압박 1회에서 얻은 움직임과 윤곽</figcaption>
    <div>${branches.map(([name,body,count])=>`<div><b>${name}</b><small>${body}</small><strong>CNN × ${count}</strong></div>`).join('')}</div>
    <b>깊이 예측값 7개 → 경계별 보정 → 최종 깊이</b>
  </figure>`;
}
function display(item){
  const group=groups.find(g=>g.cases.includes(item));
  chooser.value=item.id;
  for(const a of list.querySelectorAll('a')){
    if(a.hash==='#'+item.id) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  }
  for(const a of categoryBar.children){
    if(a.hash==='#'+group.cases[0].id) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  }
  article.innerHTML=`
    <p class="model-caption">${item.context}</p>
    <h4>${item.title}</h4>
    <p>${item.intro}</p>
    <ol class="model-stages" aria-label="모델 구조와 처리 순서">
      ${item.steps.map(([key,label,caption])=>`<li>${symbol(key)}<div><b>${label}</b><span>${caption}</span></div></li>`).join('')}
    </ol>
    ${measurements(item)}
    <p class="model-note">${item.detail}</p>
    ${item.extra?`<details class="model-extra"><summary>${item.more}</summary>${item.branches?branchView(item.branches):''}<p>${item.extra}</p></details>`:''}
    ${item.source?`<a class="model-source" href="${item.source[1]}" target="_blank" rel="noopener noreferrer">${item.source[0]} ↗</a>`:''}`;
}
const chosen = ()=>items.find(item=>location.hash==='#'+item.id);
display(chosen()||items[0]);
window.addEventListener('hashchange',()=>{
  const item=chosen();
  if(item) display(item);
});
})();
