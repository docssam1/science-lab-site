# 교재 그림은 별도 저장소에 있다

- 저장소: `docssam1/science-lab-assets` (공개, GitHub Pages) — `textbook/<단원>/`
- 화면 주소: `https://docssam1.github.io/science-lab-assets/textbook/<단원>/<이름>.webp`
- 이 저장소의 `science-lab/assets/textbook/`에는 그림을 다시 넣지 않는다.

## 그림을 새로 만들거나 고칠 때
1. `science-lab-assets`를 이 저장소 **옆 폴더**에 받는다(다른 곳이면 환경 변수 `SCI_ASSETS`).
2. `tools/textbook-3d/render.mjs`와 `tools/textbook-check/photo.py`는 그 폴더에 바로 저장한다.
3. **그림 저장소를 먼저 올리고**, 배포가 끝난 뒤 홈페이지 저장소를 올린다(거꾸로 하면 그림이 빈다).
4. 검사(`pdf.mjs`, `*.test.mjs`)는 받아 둔 폴더로 답한다(`tools/assets.mjs`). 새 검사 도구를 만들면 `serveAssets(page)`를 쓴다.
5. 같은 이름으로 그림을 고치면 주소 뒤에 `?v=`를 올려 옛 그림이 남지 않게 한다.
