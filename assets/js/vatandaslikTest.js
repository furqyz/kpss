// ── State ─────────────────────────────────────────────────────────────────
let shuffledQuestions = [];
let currentIndex = 0;
let answered = false;

// Stats for current session
let correctAnswers = 0;
let wrongAnswers = 0;
let skippedAnswers = 0;

// ── DOM refs ──────────────────────────────────────────────────────────────
const testCounter = document.getElementById('testCounter');
const progressBar = document.getElementById('progressBar');
const scoreCounter = document.getElementById('scoreCounter');

const quizContainer = document.getElementById('quiz-container');
const questionIndexBadge = document.getElementById('question-index-badge');
const questionTypeBadge = document.getElementById('question-type-badge');

const questionText = document.getElementById('question-text');
const mapContainer = document.getElementById('map-container');
const questionMap = document.getElementById('question-map');
const testOptions = document.getElementById('test-options');

const testFeedback = document.getElementById('test-feedback');
const skipBtn = document.getElementById('skip-btn');
const nextBtn = document.getElementById('next-question-btn');

const solutionPanel = document.getElementById('solution-panel');
const solutionBadge = document.getElementById('solution-badge');
const explanationText = document.getElementById('explanation-text');

const finishScreen = document.getElementById('finish-screen');
const finishEmoji = document.getElementById('finish-emoji');
const finalScore = document.getElementById('final-score');
const finalRating = document.getElementById('final-rating');

// ── Init Quiz ─────────────────────────────────────────────────────────────
function initQuiz() {
    shuffledQuestions = [...testQuestions].sort(() => Math.random() - 0.5);
    
    currentIndex = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    skippedAnswers = 0;
    
    updateStatsUI();
    
    if (finishScreen) finishScreen.classList.add('hidden');
    if (quizContainer) quizContainer.classList.remove('hidden');
    
    loadQuestion();
}

// ── Update Stats ──────────────────────────────────────────────────────────
function updateStatsUI() {
    if (scoreCounter) {
        scoreCounter.textContent = `${correctAnswers} ✓`;
    }
    if (testCounter && shuffledQuestions.length > 0) {
        testCounter.textContent = `Soru ${currentIndex + 1} / ${shuffledQuestions.length}`;
    }
    if (progressBar && shuffledQuestions.length > 0) {
        progressBar.style.width = `${(currentIndex / shuffledQuestions.length) * 100}%`;
    }
}

// ── Load Question ─────────────────────────────────────────────────────────
function loadQuestion() {
    answered = false;
    const q = shuffledQuestions[currentIndex];
    
    // index and progress update
    if (questionIndexBadge) questionIndexBadge.textContent = `Soru ${currentIndex + 1} / ${shuffledQuestions.length}`;
    
    // type badge
    if (questionTypeBadge) {
        questionTypeBadge.textContent = "⚖️ VATANDAŞLIK ÇIKMIŞ SORU";
        questionTypeBadge.className = "px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-bold rounded-md uppercase tracking-wider";
    }
    
    // question text
    if (questionText) {
        questionText.innerHTML = q.question.replace(/\n/g, '<br>');
    }
    
    // hide map container for Vatandaslik as there are no map questions
    if (mapContainer) mapContainer.classList.add('hidden');
    
    // reset panel & buttons
    if (solutionPanel) solutionPanel.classList.add('hidden');
    if (testFeedback) {
        testFeedback.className = "hidden text-center py-4 rounded-2xl font-bold transition-all duration-350";
        testFeedback.innerHTML = "";
    }
    if (nextBtn) nextBtn.classList.add('hidden');
    if (skipBtn) skipBtn.classList.remove('hidden');
    
    // render options
    if (testOptions) {
        testOptions.innerHTML = '';
        const sortedKeys = ['A', 'B', 'C', 'D', 'E'];
        
        sortedKeys.forEach(key => {
            const val = q.options[key];
            if (!val) return; // skip empty options
            
            const btn = document.createElement('button');
            btn.className = "option-btn w-full text-left p-4.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-medium text-sm md:text-base transition-all flex items-start gap-4 focus:outline-none focus:ring-2 focus:ring-purple-500/20";
            btn.innerHTML = `<span class="flex-shrink-0 w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold flex items-center justify-center border border-slate-200/50 dark:border-slate-700/50 group-hover:scale-95 transition-transform">${key}</span>
                             <span class="pt-1 select-text leading-relaxed">${val}</span>`;
            
            btn.addEventListener('click', () => handleAnswer(key, btn));
            testOptions.appendChild(btn);
        });
    }
    
    updateStatsUI();
}

