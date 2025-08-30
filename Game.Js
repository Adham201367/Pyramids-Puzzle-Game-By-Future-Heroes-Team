    const intervalId = setInterval(() => {
        const selectElement = document.getElementById("SelectLanguage");
        const selectedValue = selectElement.value;
        const selectedText = selectElement.options[selectElement.selectedIndex].text;
        if (selectedText === 'Arabic') {
            location.href = 'ArabicGame.Html';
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
        { question: "What was the first pyramid built in Egypt?", correct: "Djoser", wrong: ["Pharaoh Narmer", "Hieroglyphics", "Pharaoh Khafre"] },
        { question: "Who was the pharaoh who united Upper and Lower Egypt?", correct: "Pharaoh Narmer", wrong: ["Djoser", "Papyrus plant", "The Pyramids, Sphinx"] },
        { question: "What was the language of the ancient Egyptians?", correct: "Hieroglyphics", wrong: ["Pharaoh Khafre", "Yes", "In Egypt"] },
        { question: "Who built the Sphinx?", correct: "Pharaoh Khafre", wrong: ["A pharaoh who promoted monotheism", "Papyrus plant", "Djoser"] },
        { question: "What are the most prominent architectural wonders built by the ancient Egyptians?", correct: "The Pyramids, Sphinx", wrong: ["Yes", "In Egypt", "Djoser"] },
        { question: "Was there an educational system in ancient Egypt?", correct: "Yes", wrong: ["Hieroglyphics", "6 steps", "Papyrus plant"] },
        { question: "Who is the king known as Akhenaten?", correct: "A pharaoh who promoted monotheism", wrong: ["Pharaoh Khafre", "In Egypt", "6 steps"] },
        { question: "Where are the pyramids located?", correct: "In Egypt", wrong: ["Djoser", "Yes", "The Pyramids, Sphinx"] },
        { question: "What is papyrus made of?", correct: "Papyrus plant", wrong: ["Hieroglyphics", "Pharaoh Narmer", "6 steps"] },
        { question: "How many steps does the pyramid of Djoser have?", correct: "6 steps", wrong: ["Djoser", "The Pyramids, Sphinx", "8 Steps"] }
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