class KeywordApp {
    constructor() {
        this.currentLanguage = 'javascript';
        this.currentMode = 'learn';
        this.currentKeywords = [];
        this.filteredKeywords = [];
        this.currentQuizIndex = 0;
        this.quizQuestions = [];
        this.quizScore = 0;
        this.currentCardIndex = 0;
        
        this.init();
    }
    
    init() {
        this.loadKeywords();
        this.setupEventListeners();
        this.updateStats();
        this.renderLearnMode();
    }
    
    setupEventListeners() {
        // Language selection
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchLanguage(e.target.dataset.lang);
            });
        });
        
        // Mode selection
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchMode(e.target.dataset.mode);
            });
        });
        
        // Search functionality
        const searchInput = document.getElementById('keyword-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterKeywords(e.target.value);
            });
        }
        
        // Quiz controls
        const startQuizBtn = document.getElementById('start-quiz');
        const restartQuizBtn = document.getElementById('restart-quiz');
        const nextQuestionBtn = document.getElementById('next-question');
        
        if (startQuizBtn) {
            startQuizBtn.addEventListener('click', () => this.startQuiz());
        }
        if (restartQuizBtn) {
            restartQuizBtn.addEventListener('click', () => this.restartQuiz());
        }
        if (nextQuestionBtn) {
            nextQuestionBtn.addEventListener('click', () => this.nextQuestion());
        }
        
        // Flashcard controls
        const prevCardBtn = document.getElementById('prev-card');
        const nextCardBtn = document.getElementById('next-card');
        const knowCardBtn = document.getElementById('know-card');
        const reviewCardBtn = document.getElementById('review-card');
        const flashcard = document.getElementById('flashcard');
        
        if (prevCardBtn) {
            prevCardBtn.addEventListener('click', () => this.previousCard());
        }
        if (nextCardBtn) {
            nextCardBtn.addEventListener('click', () => this.nextCard());
        }
        if (knowCardBtn) {
            knowCardBtn.addEventListener('click', () => this.markCardKnown());
        }
        if (reviewCardBtn) {
            reviewCardBtn.addEventListener('click', () => this.markCardReview());
        }
        if (flashcard) {
            flashcard.addEventListener('click', () => this.flipCard());
        }
        
        // Modal controls
        const modal = document.getElementById('keyword-modal');
        const closeModal = document.getElementById('close-modal');
        
        if (closeModal) {
            closeModal.addEventListener('click', () => this.closeModal());
        }
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }
    }
    
    loadKeywords() {
        this.currentKeywords = keywordsData[this.currentLanguage] || [];
        this.filteredKeywords = [...this.currentKeywords];
    }
    
    switchLanguage(language) {
        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-lang="${language}"]`).classList.add('active');
        
        this.currentLanguage = language;
        this.loadKeywords();
        this.updateStats();
        
        // Re-render current mode
        if (this.currentMode === 'learn') {
            this.renderLearnMode();
        } else if (this.currentMode === 'quiz') {
            this.renderQuizMode();
        } else if (this.currentMode === 'flashcard') {
            this.renderFlashcardMode();
        }
    }
    
    switchMode(mode) {
        // Update active mode button
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
        
        // Hide all content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show selected mode
        document.getElementById(`${mode}-mode`).classList.remove('hidden');
        
        this.currentMode = mode;
        
        // Render mode-specific content
        if (mode === 'learn') {
            this.renderLearnMode();
        } else if (mode === 'quiz') {
            this.renderQuizMode();
        } else if (mode === 'flashcard') {
            this.renderFlashcardMode();
        }
    }
    
    updateStats() {
        document.getElementById('current-lang').textContent = this.currentLanguage.charAt(0).toUpperCase() + this.currentLanguage.slice(1);
        document.getElementById('keyword-count').textContent = this.currentKeywords.length;
        document.getElementById('quiz-score').textContent = `${this.quizScore}/${this.quizQuestions.length || 0}`;
    }
    
    filterKeywords(searchTerm) {
        const term = searchTerm.toLowerCase();
        this.filteredKeywords = this.currentKeywords.filter(keyword => 
            keyword.keyword.toLowerCase().includes(term) ||
            keyword.description.toLowerCase().includes(term) ||
            keyword.category.toLowerCase().includes(term)
        );
        this.renderLearnMode();
    }
    
    renderLearnMode() {
        const container = document.getElementById('keywords-container');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.filteredKeywords.forEach(keyword => {
            const card = document.createElement('div');
            card.className = 'keyword-card';
            card.innerHTML = `
                <div class="keyword-category">${keyword.category}</div>
                <div class="keyword-name">${keyword.keyword}</div>
                <div class="keyword-description">${keyword.description}</div>
            `;
            
            card.addEventListener('click', () => {
                this.showModal(keyword);
            });
            
            container.appendChild(card);
        });
    }
    
    showModal(keyword) {
        const modal = document.getElementById('keyword-modal');
        document.getElementById('modal-keyword').textContent = keyword.keyword;
        document.getElementById('modal-description').textContent = keyword.description;
        document.getElementById('modal-example').textContent = keyword.example;
        document.getElementById('modal-category').textContent = keyword.category;
        
        modal.classList.remove('hidden');
    }
    
    closeModal() {
        document.getElementById('keyword-modal').classList.add('hidden');
    }
    
    renderQuizMode() {
        document.getElementById('quiz-lang').textContent = this.currentLanguage.charAt(0).toUpperCase() + this.currentLanguage.slice(1);
        
        if (this.quizQuestions.length === 0) {
            this.resetQuizDisplay();
        }
    }
    
    startQuiz() {
        this.generateQuizQuestions();
        this.currentQuizIndex = 0;
        this.quizScore = 0;
        this.showQuestion();
        this.updateStats();
    }
    
    restartQuiz() {
        this.currentQuizIndex = 0;
        this.quizScore = 0;
        this.generateQuizQuestions();
        this.showQuestion();
        this.updateStats();
    }
    
    generateQuizQuestions() {
        const shuffled = [...this.currentKeywords].sort(() => 0.5 - Math.random());
        this.quizQuestions = shuffled.slice(0, Math.min(10, shuffled.length));
    }
    
    showQuestion() {
        if (this.currentQuizIndex >= this.quizQuestions.length) {
            this.showQuizResults();
            return;
        }
        
        const question = this.quizQuestions[this.currentQuizIndex];
        const allKeywords = [...this.currentKeywords];
        const wrongAnswers = allKeywords
            .filter(k => k.keyword !== question.keyword)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
        
        const options = [question, ...wrongAnswers].sort(() => 0.5 - Math.random());
        
        document.getElementById('quiz-keyword').textContent = question.keyword;
        document.getElementById('question-text').textContent = 'What does this keyword do?';
        
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';
        
        options.forEach(option => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.textContent = option.description;
            
            optionElement.addEventListener('click', () => {
                this.selectAnswer(option, question, optionsContainer);
            });
            
            optionsContainer.appendChild(optionElement);
        });
        
        // Update progress
        const progress = ((this.currentQuizIndex + 1) / this.quizQuestions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('quiz-progress-text').textContent = 
            `Question ${this.currentQuizIndex + 1} of ${this.quizQuestions.length}`;
        
        // Hide feedback
        document.getElementById('quiz-feedback').classList.add('hidden');
    }
    
    selectAnswer(selectedOption, correctAnswer, optionsContainer) {
        const isCorrect = selectedOption.keyword === correctAnswer.keyword;
        
        // Disable all options
        optionsContainer.querySelectorAll('.quiz-option').forEach(option => {
            option.style.pointerEvents = 'none';
            
            if (option.textContent === correctAnswer.description) {
                option.classList.add('correct');
            } else if (option.textContent === selectedOption.description && !isCorrect) {
                option.classList.add('incorrect');
            }
        });
        
        if (isCorrect) {
            this.quizScore++;
        }
        
        // Show feedback
        const feedback = document.getElementById('quiz-feedback');
        const feedbackText = document.getElementById('feedback-text');
        
        feedbackText.innerHTML = isCorrect 
            ? `<strong>Correct!</strong> ${correctAnswer.description}`
            : `<strong>Incorrect.</strong> The correct answer is: ${correctAnswer.description}`;
        
        feedback.classList.remove('hidden');
        this.updateStats();
    }
    
    nextQuestion() {
        this.currentQuizIndex++;
        this.showQuestion();
    }
    
    showQuizResults() {
        const percentage = Math.round((this.quizScore / this.quizQuestions.length) * 100);
        document.getElementById('question-text').textContent = 'Quiz Complete!';
        document.getElementById('quiz-keyword').textContent = `${this.quizScore}/${this.quizQuestions.length}`;
        
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h3>Final Score: ${percentage}%</h3>
                <p>${this.getScoreMessage(percentage)}</p>
            </div>
        `;
        
        document.getElementById('quiz-feedback').classList.add('hidden');
    }
    
    getScoreMessage(percentage) {
        if (percentage >= 90) return 'Excellent! You\'ve mastered these keywords!';
        if (percentage >= 70) return 'Great job! You have a solid understanding.';
        if (percentage >= 50) return 'Good effort! Keep practicing to improve.';
        return 'Keep studying! Practice makes perfect.';
    }
    
    resetQuizDisplay() {
        document.getElementById('question-text').textContent = 'Ready to test your knowledge?';
        document.getElementById('quiz-keyword').textContent = 'Click "Start Quiz" to begin';
        document.getElementById('quiz-options').innerHTML = '';
        document.getElementById('quiz-feedback').classList.add('hidden');
        document.getElementById('progress-fill').style.width = '0%';
        document.getElementById('quiz-progress-text').textContent = 'Question 0 of 0';
    }
    
    renderFlashcardMode() {
        if (this.currentKeywords.length === 0) return;
        
        this.currentCardIndex = 0;
        this.showFlashcard();
    }
    
    showFlashcard() {
        if (this.currentKeywords.length === 0) return;
        
        const keyword = this.currentKeywords[this.currentCardIndex];
        
        document.getElementById('flashcard-keyword').textContent = keyword.keyword;
        document.getElementById('flashcard-meaning').textContent = keyword.description;
        document.getElementById('flashcard-example').innerHTML = keyword.example.replace(/\\n/g, '<br>');
        
        // Reset card to front
        const flashcard = document.getElementById('flashcard');
        flashcard.classList.remove('flipped');
        
        // Update counter
        document.getElementById('card-counter').textContent = 
            `${this.currentCardIndex + 1} / ${this.currentKeywords.length}`;
    }
    
    flipCard() {
        const flashcard = document.getElementById('flashcard');
        flashcard.classList.toggle('flipped');
    }
    
    previousCard() {
        if (this.currentCardIndex > 0) {
            this.currentCardIndex--;
            this.showFlashcard();
        }
    }
    
    nextCard() {
        if (this.currentCardIndex < this.currentKeywords.length - 1) {
            this.currentCardIndex++;
            this.showFlashcard();
        }
    }
    
    markCardKnown() {
        // For future enhancement: track known cards
        this.nextCard();
    }
    
    markCardReview() {
        // For future enhancement: track cards that need review
        this.nextCard();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new KeywordApp();
});