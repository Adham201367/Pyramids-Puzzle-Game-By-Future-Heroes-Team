const intervalId = setInterval(() => {
    const selectElement = document.getElementById("SelectLanguage");
    const selectedValue = selectElement.value;
    const selectedText = selectElement.options[selectElement.selectedIndex].text;
    if (selectedText === 'الإنجليزية') {
        location.href = 'Game.Html';
    }
}, 0.1);
const AsideBar = document.getElementById('AsideBar');
function AsideBarOpenClose() {
    const currentMargin = window.getComputedStyle(AsideBar).marginLeft;
    AsideBar.style.marginLeft = currentMargin === '-260px' ? '0px' : '-260px';
}
const Symbol = ['f', 'u', 'tu', 'r', 'e ', 'h', 'e', 'r', 'o', 'es'];
const AnswerOne   = document.getElementById('AnswerOne');
const AnswerTwo   = document.getElementById('AnswerTwo');
const AnswerThree = document.getElementById('AnswerThree');
const AnswerFour  = document.getElementById('AnswerFour');
const QuestionsEl = document.getElementById('Question');
const WordEl      = document.getElementById('Word');
let currentIndex = 0; 
let currentCorrectAnswer = ''; 
let symbolIndex = 0;     
const QuestionsData = [
    { question: "ما هو أول هرم تم بناؤه في مصر؟", correct: "زوسر", wrong: ["فرعون نارمر", "الهيروغليفية", "فرعون خوفو"] },
    { question: "من هو الفرعون الذي وحد مصر العليا والسفلى؟", correct: "فرعون نارمر", wrong: ["زوسر", "نبات البردي", "الأهرامات وأبو الهول"] },
    { question: "ما كانت لغة المصريين القدماء؟", correct: "الهيروغليفية", wrong: ["فرعون خوفو", "نعم", "في مصر"] },
    { question: "من بنى أبو الهول؟", correct: "فرعون خوفو", wrong: ["فرعون روجع التوحيد", "نبات البردي", "زوسر"] },
    { question: "ما هي أبرز العجائب المعمارية التي بناها المصريون القدماء؟", correct: "الأهرامات وأبو الهول", wrong: ["نعم", "في مصر", "زوسر"] },
    { question: "هل كان هناك نظام تعليمي في مصر القديمة؟", correct: "نعم", wrong: ["الهيروغليفية", "6 خطوات", "نبات البردي"] },
    { question: "من هو الملك المعروف بأخناتون؟", correct: "فرعون روجع التوحيد", wrong: ["فرعون خوفو", "في مصر", "6 خطوات"] },
    { question: "أين تقع الأهرامات؟", correct: "في مصر", wrong: ["زوسر", "نعم", "الأهرامات وأبو الهول"] },
    { question: "مم يتكون نبات البردي؟", correct: "نبات البردي", wrong: ["الهيروغليفية", "فرعون نارمر", "6 خطوات"] },
    { question: "كم عدد خطوات هرم زوسر؟", correct: "6 خطوات", wrong: ["زوسر", "الأهرامات وأبو الهول", "فرعون روجع التوحيد"] }
];
    function Ask() {
        if (currentIndex >= QuestionsData.length) {
            EndGame();
            return;
        }
        const q = QuestionsData[currentIndex];
        QuestionsEl.innerText = q.question;
        currentCorrectAnswer = q.correct;
        const options = [q.correct, ...q.wrong].sort(() => Math.random() - 0.5);
        AnswerOne.innerText   = options[0];
        AnswerTwo.innerText   = options[1];
        AnswerThree.innerText = options[2];
        AnswerFour.innerText  = options[3];
    }
    function CheckAnswer(selected) {
        if (selected === currentCorrectAnswer) {
            if (symbolIndex < Symbol.length) {
                WordEl.innerText += Symbol[symbolIndex];
                symbolIndex++;
            }
        }
        currentIndex++;
        Ask();
    }
    function EndGame() {
        QuestionsEl.innerText = '';
        AnswerOne.innerText = '';
        AnswerTwo.innerText = '';
        AnswerThree.innerText = '';
        AnswerFour.innerText = '';
        const finalQuestion = window.prompt('Enter The Meaning of this Hieroglyphics Symbol: 𓆑 𓇋 𓐍 𓂋 𓊃 𓎛 𓇋 𓂋 𓅱 𓊃');
        if (finalQuestion && finalQuestion.toLowerCase().trim() === 'future heroes') {
            location.href = 'Win.Html'
        } else {
            location.href = 'Lose.Html'
        }
    }
    AnswerOne.onclick   = () => CheckAnswer(AnswerOne.innerText);
    AnswerTwo.onclick   = () => CheckAnswer(AnswerTwo.innerText);
    AnswerThree.onclick = () => CheckAnswer(AnswerThree.innerText);
    AnswerFour.onclick  = () => CheckAnswer(AnswerFour.innerText);
    Ask();