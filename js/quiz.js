// js/quiz.js

// Banco de perguntas sobre UK e Irlanda
const questions = [
    // Inglaterra
    {
        country: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        question: "Qual é a capital da Inglaterra?",
        options: ["Manchester", "Liverpool", "Londres", "Birmingham"],
        correct: 2,
        flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        country: "Inglaterra",
        question: "Qual rio famoso atravessa Londres?",
        options: ["Rio Tâmisa", "Rio Sena", "Rio Danúbio", "Rio Reno"],
        correct: 0,
        flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        country: "Inglaterra",
        question: "Qual é o nome do famoso relógio do Parlamento Britânico?",
        options: ["Big Ben", "London Eye", "Tower Bridge", "Buckingham"],
        correct: 0,
        flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        country: "Inglaterra",
        question: "Qual time de futebol é conhecido como 'The Red Devils'?",
        options: ["Liverpool", "Manchester United", "Arsenal", "Chelsea"],
        correct: 1,
        flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        country: "Inglaterra",
        question: "Quem escreveu 'Romeu e Julieta'?",
        options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "J.K. Rowling"],
        correct: 2,
        flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    
    // Escócia
    {
        country: "Escócia",
        question: "Qual é a capital da Escócia?",
        options: ["Glasgow", "Aberdeen", "Edimburgo", "Dundee"],
        correct: 2,
        flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿"
    },
    {
        country: "Escócia",
        question: "Qual instrumento musical é símbolo da Escócia?",
        options: ["Harpa", "Gaita de fole", "Violino", "Flauta"],
        correct: 1,
        flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿"
    },
    {
        country: "Escócia",
        question: "Qual é o monstro lendário do Lago Ness?",
        options: ["Nessie", "Bigfoot", "Yeti", "Kraken"],
        correct: 0,
        flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿"
    },
    {
        country: "Escócia",
        question: "Qual tecido xadrez é originário da Escócia?",
        options: ["Tartan", "Plaid", "Tweed", "Flanela"],
        correct: 0,
        flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿"
    },
    
    // País de Gales
    {
        country: "País de Gales",
        question: "Qual é a capital do País de Gales?",
        options: ["Swansea", "Cardiff", "Newport", "Bangor"],
        correct: 1,
        flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿"
    },
    {
        country: "País de Gales",
        question: "Qual é o nome do dragão vermelho no brasão de Gales?",
        options: ["Draco", "Y Ddraig Goch", "Smaug", "Wyvern"],
        correct: 1,
        flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿"
    },
    {
        country: "País de Gales",
        question: "Qual ator galês famoso interpretou Hannibal Lecter?",
        options: ["Michael Sheen", "Richard Burton", "Anthony Hopkins", "Tom Jones"],
        correct: 2,
        flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿"
    },
    
    // Irlanda do Norte
    {
        country: "Irlanda do Norte",
        question: "Qual é a capital da Irlanda do Norte?",
        options: ["Derry", "Belfast", "Lisburn", "Newry"],
        correct: 1,
        flag: "🇬🇧"
    },
    {
        country: "Irlanda do Norte",
        question: "Qual formação rochosa famosa fica na Irlanda do Norte?",
        options: ["Stonehenge", "Giant's Causeway", "Cliffs of Moher", "Ring of Kerry"],
        correct: 1,
        flag: "🇬🇧"
    },
    {
        country: "Irlanda do Norte",
        question: "O Titanic foi construído em qual cidade da Irlanda do Norte?",
        options: ["Dublin", "Cork", "Belfast", "Galway"],
        correct: 2,
        flag: "🇬🇧"
    },
    
    // Irlanda (República)
    {
        country: "Irlanda",
        question: "Qual é a capital da República da Irlanda?",
        options: ["Cork", "Galway", "Limerick", "Dublin"],
        correct: 3,
        flag: "🇮🇪"
    },
    {
        country: "Irlanda",
        question: "Qual é o símbolo nacional da Irlanda?",
        options: ["Trevo de três folhas", "Trevo de quatro folhas", "Rosa", "Cardo"],
        correct: 0,
        flag: "🇮🇪"
    },
    {
        country: "Irlanda",
        question: "Qual festa irlandesa é celebrada em 17 de março?",
        options: ["Halloween", "St. Patrick's Day", "Bloomsday", "Samhain"],
        correct: 1,
        flag: "🇮🇪"
    },
    {
        country: "Irlanda",
        question: "Qual bebida escura famosa é produzida em Dublin desde 1759?",
        options: ["Whiskey Jameson", "Guinness", "Baileys", "Murphy's"],
        correct: 1,
        flag: "🇮🇪"
    }
];

// Variáveis do jogo
let currentQuestion = 0;
let score = 0;
let playerName = "";
let correctCount = 0;
let wrongCount = 0;
let ranking = JSON.parse(localStorage.getItem('quizRanking')) || [];

// Elementos DOM
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen'),
    ranking: document.getElementById('ranking-screen')
};

// Event Listeners
document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('view-ranking-btn').addEventListener('click', () => showScreen('ranking'));
document.getElementById('view-ranking-result-btn').addEventListener('click', () => showScreen('ranking'));
document.getElementById('play-again-btn').addEventListener('click', resetQuiz);
document.getElementById('save-score-btn').addEventListener('click', saveScore);
document.getElementById('back-btn').addEventListener('click', () => showScreen('start'));

