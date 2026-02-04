const words = [
    "apple", "banana", "orange", "grape", "melon", "peach"
];

const startBtn = document.getElementById("startBtn");
const wordDisplay = document.getElementById("word");
const input = document.getElementById("input");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

let score = 0;
let time = 30;
let timer = null;
let isPlaying = false;

// 初期状態
input.disabled = true;

// ランダム単語
function setWord() {
    const randomIndex = Math.floor(Math.random() * words.length);
    wordDisplay.textContent = words[randomIndex];
}

// ゲーム開始
function startGame() {
    if (isPlaying) return;

    isPlaying = true;
    score = 0;
    time = 30;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    startBtn.classList.add("hidden");
    wordDisplay.classList.remove("hidden");

    input.disabled = false;
    input.value = "";
    input.focus();

    setWord();

    timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time === 0) {
            clearInterval(timer);
            endGame();
        }
    }, 1000);
}

// ゲーム終了
function endGame() {
    isPlaying = false;
    input.disabled = true;
    startBtn.classList.remove("hidden");
    wordDisplay.classList.add("hidden");
    alert("ゲーム終了！スコア：" + score);
}

// 入力判定
input.addEventListener("input", () => {
    if (!isPlaying) return;

    if (input.value === wordDisplay.textContent) {
        score++;
        scoreDisplay.textContent = score;
        input.value = "";
        setWord();
    }
});

// ボタンで開始
startBtn.addEventListener("click", startGame);
