# 크레옹 홈페이지

크레옹 노트 앱 소개와 셀프호스트 서버 설치 안내. https://pages.y7k.kr/creong-home/

- 빌드 과정이 없는 정적 HTML이다. `main`에 합치면 GitHub Pages가 그대로 올린다.
- 색, 간격, 글자는 앱의 디자인 시스템 값을 옮겨 쓴다.
- 앱이 `server/`와 `server/#update`를 연다. 주소와 섹션 id(`install`, `https`, `connect`, `update`, `backup`)를 바꾸지 않는다.
- 앱과 App Store가 `privacy/`, `support/`, `en/privacy/`, `en/support/`를 연다. 주소를 바꾸지 않는다. 앱이 새로 전송하는 정보가 생기면 개인정보 처리방침부터 고친다.
- `server/compose.yaml`은 서버 저장소의 `compose.yaml`과 같은 내용으로 유지한다.
- `fonts/`의 Pretendard는 SIL Open Font License를 따른다(`fonts/OFL.txt`).
