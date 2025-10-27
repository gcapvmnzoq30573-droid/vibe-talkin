# 개발일지

## 프로젝트 개요
- 프로젝트명: Vibe talkin
- 개발 기간: 1주
- 목표: 개인화된 플레이리스트를 만드는 것. 추후 AI 추천 선곡 메들리나 크로스페이딩같은 기술 적용하는것이 목표

### 1일차
- "React와 Tailwind CSS를 사용하는 유튜브 플레이리스트 앱을 만들 거야. src 폴더 안에 기본 App.jsx와 index.css 파일 구조를 생성해줘. 그리고 유튜브 영상 재생을 위해 react-youtube 라이브러리를 설치할 거야."

### 2일차
- "UI를 만들어보자. App.jsx 파일에 UI를 만들어줘.
  상단: '유튜브 URL 입력창'과 '추가' 버튼
  중앙: 'YouTube 플레이어'가 들어갈 큰 영역 (react-youtube 컴포넌트 사용)
  하단: '플레이리스트 목록'이 표시될 영역 (ul 태그 사용)"
  수동 작업: Gemini가 만들어준 코드를 App.jsx에 붙여넣어.

- "App.jsx에서 useState를 사용해서 플레이리스트 목록(배열)을 관리하는 'playlist' 상태를 추가해줘. 각 항목은 id, youtubeId, title, duration(재생시간(초)) 값을 가져야 해. 그리고 LocalStorage를 사용해서, 'playlist' 상태가 변경될 때마다 자동으로 로컬 스토리지에 저장하고, 앱이 처음 켜질 때 로컬 스토리지에서 불러오는 useEffect 훅을 추가해줘."

- "추가' 버튼 클릭 시, '유튜브 URL 입력창'의 값을 읽어서 youtubeId를 추출하고, duration(기본값 30초)과 함께 'playlist' 상태 배열에 새 항목을 추가하는 함수 addSong을 만들어줘. (URL에서 ID 추출하는 정규식 포함)"

### 3일차
- "하단의 '플레이리스트 목록' 영역에 'playlist' 배열을 매핑해서 각 항목을 표시해줘. 각 항목에는 1) '재생' 버튼, 2) '삭제' 버튼, 3) 재생 시간을(초) 입력할 수 있는 '숫자 입력창'을 포함해줘. '재생' 버튼을 누르면 해당 youtubeId가 react-youtube 플레이어에 로드되게 해줘."

- "각 항목의 '숫자 입력창' 값이 변경되면, 'playlist' 상태 배열에서 해당 항목의 duration 값을 업데이트하는 updateDuration 함수를 만들어줘.

-  "react-youtube 컴포넌트의 onStateChange 이벤트를 사용할 거야. 비디오가 '재생 중'(state 1) 상태가 되면, 현재 재생 중인 곡의 'playlist' 상태에서 duration 값을 확인해. 그리고 setTimeout을 사용해서, 그 duration 시간(초)이 지나면 자동으로 다음 곡을 재생하는 로직을 구현해줘. (만약 다음 곡이 없으면 재생을 멈춰줘)"

- "현 상황에서 내가 의도한 방향으로 설계되었는지 내부 테스트해봐. 그리고 프로젝트를 실행할 패키지를 모두 세팅해봐."

### 4일차
- "지금 폴더의 프로그램이 어떤 목적으로 설계되어있고, 어떤것을 유도하는 것인지 추측, 평가해봐. 누락된 종속성도 설치할 것. 시작하기 전에 저걸 좀 깔끔하게 고쳐보자. CSS 파일을 좀 대대적으로 뜯어고쳐봐."

- "지금 계속 에러가 반복이 되는데, 근간부터 뜯어고쳐봐."

- ''''거대한 리스크''''
[plugin:vite:css] [postcss] It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install `@tailwindcss/postcss` and update your PostCSS configuration.
/home/see103/Personalization_Playlist/src/index.css:undefined:null
    at ot (/home/see103/Personalization_Playlist/node_modules/tailwindcss/dist/lib.js:38:1629)
    at LazyResult.runOnRoot (/home/see103/Personalization_Playlist/node_modules/postcss/lib/lazy-result.js:361:16)
    at LazyResult.runAsync (/home/see103/Personalization_Playlist/node_modules/postcss/lib/lazy-result.js:290:26)
    at LazyResult.async (/home/see103/Personalization_Playlist/node_modules/postcss/lib/lazy-result.js:192:30)
    at LazyResult.then (/home/see103/Personalization_Playlist/node_modules/postcss/lib/lazy-result.js:436:17)

### 5일차
- 기능 간소화 추진.
- 플러그인 혼동 오류라는 분석을 통해 PortCSS가 꼬이는 오류는 해결.
- 다시 ai와 디버깅 했으나 또 버그 재발.


### 6일차
- npm install 및 npm start를 반복하며 7일차에 발생한 postcss 및 tailwindcss 설정 오류(500 Internal Server Error)를 해결하기 위해 마지막까지 시도함.

- node_modules 삭제 후 재설치, postcss.config.js 파일 재설정 (@tailwindcss/postcss 사용) 등 모든 방법을 동원함.

- "내가 만들고자 하는 프로그램은, 유튜브 영상을 바탕으로 플레이리스트를 따오고(주 개발 목적 중 하나가 자유롭게 노래 메들리를 만들기 위함), 플레이리스트를 저장해서 송출하고, 특정 영상은 송출 길이를 정해놓을 수 있는(예를 들면 1분 40초까지만 듣고 다음 노래 넘어가게 설정 가능) 그런 시스템을 원해."

### 7일차

Gemini가 제안한 모든 설정을 시도했으나, CSS 컴파일 에러(index.css 로드 실패)가 해결되지 않음. 이로 인해 앱이 빈 화면으로 렌더링됨.

마감 기한이 임박하여, 더 이상의 디버깅은 불가능하다고 최종 판단함.

달성한 것: react-youtube 라이브러리 연동, URL 정규식을 통한 ID 추출, LocalStorage를 이용한 상태 관리, 핵심 기능(추가/수동 재생/삭제/재생시간 수정)의 로직(App.jsx)은 완성.

미달성: CSS 로딩 실패로 인한 UI 렌더링 실패.

학습 내용:

AI의 명확한 한계: Gemini CLI는 '기능 로직' 구현(App.jsx)에는 탁월했으나, 복잡하게 꼬인 '환경 설정' 및 '패키지 의존성' 충돌 문제(postcss.config.js, package.json) 해결에는 명확한 한계가 있었음.

환경 설정의 중요성: node_modules와 빌드 도구(Vite, PostCSS)의 설정이 프로젝트의 근간임을 통감함.

문서화의 가치: DEVELOPMENT_LOG.md를 8일간 작성하며, 비록 프로젝트가 기술적으로 실패했더라도 그 '과정'을 기록하는 것이 왜 중요한지 깨달음. 앱은 작동하지 않으나, 8일간의 코딩 기록과 AI 협업 로그는 남음.

최종 소감: 기술적 실패로 인해 좌절감이 크지만, '바이브 코딩'의 엄청난 가능성(로직 구현 속도)과 명확한 한계(환경 설정 디버깅)를 동시에 체험한 실전적인 경험이었음.