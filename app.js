const screens = document.querySelectorAll('.screen');
setTimeout(() => showScreen('screen-quiz-prompt'), 3000);
}


let quizPool = [], quizIndex = 0, quizScore = 0, timer;
const QUESTION_TIME = 6;


function startQuiz() {
showScreen('screen-quiz');
quizPool = shuffle([...quizQuestions]).slice(0,5);
quizIndex = 0;
quizScore = 0;
loadQuiz();
}


function loadQuiz() {
if (quizIndex >= quizPool.length) {
document.getElementById('result-text').textContent = `Your Score: ${quizScore}/5 🌍`;
showScreen('screen-result');
return;
}


const q = quizPool[quizIndex];
document.getElementById('quiz-question').textContent = q.q;
const opts = document.getElementById('quiz-options');
opts.innerHTML = '';


['True','False'].forEach(val => {
const btn = document.createElement('button');
btn.textContent = val;
btn.onclick = () => {
if ((val === 'True') === q.a) quizScore++;
clearInterval(timer);
quizIndex++;
loadQuiz();
};
opts.appendChild(btn);
});


let timeLeft = QUESTION_TIME;
document.getElementById('timer').textContent = `⏳ ${timeLeft}`;


timer = setInterval(() => {
timeLeft--;
document.getElementById('timer').textContent = `⏳ ${timeLeft}`;
if (timeLeft <= 0) {
clearInterval(timer);
quizIndex++;
loadQuiz();
}
}, 1000);
}


function shuffle(arr) {
for (let i = arr.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[arr[i], arr[j]] = [arr[j], arr[i]];
}
return arr;
}


function restartScan() {
document.getElementById('scan-text').textContent = 'Align barcode inside the box';
showScreen('screen-scan');
}


function showOutro() {
showScreen('screen-outro');
}