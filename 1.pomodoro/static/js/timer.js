let timer;
let timeLeft = 25 * 60; // 25分
let isRunning = false;

function updateDisplay() {
	const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
	const seconds = String(timeLeft % 60).padStart(2, '0');
	document.getElementById('timer-display').textContent = `${minutes}:${seconds}`;
}

function startTimer() {
	if (isRunning) return;
	isRunning = true;
	timer = setInterval(() => {
		if (timeLeft > 0) {
			timeLeft--;
			updateDisplay();
		} else {
			clearInterval(timer);
			isRunning = false;
			alert('ポモドーロ終了！');
		}
	}, 1000);
}

function pauseTimer() {
	if (!isRunning) return;
	clearInterval(timer);
	isRunning = false;
}

function resetTimer() {
	clearInterval(timer);
	timeLeft = 25 * 60;
	isRunning = false;
	updateDisplay();
}

document.getElementById('start-btn').addEventListener('click', startTimer);
document.getElementById('pause-btn').addEventListener('click', pauseTimer);
document.getElementById('reset-btn').addEventListener('click', resetTimer);

// 初期表示
updateDisplay();
