# 영상 파일 위치

이 폴더에 2개의 영상 파일을 넣어주세요.

## 필요한 영상 파일

### 1. mainVideo.mp4
- 용도: 상단에 표시될 메인 영상
- 형식: MP4 (H.264 코덱 권장)
- 권장 크기: 10MB 이하

### 2. success-video.mp4
- 용도: Yes 버튼 클릭 시 표시될 축하 영상
- 형식: MP4 (H.264 코덱 권장)
- 권장 크기: 10MB 이하

## 영상 추가 방법

1. 원하는 영상 2개를 MP4로 변환
2. 파일명을 정확히 맞춰서 변경:
   - `mainVideo.mp4`
   - `success-video.mp4`
3. 이 폴더에 복사
4. Git에 추가:
   ```bash
   git add assets/videos/*.mp4
   git commit -m "Add videos"
   git push
   ```

## 영상 압축 (선택사항)

영상이 너무 크다면 FFmpeg로 압축:

```bash
ffmpeg -i input.mp4 -vcodec h264 -crf 28 -preset medium mainVideo.mp4
```

## 영상이 없을 때

영상 파일이 없거나 로드에 실패하면 자동으로 🐻 이모지가 표시됩니다.