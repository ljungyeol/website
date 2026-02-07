# 💕 Valentine's Day Interactive Website

귀여운 발렌타인데이 고백 웹사이트입니다. "Yes" 버튼은 클릭 가능하지만, "No" 버튼은 마우스를 피해 계속 도망갑니다!

## 🎯 기능

- ✅ **Yes 버튼**: 클릭하면 축하 메시지와 컨페티 효과
- 🏃 **No 버튼**: 
  - 마우스가 근처에 오면 자동으로 도망감
  - 1초마다 자동으로 위치 변경
  - 클릭하기 거의 불가능!
- 🎨 예쁜 핑크색 그라디언트 디자인
- 📱 반응형 디자인 (모바일 지원)

## 🚀 로컬에서 실행하기

1. 파일 다운로드 후 원하는 폴더에 저장
2. `index.html` 파일을 브라우저에서 열기

## 📦 Git에 올리고 GitHub Pages로 배포하기

### 1단계: Git 저장소 초기화

```bash
# 프로젝트 폴더로 이동
cd valentine-website

# Git 저장소 초기화
git init

# 파일 추가
git add .

# 커밋
git commit -m "Initial commit: Valentine's Day website"
```

### 2단계: GitHub 저장소 생성

1. [GitHub](https://github.com)에 로그인
2. 오른쪽 상단의 `+` 버튼 클릭 → `New repository`
3. Repository name: `valentine-website` (원하는 이름)
4. Public 선택
5. `Create repository` 클릭

### 3단계: GitHub에 푸시

```bash
# GitHub 저장소를 원격으로 추가 (YOUR_USERNAME을 본인의 GitHub 사용자명으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/valentine-website.git

# main 브랜치로 변경 (필요시)
git branch -M main

# GitHub에 푸시
git push -u origin main
```

### 4단계: GitHub Pages 활성화

1. GitHub 저장소 페이지로 이동
2. `Settings` 탭 클릭
3. 왼쪽 메뉴에서 `Pages` 클릭
4. **Source** 섹션에서:
   - Branch: `main` 선택
   - Folder: `/ (root)` 선택
5. `Save` 버튼 클릭

### 5단계: 웹사이트 확인

- 몇 분 후 `https://YOUR_USERNAME.github.io/valentine-website/` 에서 확인 가능
- GitHub Pages 설정 페이지에 배포된 URL이 표시됩니다

## 🛠️ 커스터마이징

### 메시지 변경

`index.html` 파일에서 다음 부분을 수정:

```html
<h1>Will you be my Valentine?</h1>
```

### 색상 변경

`style.css` 파일에서 색상 코드 수정:

```css
/* 배경 그라디언트 */
background: linear-gradient(135deg, #ffeef8 0%, #ffe0f0 100%);

/* Yes 버튼 색상 */
background: linear-gradient(135deg, #ff6b9d 0%, #ff1744 100%);
```

### No 버튼 이동 속도 변경

`script.js` 파일에서 주기 변경:

```javascript
// 1000ms = 1초마다 이동 (원하는 값으로 변경)
setInterval(() => {
    moveButton();
}, 1000);
```

### 마우스 감지 거리 조정

`script.js` 파일에서 거리 값 변경:

```javascript
// 100px 이내에서 도망감 (값을 키우면 더 민감하게 반응)
if (distance < 100) {
    moveButton();
}
```

## 📁 파일 구조

```
valentine-website/
├── index.html       # 메인 HTML 파일
├── style.css        # 스타일시트
├── script.js        # JavaScript 로직
└── README.md        # 이 파일
```

## 🎨 기술 스택

- HTML5
- CSS3 (Flexbox, Animations, Gradients)
- Vanilla JavaScript (ES6+)

## 💡 추가 기능 아이디어

- 배경 음악 추가
- 더 다양한 애니메이션 효과
- 카운트다운 타이머
- 이모지 애니메이션
- 스노우 효과

## 📄 라이선스

MIT License - 자유롭게 사용하세요!

## 🤝 기여

이슈나 풀 리퀘스트는 언제나 환영합니다!

---

Made with ❤️ for Valentine's Day
