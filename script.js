
const sentences = [
    "My First Vibe",
    "오늘도 해냈어요!",
    "조금씩 나아지고 있어요.",
    "이제 곧 완성이에요!"
];

let currentIndex = 0;

const titleElement = document.querySelector('.title');
const buttonElement = document.querySelector('.next-btn');

buttonElement.addEventListener('click', () => {
    // 다음 인덱스 계산 (순환)
    currentIndex = (currentIndex + 1) % sentences.length;

    // 자연스러운 전환을 위해 애니메이션 클래스 재시작
    titleElement.style.animation = 'none';
    titleElement.offsetHeight; // reflow 강제 발생

    // 새로운 텍스트 적용 및 애니메이션 다시 적용
    titleElement.textContent = sentences[currentIndex];
    titleElement.style.animation = 'slide-up-fade 1s cubic-bezier(0.16, 1, 0.3, 1) forwards';

    // 문장에 따른 버튼 색상 동적 변경
    switch (currentIndex) {
        case 0: // My First Vibe
            buttonElement.style.background = 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)';
            buttonElement.style.boxShadow = '0 10px 25px rgba(79, 70, 229, 0.3)';
            break;
        case 1: // 오늘도 해냈어요!
            buttonElement.style.background = 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)';
            buttonElement.style.boxShadow = '0 10px 25px rgba(245, 158, 11, 0.3)';
            break;
        case 2: // 조금씩 나아지고 있어요.
            buttonElement.style.background = 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)';
            buttonElement.style.boxShadow = '0 10px 25px rgba(249, 115, 22, 0.3)';
            break;
        case 3: // 이제 곧 완성이에요!
            buttonElement.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
            buttonElement.style.boxShadow = '0 10px 25px rgba(34, 197, 94, 0.3)';
            break;
    }
});
