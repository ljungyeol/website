// DOM 요소 가져오기
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const successMessage = document.getElementById('successMessage');
const container = document.querySelector('.container');
const mainVideo = document.getElementById('mainVideo');
const successVideo = document.getElementById('successVideo');

// 영상 로드 확인
mainVideo.addEventListener('loadeddata', () => {
    console.log('Video loaded successfully');
});

mainVideo.addEventListener('error', (e) => {
    console.error('Video loading error:', e);
    // 영상 로드 실패 시 대체 이모지 표시
    mainVideo.style.display = 'none';
    const videoContainer = document.querySelector('.video-container');
    const fallback = document.createElement('div');
    fallback.className = 'emoji-fallback';
    fallback.textContent = '🐻';
    videoContainer.appendChild(fallback);
});

// 성공 영상 로드 확인
if (successVideo) {
    successVideo.addEventListener('loadeddata', () => {
        console.log('Success video loaded successfully');
    });
    successVideo.addEventListener('error', (e) => {
        console.error('Success video loading error:', e);
        // 영상 로드 실패 시 대체 하트 표시
        successVideo.style.display = 'none';
        const successVideoContainer = document.querySelector('.success-video-container');
        const fallback = document.createElement('div');
        fallback.className = 'heart';
        fallback.textContent = '💕';
        successVideoContainer.appendChild(fallback);
    });
}

// No 버튼 이동 관련 변수
let isMoving = false;
let moveInterval;

// Yes 버튼 클릭 이벤트
yesBtn.addEventListener('click', () => {
    successMessage.classList.remove('hidden');
    
    // 성공 영상 재생
    if (successVideo) {
        successVideo.currentTime = 0; // 처음부터 재생
        successVideo.play().catch(err => {
            console.error('Video play error:', err);
        });
    }
    
    // 컨페티 효과 (선택사항)
    createConfetti();
});

// No 버튼 마우스 진입 이벤트 (근처에 오면 도망감)
noBtn.addEventListener('mouseenter', () => {
    moveButton();
});

// No 버튼 근처에 마우스가 오면 감지
document.addEventListener('mousemove', (e) => {
    const noBtnRect = noBtn.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // No 버튼 중심 좌표
    const btnCenterX = noBtnRect.left + noBtnRect.width / 2;
    const btnCenterY = noBtnRect.top + noBtnRect.height / 2;
    
    // 마우스와 버튼 사이의 거리 계산
    const distance = Math.sqrt(
        Math.pow(mouseX - btnCenterX, 2) + 
        Math.pow(mouseY - btnCenterY, 2)
    );
    
    // 거리가 100px 이내면 버튼 이동
    if (distance < 100) {
        moveButton();
    }
});

// 주기적으로 No 버튼 위치 변경 (1초마다)
setInterval(() => {
    moveButton();
}, 1000);

// No 버튼을 랜덤한 위치로 이동시키는 함수
function moveButton() {
    if (isMoving) return;
    isMoving = true;

    // 컨테이너의 크기 가져오기
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const buttonsContainer = document.querySelector('.buttons-container');
    const buttonsRect = buttonsContainer.getBoundingClientRect();
    
    // 이동 가능한 범위 계산 (버튼 컨테이너 내부)
    const maxX = buttonsRect.width - btnRect.width - 40;
    const maxY = 200;
    
    // 랜덤 위치 계산
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY - maxY / 2;
    
    // 버튼 이동 (left, top 사용)
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    setTimeout(() => {
        isMoving = false;
    }, 300);
}

// No 버튼 클릭 시도 시 (클릭하기 매우 어려움)
noBtn.addEventListener('click', () => {
    // 클릭되더라도 바로 도망가기
    moveButton();
    
    // 재미있는 메시지 표시 (선택사항)
    const messages = [
        "Oops! Missed me! 😜",
        "Too slow! 🏃‍♂️",
        "Try harder! 💪",
        "Almost! 😏",
        "Nope! 🙈"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showTemporaryMessage(randomMessage);
});

// 임시 메시지 표시 함수
function showTemporaryMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 107, 157, 0.9);
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        font-weight: 600;
        z-index: 999;
        animation: slideDown 0.5s ease-out;
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideUp 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 500);
    }, 2000);
}

// 컨페티 효과 함수 (선택사항)
function createConfetti() {
    // 핑크 배경에 잘 보이는 다양한 색상
    const colors = [
        '#FFD700', // 금색
        '#FFFFFF', // 화이트
        '#FF1744', // 빨강
        '#00E5FF', // 하늘색
        '#FFEB3B', // 노랑
        '#9C27B0', // 보라
        '#4CAF50', // 초록
        '#FF9800', // 오렌지
        '#E91E63', // 진한 핑크
        '#00BCD4'  // 청록
    ];
    
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const size = Math.random() * 8 + 6; // 6-14px
            const color = colors[Math.floor(Math.random() * colors.length)];
            const isCircle = Math.random() > 0.5;
            
            confetti.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background-color: ${color};
                left: ${Math.random() * 100}%;
                top: -10px;
                z-index: 1001;
                border-radius: ${isCircle ? '50%' : '0'};
                box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
            `;
            
            document.body.appendChild(confetti);
            
            const animation = confetti.animate([
                { 
                    transform: `translateY(0) rotate(0deg)`,
                    opacity: 1
                },
                { 
                    transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            animation.onfinish = () => {
                document.body.removeChild(confetti);
            };
        }, i * 30);
    }
}

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);