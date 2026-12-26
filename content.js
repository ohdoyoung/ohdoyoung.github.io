// 소개와 공개 프로필
const profile = {
  brand: "Doyoung",
  name: "오도영",
  full: "Doyoung Oh",
  role: "AI Solutions Developer",
  intro: "카메라가 읽은 움직임을 실시간 피드백으로 바꿉니다.",
  bio: "영상에서 동작을 읽는 모델을 만들고, C++ 엔진과 엣지 장비에 연결합니다. 카메라가 보낸 한 프레임이 화면에 표시되기까지 어디에서 시간을 쓰는지 측정하며 제품을 개선합니다.",
  github: "https://github.com/ohdoyoung",
  blog: "https://velog.io/@ohdoyoung/posts",
  jobs: [
    ["2026.07 – 현재", "달구 · DALLGOO", "AI Solutions Developer"],
    ["2025.10 – 2026.06", "하이시큐어", "정보보안 엔지니어 · 대전 지역 공공기관 유지보수"]
  ]
};

// 각 분야의 주요 기술과 프로젝트에서 함께 사용한 도구를 구분합니다.
const skillGroups = [
  {
    area:"AI·데이터", title:"컴퓨터 비전 · 머신러닝", icon:"vision",
    note:"가슴압박의 움직임을 추적해 시점과 깊이를 추정했습니다.",
    primary:["Computer Vision","OpenCV","PyTorch","scikit-learn","Core ML"],
    tools:["Optical Flow","CNN","KNN","Ollama","OpenAI API"]
  },
  {
    area:"AI·데이터", title:"데이터 분석 · 모델 변환", icon:"chart",
    note:"습관 추천 모델을 학습하고 iOS에서 실행할 수 있게 변환했습니다.",
    primary:["NumPy","pandas","Jupyter Notebook","ONNX","coremltools"],
    tools:["skl2onnx","onnxmltools","onnx-coreml","Kiwi (kiwipiepy)","Levenshtein","Pillow","pykrx","yfinance","mglearn"]
  },
  {
    area:"언어·시스템", title:"프로그래밍 언어", icon:"code",
    note:"영상 처리 엔진부터 API, 모바일 앱과 웹 인터페이스까지 개발했습니다.",
    primary:["C++20","Python","Java","TypeScript","JavaScript","Swift","Dart"],
    tools:["SQL","C#","GDScript","GLSL","Shell","PowerShell"]
  },
  {
    area:"언어·시스템", title:"엣지 장비 · 운영체제", icon:"chip",
    note:"카메라와 분석 장비를 연결하고 영상 저장과 전송을 최적화했습니다.",
    primary:["Edge AI","Linux","NVIDIA Jetson","DGX Spark","ARM64"],
    tools:["ROCK 5C","NAS","macOS","Windows","launchd","Windows Forms","PySide6"]
  },
  {
    area:"서버·DB", title:"백엔드 · 통신", icon:"server",
    note:"장비를 제어하는 서버와 앱에서 기록을 주고받는 API를 만들었습니다.",
    primary:["FastAPI","Spring Boot","Flask","Node.js","REST API","WebSocket"],
    tools:["Pydantic","Uvicorn","HTTPX","APScheduler","Flask-CORS","Spring Security Crypto","Lombok","ws","Watchdog","PyYAML"]
  },
  {
    area:"서버·DB", title:"데이터베이스 · ORM", icon:"data",
    note:"복약 일정과 이력을 저장하고 앱의 조회 화면과 연결했습니다.",
    primary:["MySQL","PostgreSQL","SQLite","Spring Data JPA","SQLAlchemy"],
    tools:["Hibernate","Alembic","Drizzle ORM","Cloudflare D1","asyncpg","aiosqlite","Psycopg","MariaDB Connector/J"]
  },
  {
    area:"웹", title:"프론트엔드", icon:"layout",
    note:"웹 대시보드와 프로젝트별 인터랙티브 데모를 구현했습니다.",
    primary:["React","Next.js","Vue 3","HTML5","CSS3","Tailwind CSS"],
    tools:["React Router","Vue Router","TanStack Query (React Query · Vue Query)","Zustand","Pinia","Axios","jQuery","Thymeleaf","vinext","JSZip"]
  },
  {
    area:"웹", title:"시각화 · 브라우저 API", icon:"pen",
    note:"프레임 속도가 다른 화면의 재생 시점을 맞추고 드로잉 입력을 처리했습니다.",
    primary:["SVG","Canvas","GSAP","Apache ECharts","Chart.js"],
    tools:["Pointer Events","Web Audio API","Web Storage","Geolocation API","Lucide","React Icons","Font Awesome","Sharp"]
  },
  {
    area:"모바일·게임", title:"iOS", icon:"phone",
    note:"앱의 음악 검색, 로컬 데이터 저장과 홈 화면 위젯을 구현했습니다.",
    primary:["SwiftUI","UIKit","Core Data","WidgetKit","Combine","MusicKit"],
    tools:["ActivityKit","App Intents","UserNotifications","URLSession","Foundation","Xcode"]
  },
  {
    area:"모바일·게임", title:"Flutter · Firebase", icon:"layers",
    note:"복약 관리 앱의 화면과 알림을 만들고 습관 관리 앱에 인증과 저장 기능을 연결했습니다.",
    primary:["Flutter","Riverpod","Firebase Auth","Cloud Firestore","Realtime Database"],
    tools:["Firebase Storage","go_router","Freezed","SharedPreferences","Geolocator","Image Picker","TableCalendar","Flutter Local Notifications","Flutter TypeAhead","Permission Handler","intl","timezone"]
  },
  {
    area:"모바일·게임", title:"게임 · 3D 그래픽", icon:"cube",
    note:"3D 장면과 게임 입력을 구현하고 그래픽 자산을 제작했습니다.",
    primary:["Godot","Three.js","WebGL 2","Blender"],
    tools:["Blender Python API","glTF / GLB","embreex","System.Drawing","FontTools"]
  },
  {
    area:"서버·DB", title:"외부 API · 서비스 연동", icon:"plug",
    note:"지도와 음악 검색, 메일과 캘린더 데이터를 앱과 웹에서 활용했습니다.",
    primary:["OAuth 2.0","Kakao Maps API","Apple Music API","Spotify Web API"],
    tools:["Gmail API","Google Calendar API","GitHub API","OpenWeatherMap","IMAP","Keyring"]
  },
  {
    area:"개발 환경", title:"배포 · 빌드", icon:"box",
    note:"빌드와 테스트를 자동화하고 엣지 장비와 웹에 배포했습니다.",
    primary:["Docker","Docker Compose","GitHub Actions","GitLab CI","GitHub Pages","Cloudflare Workers"],
    tools:["Git","Vite","esbuild","PostCSS","Maven","Gradle (Kotlin DSL)","CocoaPods","npm","pnpm","Wrangler","Render","Hatchling","setuptools"]
  },
  {
    area:"개발 환경", title:"테스트 · 코드 품질", icon:"check",
    note:"API와 UI 동작을 검증하고 코드 포맷과 타입을 점검했습니다.",
    primary:["pytest","JUnit","Playwright","Vitest","Testing Library"],
    tools:["pytest-asyncio","pytest-cov","Vue Test Utils","Flutter Test","jsdom","ESLint","Prettier","Ruff","mypy","Bandit","Semgrep","통합 테스트 환경의 Redis · Nginx · OpenSSH"]
  }
];