// ── Handle Answer ────────────────────────────────────────────────────────
function handleAnswer(selectedKey, btnElement) {
    if (answered) return;
    answered = true;
    
    const q = shuffledQuestions[currentIndex];
    const correctKey = q.answer;
    
    // disable options and style them
    const buttons = testOptions.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.classList.remove('hover:bg-slate-50', 'dark:hover:bg-slate-800/50');
        
        // Find which key this button is for
        const key = btn.querySelector('span').textContent;
        if (key === correctKey) {
            // Correct option gets green border and background
            btn.className = "option-btn w-full text-left p-4.5 rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 font-semibold text-sm md:text-base transition-all flex items-start gap-4 focus:outline-none";
            const badge = btn.querySelector('span');
            badge.className = "flex-shrink-0 w-8 h-8 rounded-xl bg-emerald-500 text-white font-bold flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-none";
            badge.innerHTML = `<i class="fas fa-check"></i>`;
        } else if (key === selectedKey) {
            // Selected wrong option gets red border and background
            btn.className = "option-btn w-full text-left p-4.5 rounded-2xl border-2 border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 font-semibold text-sm md:text-base transition-all flex items-start gap-4 focus:outline-none";
            const badge = btn.querySelector('span');
            badge.className = "flex-shrink-0 w-8 h-8 rounded-xl bg-rose-500 text-white font-bold flex items-center justify-center shadow-lg shadow-rose-200 dark:shadow-none";
            badge.innerHTML = `<i class="fas fa-xmark"></i>`;
            btnElement.classList.add('shake');
        } else {
            // Other options fade out slightly
            btn.style.opacity = '0.5';
        }
    });
    
    // update stats
    if (selectedKey === correctKey) {
        correctAnswers++;
        showFeedback(true);
    } else {
        wrongAnswers++;
        showFeedback(false);
    }
    
    // Show explanation panel
    showExplanation();
    
    // Toggle button visibility
    if (skipBtn) skipBtn.classList.add('hidden');
    if (nextBtn) nextBtn.classList.remove('hidden');
    
    updateStatsUI();
}

// ── Feedback ──────────────────────────────────────────────────────────────
function showFeedback(isCorrect) {
    if (!testFeedback) return;
    testFeedback.classList.remove('hidden');
    if (isCorrect) {
        testFeedback.className = "text-center py-4 rounded-2xl font-bold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-sm md:text-base pop border border-emerald-100 dark:border-emerald-900/40";
        testFeedback.innerHTML = `<i class="fas fa-circle-check mr-2"></i> Harika! Doğru cevap verdiniz.`;
    } else {
        testFeedback.className = "text-center py-4 rounded-2xl font-bold bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-sm md:text-base pop border border-rose-100 dark:border-rose-900/40";
        testFeedback.innerHTML = `<i class="fas fa-circle-xmark mr-2"></i> Maalesef yanlış cevap.`;
    }
}

// ── Show Explanation ──────────────────────────────────────────────────────
function showExplanation() {
    if (!solutionPanel) return;
    const q = shuffledQuestions[currentIndex];
    
    solutionPanel.classList.remove('hidden');
    solutionPanel.classList.add('pop');
    
    if (solutionBadge) {
        solutionBadge.textContent = `Doğru Cevap: ${q.answer}`;
    }
    
    if (explanationText) {
        if (q.explanation && q.explanation.trim() !== "") {
            explanationText.innerHTML = q.explanation.replace(/\n/g, '<br>');
        } else {
            explanationText.innerHTML = `<span class="text-slate-400 dark:text-slate-600 italic">Bu sorunun özel bir açıklaması bulunmamaktadır.</span>`;
        }
    }
}

// ── Skip Question ────────────────────────────────────────────────────────
if (skipBtn) {
    skipBtn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        skippedAnswers++;
        
        // highlight correct answer in green
        const buttons = testOptions.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            btn.disabled = true;
            const key = btn.querySelector('span').textContent;
            const q = shuffledQuestions[currentIndex];
            if (key === q.answer) {
                btn.className = "option-btn w-full text-left p-4.5 rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 font-semibold text-sm md:text-base transition-all flex items-start gap-4 focus:outline-none";
                const badge = btn.querySelector('span');
                badge.className = "flex-shrink-0 w-8 h-8 rounded-xl bg-emerald-500 text-white font-bold flex items-center justify-center";
                badge.innerHTML = `<i class="fas fa-check"></i>`;
            } else {
                btn.style.opacity = '0.5';
            }
        });
        
        showExplanation();
        
        if (skipBtn) skipBtn.classList.add('hidden');
        if (nextBtn) nextBtn.classList.remove('hidden');
    });
}

// ── Next Question ────────────────────────────────────────────────────────
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex < shuffledQuestions.length) {
            loadQuestion();
        } else {
            showFinishScreen();
        }
    });
}

// ── Finish Screen ────────────────────────────────────────────────────────
function showFinishScreen() {
    if (quizContainer) quizContainer.classList.add('hidden');
    if (finishScreen) finishScreen.classList.remove('hidden');
    
    const total = shuffledQuestions.length;
    const rate = Math.round((correctAnswers / total) * 100);
    
    if (finalScore) {
        finalScore.innerHTML = `Toplam <strong>${total}</strong> sorudan <strong>${correctAnswers}</strong> doğru, <strong>${wrongAnswers}</strong> yanlış ve <strong>${skippedAnswers}</strong> boş yaptınız.`;
    }
    
    if (finalRating) {
        if (rate >= 85) {
            if (finishEmoji) finishEmoji.textContent = "🏆";
            finalRating.textContent = "Mükemmel! Tam bir Vatandaşlık Uzmanı!";
        } else if (rate >= 65) {
            if (finishEmoji) finishEmoji.textContent = "🌟";
            finalRating.textContent = "Harika! Çok iyi bir başarı oranı.";
        } else if (rate >= 40) {
            if (finishEmoji) finishEmoji.textContent = "👍";
            finalRating.textContent = "Güzel! Biraz daha gayretle daha iyi olabilir.";
        } else {
            if (finishEmoji) finishEmoji.textContent = "📚";
            finalRating.textContent = "Tekrar çalışarak eksiklerini giderebilirsin.";
        }
    }
}

// ── Restart Test ──────────────────────────────────────────────────────────
function restartTest() {
    initQuiz();
}

// Start
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
});
