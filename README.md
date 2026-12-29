# 크레옹 홈페이지

크레옹 노트 앱 소개와 셀프호스트 서버 설치 안내. https://pages.y7k.kr/creong-home/

- 빌드 과정이 없는 정적 HTML이다. `main`에 합치면 GitHub Pages가 그대로 올린다.
- 색, 간격, 글자는 앱의 디자인 시스템 값을 옮겨 쓴다.
- 앱이 `server/`와 `server/#update`를 연다. 주소와 섹션 id(`install`, `https`, `connect`, `update`, `backup`)를 바꾸지 않는다.
- 앱과 App Store가 `privacy/`, `support/`, `en/privacy/`, `en/support/`를 연다. 주소를 바꾸지 않는다. 앱이 새로 전송하는 정보가 생기면 개인정보 처리방침부터 고친다.
- `server/compose.yaml`은 서버 저장소의 `compose.yaml`과 같은 내용으로 유지한다.
- `fonts/`의 Pretendard는 SIL Open Font License를 따른다(`fonts/OFL.txt`).

## 출시와 검색 등록

- 앱이 공개되면 `assets/release.js`의 `released`를 `true`로 바꾼다. 한국어와 영어 랜딩의 주 버튼이 한꺼번에 App Store로 연결된다. 공개 전이나 JavaScript가 꺼진 상태에서는 설치 안내 버튼을 표시한다.
- `sitemap.xml`은 두 언어의 공개 페이지를 모두 담는다. 검색 로봇은 호스트 루트의 `/robots.txt`를 읽으므로 `pages.y7k.kr` 관리자가 그 파일에도 사이트맵 주소를 추가하거나 검색 도구에 사이트맵을 직접 제출해야 한다.