const resumeSkills = [
  ["언어","C++20, Python, Java, TypeScript, JavaScript, Swift, Dart, SQL"],
  ["AI · 비전","OpenCV, PyTorch, scikit-learn, Core ML, ONNX, NumPy, pandas"],
  ["서버 · DB","FastAPI, Spring Boot, Flask, Node.js, MySQL, PostgreSQL, SQLite, Firebase"],
  ["웹 · 앱","React, Next.js, Vue, Tailwind CSS, SwiftUI, Flutter, Three.js, Godot"],
  ["환경 · 테스트","Linux, Jetson, Docker, GitHub Actions, GitLab CI, pytest, Playwright"]
];

// 실무 사례. 회사 코드, 내부 문서 주소, 원본 영상은 포함하지 않습니다.
const works = [
  {
    id:"motion", title:"소생의 달인", type:"Computer Vision",
    tagline:"가슴압박을 읽는 cpr_motion 직접 구현과 C++ 최적화",
    stack:["C++20", "Optical Flow", "CNN", "ARM64"],
    summary:"마네킹을 누르는 동작을 카메라로 분석하는 CPR 훈련 키오스크입니다. 가슴압박 시점과 깊이를 추정하는 cpr_motion을 직접 구현하고, 엣지 장비에서 실행할 C++ 엔진을 최적화했습니다.",
    facts:[["2.95 mm","녹화 평가 · 평균 절대오차"],["34.8%","화면 관측 지연 중앙값 감소"]],
    article:[
      ["영상에서 압박 한 번을 찾는 방법","손과 마네킹의 움직임을 옵티컬 플로우로 추적해 누르기 시작하는 시점과 가장 깊이 눌린 시점을 찾았습니다. 이 구간의 움직임과 윤곽 변화를 CNN에 입력해 깊이를 추정하고 결과를 보정했습니다."],
      ["C++로 옮기면서 줄인 작업","기존 Python의 비전 처리와 채점 로직을 C++로 이식했습니다. 자세 추정과 압박 분석이 회전한 프레임 한 장을 공유하게 하고, 화면 전송이 밀리면 대기 중인 프레임만 최신 장면으로 교체했습니다."],
      ["같은 입력으로 결과 대조","개발 환경에서 압박 7,592건과 경기 요약 160건을 Python 결과와 대조했습니다. 모델 평가는 별도로 진행했습니다. 학습과 모델 선택에서 제외한 녹화 32경기의 압박 1,633회 중 1,615회에 깊이가 출력됐고, 그 평균 절대오차는 2.95mm였습니다. 18회는 미측정입니다."]
    ],
    note:"화면에 늦게 도착한 프레임을 어떻게 처리할까?",
    notes:[
      ["대기열에서 바꿀 수 있는 것","전송을 시작한 영상은 끝까지 보내고, 다음 차례를 기다리는 영상만 최신 프레임으로 교체했습니다. 압박 위치는 계속 갱신하면서 입자 효과를 그리는 횟수만 제한했습니다."],
      ["화면까지 직접 측정하기","공유 메모리에 남은 영상과 키오스크에서 관찰한 장면을 개선 전 97장, 개선 후 107장 대조했습니다. 지연 중앙값은 109.1ms에서 71.1ms로 줄었습니다. 목표였던 70ms까지는 1.1ms가 남았습니다."],
      ["속도와 메모리 사이의 선택","ROCK 5C에 같은 합성 영상을 넣은 별도 시험에서는 보드 CPU 사용률이 75.6%에서 70.5%로 낮아졌고, 비전 프로세스의 메모리 사용량은 307MB에서 318MB로 늘었습니다."]
    ],
    cv:"가슴압박 시점과 깊이를 추정하는 cpr_motion을 직접 구현했습니다. C++ 엔진의 프레임 처리와 전송을 최적화해 화면 관측 지연 중앙값을 109.1ms에서 71.1ms로 줄였습니다."
  },
  {
    id:"edge", title:"OSCE-EYE", type:"Edge AI",
    tagline:"Jetson과 DGX Spark를 연결한 실습 평가 시스템",
    stack:["Jetson", "DGX Spark", "C++", "FastAPI"],
    summary:"실습실의 카메라와 중앙 분석 장비를 연결하는 시스템입니다. Jetson·Spark 엔진 구성과 C++ 전환, 촬영·녹화, 통신 서버와 에이전트, 운영 콘솔과 실습자용 웹 대시보드를 담당했습니다.",
    facts:[["12 / 12","서버·에이전트·엔진 연동 시험"],["44 / 44","모니터 릴리스 시험"]],
    article:[
      ["장비별 처리 분리","Jetson이 카메라 영상에서 검출한 결과를 DGX Spark로 보내고, Spark에서 종합 판정과 리포트 생성을 실행하도록 연결했습니다. 모델 개발과 판정 규칙은 팀 동료가 담당했습니다."],
      ["실습자와 운영자를 위한 두 화면","FastAPI 서버로 장비를 등록하고 C++ 에이전트로 엔진을 시작하거나 재시작할 수 있게 만들었습니다. 장비 로그와 제어는 운영 콘솔에, 분석 진행 상황과 결과는 실습자가 보는 웹 화면에 배치했습니다."],
      ["연동 시험과 릴리스","연동 시험 12건을 통과했습니다. 모니터는 GitLab CI로 44건의 시험을 통과한 뒤 첫 자동 릴리스를 발행했습니다. 검증 범위는 개발 환경과 녹화 재생 시험까지입니다."]
    ],
    note:"카메라가 다시 연결되면 어느 화면에 나타나야 할까?",
    notes:[
      ["접속 순서가 바뀌는 문제","한 실습대에는 상단과 측면 카메라가 있습니다. 먼저 접속한 장비를 상단에 보여주면 재연결할 때 두 화면이 바뀔 수 있습니다."],
      ["실습대와 위치로 배정","실습대마다 상단과 측면에 해당하는 장비를 지정했습니다. 연결이 끊어진 위치는 비워 두고 해당 장비가 돌아오면 원래 위치에 표시했습니다."],
      ["실패 상황을 먼저 재현","가상 Jetson 4대와 실습대 2곳을 구성해 순서 변경, 연결 해제와 복구를 시험했습니다. 같은 장비의 중복 배정과 다른 실습대 기록 접근도 차단되는지 확인했습니다."]
    ],
    cv:"Jetson과 DGX Spark의 엔진을 C++로 전환하고 FastAPI 서버, 장비 에이전트, 웹 대시보드를 연결했습니다. 개발 환경에서 통신 연동 시험 12건을 통과했습니다."
  },
  {
    id:"capture", title:"ABC 현장 촬영 시스템", type:"Video Systems",
    tagline:"다중 카메라 재생 동기화와 영상 전송 최적화",
    stack:["Python", "JavaScript", "Jetson", "NAS"],
    summary:"여러 카메라로 촬영한 실습 영상을 한 화면에서 돌려보는 웹 콘솔을 구현했습니다. 재생 시점을 맞추고, 현장에서 필요한 파일만 골라 전송하는 기능을 추가했습니다.",
    facts:[["6대","시험 촬영 원본을 로컬에 저장"],["48초","녹화 종료부터 사본 확인까지¹"]],
    article:[
      ["여러 시점을 한 화면에","IP 카메라는 영상 파일을, 깊이 카메라는 연속 사진을 기록합니다. 촬영 중 멈춘 구간을 제외한 공통 재생 시간을 기준으로 각 영상과 사진의 위치를 맞췄습니다. 일시정지, 탐색, 0.5배속도 함께 동작합니다."],
      ["현장 보관과 전송 분리","시연용 장비에서는 카메라 6대의 원본을 외장 저장장치에 저장하고 측면 2대의 영상과 촬영 정보만 NAS로 보내도록 설정했습니다. 전송 후 파일 수와 체크섬을 대조해 누락과 손상 여부를 확인했습니다."],
      ["¹ 360초 시험 촬영 1건","원본 6,779MB 중 전송량은 234.1MB였습니다. 파일 전송 9.2초, 사본 검증 2.7초가 걸렸습니다. 로컬 저장과 대기를 포함해 녹화 종료 후 약 48초에 확인을 마쳤습니다. 해당 구성에서 한 번 측정한 값입니다."]
    ],
    note:"영상 파일과 연속 사진을 같은 시간에 재생하는 법",
    notes:[
      ["두 기록 방식의 차이","동영상은 시간으로 탐색할 수 있지만 사진 묶음은 보여줄 파일을 직접 선택해야 합니다. 재생 속도를 바꾸거나 중간부터 다시 볼 때 이 차이가 드러납니다."],
      ["하나의 시간축","공통 재생 시계의 위치로 각 영상과 사진의 표시 시점을 결정했습니다. 사진은 이미 저장된 JPEG를 재압축하지 않고 최대 15fps로 표시했습니다."],
      ["현장 확인","브라우저에서 일시정지, 탐색, 촬영 직후 자동 재생 화면 전환과 탭을 벗어날 때의 자원 정리를 점검했습니다. 현장 장비에서는 카메라 연결과 실제 녹화 파일을 확인했습니다."]
    ],
    cv:"공통 재생 시계로 영상과 연속 사진을 동기화했습니다. 6대의 원본을 로컬에 저장하고 측면 2대의 영상과 촬영 정보만 NAS로 전송하는 방식을 시험했습니다."
  }
];

