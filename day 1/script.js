const titleElement = document.querySelector('.title');
const nextBtn = document.querySelector('.next-btn');

const sentences = [
    'My First Vibe',
    '오늘도 해냈어요!',
    '조금씩 나아지고 있어요.',
    '완성이 눈앞이에요!'
];

const btnColors = ['', 'btn-yellow', 'btn-orange', 'btn-green'];
let currentIndex = 0;

nextBtn.addEventListener('click', () => {
    // 이전 색상 지우기
    if (btnColors[currentIndex]) {
        nextBtn.classList.remove(btnColors[currentIndex]);
    }

    // 인덱스 증가 (배열 길이를 넘어가면 다시 0으로)
    currentIndex = (currentIndex + 1) % sentences.length;
    
    // 부드러운 전환을 위해 애니메이션 재시작 트릭
    titleElement.style.animation = 'none';
    titleElement.offsetHeight; /* 강제 리플로우(reflow) 발생 */
    titleElement.style.animation = null; 
    
    // 새로운 텍스트와 색상 적용
    titleElement.textContent = sentences[currentIndex];
    if (btnColors[currentIndex]) {
        nextBtn.classList.add(btnColors[currentIndex]);
    }
});
