# 💕 Valentine's Day Interactive Website

귀여운 발렌타인데이 고백 웹사이트입니다. "Yes" 버튼은 클릭 가능하지만, "No" 버튼은 마우스를 피해 계속 도망갑니다!

## 🎯 기능

- 🎥 **영상 재생**: 상단에 입력한 영상이 자동으로 반복 재생됩니다(미입력시 곰 이모지)
- ✅ **Yes 버튼**: 클릭하면 축하 메시지와 컨페티 효과(입력한 영상 재생)
- 🏃 **No 버튼**: 
  - 마우스가 근처에 오면 자동으로 도망감
  - 1초마다 자동으로 위치 변경
  - 클릭하기 거의 불가능!
- 🎨 예쁜 핑크색 그라디언트 디자인
- 📱 반응형 디자인 (모바일 지원)

## 📁 프로젝트 구조

```
valentine-website/
├── index.html              # 메인 HTML 파일
├── css/
│   └── style.css          # 스타일시트
├── js/
│   └── script.js          # JavaScript 로직
├── assets/
│   └── video/
│       ├── mainVideo.mp4    # mainVideo 영상 파일
│       └── success-video.mp4 # Yes 클릭 시 표시될 영상
└── README.md              # 이 파일
```

## 🎬 영상 파일 추가 방법

### 필요한 영상 파일 2개:
1. **mainVideo.mp4** - 상단에 표시될 영상
2. **success-video.mp4** - Yes 버튼 클릭 시 나타날 축하 영상

### 1단계: 영상 파일 준비
1. 원하는 영상 2개를 준비합니다 (MP4 형식 권장)
   - **mainVideo.mp4**: 상단에 표시될 영상
   - **success-video.mp4**: Yes 클릭 시 표시될 영상
2. 파일 크기는 각각 10MB 이하 권장 (GitHub 업로드 제한)

### 2단계: 영상 파일 추가
```bash
# 프로젝트 폴더로 이동
cd valentine-website

# 두 영상 파일을 assets/video/ 폴더에 복사
# Mac/Linux:
cp /path/to/mainVideo.mp4 assets/video/mainVideo.mp4
cp /path/to/success-video.mp4 assets/video/success-video.mp4

# Windows:
copy C:\path\to\mainVideo.mp4 assets\video\mainVideo.mp4
copy C:\path\to\success-video.mp4 assets\video\success-video.mp4
```

### 3단계: Git에 추가
```bash
git add assets/video/mainVideo.mp4
git add assets/video/success-video.mp4
git commit -m "Add video"
git push
```

## 💡 영상 파일명 변경하고 싶다면?

`index.html` 파일의 14번째 줄 수정:
```html
<!-- 기존 -->
<source src="assets/video/mainVideo.mp4" type="video/mp4">

<!-- 변경 예시 -->
<source src="assets/video/my-custom-video.mp4" type="video/mp4">
```

## 🚀 로컬에서 실행하기

1. 파일 다운로드 후 원하는 폴더에 저장
2. 영상 파일을 `assets/video/` 폴더에 추가
3. `index.html` 파일을 브라우저에서 열기

## 📦 Git에 올리고 GitHub Pages로 배포하기

### 1단계: Git 저장소 초기화

```bash
# 프로젝트 폴더로 이동
cd valentine-website

# Git 저장소 초기화
git init

# 파일 추가 (영상 파일 포함)
git add .

# 커밋
git commit -m "Initial commit: Valentine's Day website with video"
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

## ⚠️ 주의사항

### 영상 파일 크기
- GitHub는 100MB 이하 파일만 업로드 가능
- 10MB 이하 권장 (웹 로딩 속도를 위해)
- 큰 파일은 압축 필요:
  ```bash
  # FFmpeg 사용 (압축)
  ffmpeg -i input.mp4 -vcodec h264 -acodec mp2 mainVideo.mp4
  ```

### 영상 포맷
- MP4 (H.264) 권장
- MOV, WebM도 지원
- 여러 포맷 제공 가능:
  ```html
  <video id="bearVideo" autoplay loop muted playsinline>
      <source src="assets/video/mainVideo.mp4" type="video/mp4">
      <source src="assets/video/mainVideo.webm" type="video/webm">
  </video>
  ```

### 모바일 자동재생
- `muted` 속성 필수 (음소거 상태에서만 자동재생)
- `playsinline` 속성으로 인라인 재생 보장

## 🛠️ 커스터마이징

### 영상 크기 변경

`css/style.css` 파일에서 수정:
```css
.video-container {
    width: 200px;  /* 원하는 크기로 변경 */
    height: 200px; /* 원하는 크기로 변경 */
}
```

### 영상 모양 변경 (원형 → 사각형)

`css/style.css` 파일에서 수정:
```css
.video-container {
    border-radius: 20px; /* 50%에서 변경 */
}
```

### 메시지 변경

`index.html` 파일에서 다음 부분을 수정:
```html
<h1>Will you be my Valentine?</h1>
```

### 색상 변경

`css/style.css` 파일에서 색상 코드 수정:
```css
/* 배경 그라디언트 */
background: linear-gradient(135deg, #ffeef8 0%, #ffe0f0 100%);

/* Yes 버튼 색상 */
background: linear-gradient(135deg, #ff6b9d 0%, #ff1744 100%);
```

## 🎨 기술 스택

- HTML5 (Video API)
- CSS3 (Flexbox, Animations, Gradients)
- Vanilla JavaScript (ES6+)

## 💡 추가 기능 아이디어

- 배경 음악 추가
- 영상에 필터 효과
- 여러 영상 랜덤 재생
- 영상 일시정지/재생 버튼
- 스노우 효과

## 🔧 문제 해결

### 영상이 재생되지 않을 때
1. 파일 경로 확인: `assets/video/mainVideo.mp4`
2. 파일 형식 확인: MP4 (H.264)
3. 브라우저 콘솔에서 오류 확인 (F12)
4. 영상이 없으면 자동으로 🐻 이모지 표시됨

### Git 푸시 시 영상 파일 제외
```bash
# .gitignore 파일 생성 (영상 파일이 너무 큰 경우)
echo "assets/video/*.mp4" > .gitignore
```

대신 Google Drive나 YouTube 링크 사용:
```html
<!-- YouTube 임베드 -->
<iframe src="https://www.youtube.com/embed/VIDEO_ID?autoplay=1&mute=1&loop=1"></iframe>
```

## 📄 라이선스

MIT License - 자유롭게 사용하세요!

## 🤝 기여

이슈나 풀 리퀘스트는 언제나 환영합니다!

---

Made with ❤️ for Valentine's Day