const sideProjects = [
  {
    id:"medibot", title:"MediBot", category:"팀 프로젝트", stack:["Flutter","Dart","Spring Boot","Spring Data JPA","MySQL","Kakao Maps API"],
    tagline:"복약 일정과 기록을 한곳에서 관리하는 앱",
    summary:"오늘의 복약 일정과 알림, 기록을 연결한 팀 프로젝트입니다. 앱 전반의 UI·UX를 담당하고 백엔드 API와 데이터베이스를 구성했습니다.",
    repo:"https://github.com/2024-SMHRD-KDT-LangIntelligence-1/MediBot",
    article:[["화면에서 데이터까지","사용자가 오늘 일정을 확인하고, 복약 기록과 메모를 남긴 뒤 다시 조회하는 흐름에 맞춰 화면을 구성했습니다. 이 과정에 필요한 API와 데이터베이스 작업을 함께 맡았습니다."],["팀과의 협업","팀에서 OCR 기반 약 이름 인식과 AI 챗봇을 포함한 서비스를 만들었습니다. 모델링은 별도 담당자와 협업했습니다."]]
  },
  {
    id:"ink", title:"이면록", category:"취미 · 웹 RPG", stack:["JavaScript","SVG","Pointer Events"],
    tagline:"문양을 그리고 선택에 따라 이야기를 바꾸는 웹 RPG",
    summary:"취미로 만드는 웹 RPG입니다. 마우스나 손가락으로 문양을 따라 그리면 이야기가 진행됩니다. 탐색 중에 만나는 동료와 선택에 따라 결말이 달라집니다.",
    article:[["손으로 그리는 입력","마우스와 터치 입력을 같은 좌표계로 바꾸고, 다음에 지나야 할 점에 닿았을 때만 선을 이어 그립니다. 다시 지나야 하는 점과 방금 누른 점을 구분합니다."],["작은 체험판","문양 입력만 따로 체험할 수 있도록 이 페이지에 새 예제를 만들었습니다. 점을 하나씩 누르거나 한 번에 드래그해도 됩니다."]]
  }
];

const flow = [
  ["움직임 추적","한 번의 압박은 어디서 시작될까?","카메라 영상에서 손과 마네킹 주변의 점이 프레임마다 얼마나 움직였는지 추적합니다. 아래로 내려갔다가 다시 올라오는 구간을 찾아 압박 한 번을 분리합니다.","입력   /   연속 영상과 옵티컬 플로우"],
  ["깊이 추정","움직임과 윤곽을 함께 읽는 cpr_motion","한 번의 압박 구간에서 시간에 따른 움직임과 윤곽 변화를 뽑습니다. 여러 CNN의 추정값을 합치고 경계 구간을 보정해 깊이 하나를 출력하도록 직접 구현했습니다.","출력   /   압박 시점과 추정 깊이(mm)"],
  ["검증","추정값이 나오지 않은 경우도 따로 셉니다","모델을 고정한 뒤 별도로 남겨 둔 마네킹 녹화 32경기를 평가했습니다. 압박 1,633회 중 1,615회에서 값을 얻었고, 출력된 경우의 평균 절대오차는 2.95mm였습니다. 나머지 18회는 미측정으로 기록했습니다.","평가 범위   /   저장 영상 기준이며 정면 키오스크의 실시간 오차는 별도 검증이 필요합니다."]
];
