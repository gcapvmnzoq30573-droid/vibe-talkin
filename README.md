# Vibe Talkin (창의실무프로젝트 중간 과제)

개인화된 유튜브 음악 플레이리스트 웹 애플리케이션입니다.

## 주요 기능

* **유튜브 URL 추가**: 유튜브 영상 URL을 입력하여 플레이리스트에 노래를 추가합니다.
* **플레이리스트 관리**: 목록에서 노래를 재생하거나 삭제할 수 있습니다.
* **재생 시간 커스텀**: 각 노래의 재생 시간(초)을 사용자가 직접 지정할 수 있습니다. (예: 1절만 듣기)
* **로컬 저장**: 플레이리스트가 브라우저(LocalStorage)에 자동 저장되어, 앱을 껐다 켜도 목록이 유지됩니다.

## 사용된 기술 스택

* **Framework**: React (Vite)
* **Styling**: Tailwind CSS
* **YouTube Player**: `react-youtube`
* **AI Co-pilot**: Gemini CLI

## Gemini CLI 활용
1.  **초기 구조 설계**: React + Tailwind 기반의 기본 앱 구조 및 파일 생성을 요청했습니다.
2.  **핵심 로직 구현**: `react-youtube` 라이브러리 연동, LocalStorage를 활용한 상태 관리(useEffect), URL 정규식을 통한 ID 추출 등 복잡한 로직을 Gemini의 도움을 받아 구현했습니다.
3.  **UI/CSS 작업**: Tailwind CSS를 활용한 반응형 UI 레이아웃을 AI와 함께 설계하고 수정했습니다.

*자세한 개발 과정은 `DEVELOPMENT_LOG.md` 파일에 기록되어 있습니다.*

## 실행 방법

```bash
# 1. 종속성 설치
npm install

# 2. 개발 서버 실행
npm start