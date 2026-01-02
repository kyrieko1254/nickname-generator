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

// 버튼 클릭 이벤트 리스너
document.getElementById('generateBtn').addEventListener('click', displayNickname);

// 페이지 로드 시 첫 닉네임 생성
window.addEventListener('load', displayNickname);
