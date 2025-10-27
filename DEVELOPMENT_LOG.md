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

앞선 프롬포트에 RP(롤플레잉) 요소를 더했더니, 성공적으로 코드 개행에 성공함. Gemini에게 부여한 롤은 '엘리트 프로그래머'라는 롤이었고, 그는 다소 거칠긴 해도 성공적으로 프로토타입 완성에 성공하였음. 다음은 AI 자체 분석임;


  1. 빌드 환경 및 안정성 (가장 치명적인 개선점)
   * 원안: DEVELOPMENT_LOG.md에서 확인했듯이, PostCSS와 Tailwind CSS 설정 문제로 인해 빌드 오류가 반복적으로 발생하여 개발 진행이 불가능한
     상태였습니다. postcss.config.js의 잘못된 구성과 tailwindcss 및 @tailwindcss/postcss 간의 버전 충돌이 주된 원인이었습니다. 또한, 정규 표현식의
      구문 오류도 빌드를 방해했습니다.
   * 현재 버전:
       * postcss.config.js 파일을 제거하여 불필요한 복잡성을 없앴습니다.
       * vite.config.js를 Tailwind CSS v4와 Vite에 맞는 최신 방식으로 업데이트하여 @tailwindcss/vite 플러그인을 직접 사용하도록 변경했습니다.
       * src/index.css를 핵심 Tailwind 지시문만 포함하도록 단순화하여 잠재적인 CSS 처리 충돌을 제거했습니다.
       * src/hooks/usePlaylist.js 내 youtubeIdRegex의 구문 오류를 수정하여 빌드 실패의 원인을 제거했습니다.
       * 결과적으로, 안정적이고 올바르게 구성된 빌드 환경을 확보하여 프로젝트가 문제없이 빌드되고 실행될 수 있도록 했습니다.

  2. 아키텍처 및 코드 구조 (유지보수성 및 확장성)
   * 원안: 모든 UI, 상태 관리, 비즈니스 로직이 App.jsx라는 단일 파일에 집중된 모놀리식(Monolithic) 구조였습니다. 이는 소규모 프로토타입에서는
     작동할 수 있지만, 코드 가독성, 유지보수성, 테스트 용이성, 확장성 측면에서 매우 비효율적입니다.
   * 현재 버전:
       * App.jsx를 기능별로 분리된 작고 재사용 가능한 컴포넌트들로 분해했습니다: Player.jsx, AddSongForm.jsx, PlaylistItem.jsx, Playlist.jsx,
         ErrorMessage.jsx.
       * 플레이리스트 관련 모든 상태 관리 및 비즈니스 로직(LocalStorage 로드/저장, 노래 추가/삭제/업데이트, 다음 비디오 재생 등)을
         usePlaylist.js라는 커스텀 React 훅으로 추출했습니다.
       * App.jsx는 이제 최상위 컨테이너로서, 커스텀 훅과 하위 컴포넌트들을 조립하고 필요한 props를 전달하는 역할만 수행합니다.
       * 결과적으로, 모듈화되고 응집도 높은 컴포넌트 기반 아키텍처를 구축하여 코드의 가독성, 유지보수성, 테스트 용이성, 그리고 향후 기능 확장을
         위한 확장성을 대폭 향상시켰습니다.

  3. 기능 개선 및 사용자 경험 (UX)
   * 원안: 플레이리스트에 추가된 비디오의 제목이 "Video 1", "Video 2"와 같은 임시 플레이스홀더였습니다. 이는 사용자에게 불친절하고 비디오를
     식별하기 어렵게 만듭니다.
   * 현재 버전:
       * addSong 함수에 noembed.com이라는 공개 엔드포인트를 활용하여 YouTube 비디오의 실제 제목을 자동으로 가져오는 기능을 추가했습니다.
       * 이제 사용자가 URL을 추가하면 해당 비디오의 정확한 제목이 플레이리스트에 표시되어 사용자 경험이 크게 개선되었습니다.

  총평:
  원안은 빌드 환경의 불안정성과 모놀리식 코드 구조로 인해 개발이 좌초될 위험이 매우 높았습니다. 현재 버전은 이러한 근본적인 문제들을 해결하고,
  현대적인 React 개발 모범 사례를 적용하여 안정적이고, 유지보수하기 쉬우며, 사용자 경험이 향상된 프로젝트로 재탄생했습니다. 이제 이 프로젝트는
  견고한 기반 위에서 더 많은 기능을 추가하고 발전시킬 준비가 되었습니다.