// Funções
function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function startQuiz() {
    const nameInput = document.getElementById('player-name');
    const errorMsg = document.getElementById('name-error');
    
    playerName = nameInput.value.trim();
    
    if (!playerName) {
        errorMsg.classList.add('show');
        nameInput.focus();
        return;
    }
    
    errorMsg.classList.remove('show');
    currentQuestion = 0;
    score = 0;
    correctCount = 0;
    wrongCount = 0;
    
    // Embaralhar perguntas
    shuffleArray(questions);
    
    showScreen('quiz');
    loadQuestion();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function loadQuestion() {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('question-counter').textContent = `${currentQuestion + 1}/${questions.length}`;
    document.getElementById('current-score').textContent = score;
    document.getElementById('flag-icon').textContent = question.flag;
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const letters = ['A', 'B', 'C', 'D'];
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            <span class="option-text">${option}</span>
        `;
        btn.onclick = () => selectAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
    
    // Animação de entrada
    const card = document.getElementById('question-card');
    card.style.animation = 'none';
    setTimeout(() => card.style.animation = 'slideIn 0.5s ease', 10);
}

function selectAnswer(selectedIndex, selectedBtn) {
    const question = questions[currentQuestion];
    const allBtns = document.querySelectorAll('.option-btn');
    
    allBtns.forEach(btn => btn.classList.add('disabled'));
    
    if (selectedIndex === question.correct) {
        selectedBtn.classList.add('correct');
        score++;
        correctCount++;
        
        // Efeito de confete para resposta certa
        createConfetti(selectedBtn);
    } else {
        selectedBtn.classList.add('wrong');
        wrongCount++;
        // Mostrar a resposta correta
        allBtns[question.correct].classList.add('correct');
    }
    
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function createConfetti(element) {
    const colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = rect.left + rect.width / 2 + 'px';
        confetti.style.top = rect.top + 'px';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        document.body.appendChild(confetti);
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 5 + Math.random() * 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 5;
        
        let x = 0, y = 0;
        const animate = () => {
            x += vx;
            y += vy + 0.5;
            confetti.style.transform = `translate(${x}px, ${y}px)`;
            confetti.style.opacity = 1 - (y / 200);
            
            if (y < 200) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        };
        requestAnimationFrame(animate);
    }
}

function showResults() {
    showScreen('result');
    
    const percentage = (score / questions.length) * 100;
    let message = "";
    
    if (percentage === 100) {
        message = "Perfeito! Você é um expert! 🌟";
    } else if (percentage >= 80) {
        message = "Excelente! Você conhece muito bem o UK e Irlanda! 🎉";
    } else if (percentage >= 60) {
        message = "Muito bom! Continue aprendendo! 👍";
    } else if (percentage >= 40) {
        message = "Bom esforço! Pratique mais um pouco! 📚";
    } else {
        message = "Continue tentando! A prática leva à perfeição! 💪";
    }
    
    document.getElementById('final-message').textContent = message;
    document.getElementById('final-score').textContent = score;
    document.getElementById('correct-answers').textContent = correctCount;
    document.getElementById('wrong-answers').textContent = wrongCount;
}

function saveScore() {
    const newEntry = {
        name: playerName,
        score: score,
        date: new Date().toLocaleDateString('pt-BR'),
        percentage: Math.round((score / questions.length) * 100)
    };
    
    ranking.push(newEntry);
    ranking.sort((a, b) => b.score - a.score);
    ranking = ranking.slice(0, 10); // Manter apenas top 10
    
    localStorage.setItem('quizRanking', JSON.stringify(ranking));
    
    document.getElementById('save-score-btn').textContent = '✓ Salvo!';
    document.getElementById('save-score-btn').disabled = true;
    
    setTimeout(() => {
        showRanking();
    }, 1000);
}

function showRanking() {
    showScreen('ranking');
    renderRanking();
}

function renderRanking() {
    const list = document.getElementById('ranking-list');
    list.innerHTML = '';
    
    if (ranking.length === 0) {
        list.innerHTML = '<div class="empty-ranking">Nenhuma pontuação registrada ainda. Seja o primeiro!</div>';
        return;
    }
    
    ranking.forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = 'ranking-item';
        
        if (index === 0) item.classList.add('top-1');
        else if (index === 1) item.classList.add('top-2');
        else if (index === 2) item.classList.add('top-3');
        
        const rankClass = index < 3 ? '' : 'other';
        
        item.innerHTML = `
            <div class="rank-number ${rankClass}">${index + 1}</div>
            <div class="player-info">
                <div class="player-name">${escapeHtml(entry.name)}</div>
                <div class="player-date">${entry.date}</div>
            </div>
            <div class="player-score">${entry.score}/18</div>
        `;
        
        list.appendChild(item);
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function resetQuiz() {
    document.getElementById('player-name').value = '';
    document.getElementById('save-score-btn').textContent = 'Salvar Pontuação';
    document.getElementById('save-score-btn').disabled = false;
    showScreen('start');
}

// Permitir iniciar com Enter
document.getElementById('player-name').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startQuiz();
});