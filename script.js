// ==========================================
// 1. 다크 모드 전환 스위치 (6일차 완성 기능 유지)
// ==========================================
const bodyEl = document.querySelector('body');
const themeBtn = document.querySelector('#theme-toggle-btn');

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        bodyEl.classList.toggle('dark-mode');

        if (bodyEl.classList.contains('dark-mode')) {
            themeBtn.textContent = "☀️ 라이트 모드";
        } else {
            themeBtn.textContent = "🌙 다크 모드";
        }
    });
}

// ==========================================
// 2. 프로젝트 상세 모달 팝업 열기 / 닫기 (6일차 완성 기능 유지)
// ==========================================
const openModalBtn = document.querySelector('#open-modal-btn');
const closeModalBtn = document.querySelector('#close-modal-btn');
const projectModal = document.querySelector('#project-modal');

if (openModalBtn && projectModal) {
    openModalBtn.addEventListener('click', () => {
        projectModal.classList.remove('hidden');
    });
}

if (closeModalBtn && projectModal) {
    closeModalBtn.addEventListener('click', () => {
        projectModal.classList.add('hidden');
    });
}

// ==========================================
// 3. 문의하기 폼 제출 연결 (3~4교시에 유효성 검사 로직 추가 예정!)
// ==========================================
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        // 폼 제출 시 화면 새로고침 방지
        event.preventDefault();
        console.log("문의하기 폼 제출 이벤트가 정상 연결되었습니다!");
    });
}