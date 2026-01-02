// 즐겨찾기 배열
let favorites = [];

// 랜덤 요소 선택 함수
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// 닉네임 생성 함수
function generateNickname() {
    const adjective = getRandomElement(adjectives);
    const noun = getRandomElement(nouns);
    return adjective + " " + noun;
}

// 닉네임 표시 함수
function displayNickname() {
    const nicknameDisplay = document.getElementById('nicknameDisplay');
    const nickname = generateNickname();
    nicknameDisplay.textContent = nickname;
}

// localStorage에서 즐겨찾기 로드
function loadFavorites() {
    const saved = localStorage.getItem('nicknameFavorites');
    if (saved) {
        favorites = JSON.parse(saved);
    }
    renderFavorites();
}

// localStorage에 즐겨찾기 저장
function saveFavorites() {
    localStorage.setItem('nicknameFavorites', JSON.stringify(favorites));
}

// 즐겨찾기 목록 렌더링
function renderFavorites() {
    const favoritesList = document.getElementById('favoritesList');

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<li class="empty-message">저장된 닉네임이 없습니다</li>';
        return;
    }

    favoritesList.innerHTML = '';
    favorites.forEach((nickname, index) => {
        const li = document.createElement('li');

        const nicknameSpan = document.createElement('span');
        nicknameSpan.textContent = nickname;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '삭제';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = () => deleteFavorite(index);

        li.appendChild(nicknameSpan);
        li.appendChild(deleteBtn);
        favoritesList.appendChild(li);
    });
}

// 현재 닉네임 저장
function saveCurrentNickname() {
    const nicknameDisplay = document.getElementById('nicknameDisplay');
    const currentNickname = nicknameDisplay.textContent;

    // 빈 닉네임이거나 초기 메시지인 경우
    if (!currentNickname || currentNickname === '새 닉네임 버튼을 눌러보세요') {
        alert('먼저 닉네임을 생성해주세요!');
        return;
    }

    // 중복 체크
    if (favorites.includes(currentNickname)) {
        alert('이미 저장된 닉네임입니다!');
        return;
    }

    favorites.unshift(currentNickname); // 최신 항목을 맨 위에 추가
    saveFavorites();
    renderFavorites();
    alert('저장되었습니다!');
}

// 즐겨찾기 삭제
function deleteFavorite(index) {
    if (confirm('이 닉네임을 삭제하시겠습니까?')) {
        favorites.splice(index, 1);
        saveFavorites();
        renderFavorites();
    }
}

// 버튼 클릭 이벤트 리스너
document.getElementById('generateBtn').addEventListener('click', displayNickname);
document.getElementById('saveBtn').addEventListener('click', saveCurrentNickname);

// 페이지 로드 시 첫 닉네임 생성 및 즐겨찾기 로드
window.addEventListener('load', () => {
    displayNickname();
    loadFavorites();
});
