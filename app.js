// Enhanced AI Quiz Game with Comprehensive Score Tracking and Analytics - FIXED
class EnhancedQuizGameWithAnalytics {
    constructor() {
        // Quiz data from the provided JSON structure
        this.quizData = {
            "quiz_rounds": [
                {
                    "id": "round1",
                    "title": "AI Basics 🤖",
                    "description": "Let's start with the fundamentals",
                    "questions": [
                        {
                            "question": "What does LLM stand for?",
                            "options": ["Large Language Model", "Linear Learning Machine", "Logical Language Method", "Latest Learning Module"],
                            "correct": 0,
                            "difficulty": "easy",
                            "explanation": "LLM stands for Large Language Model - AI systems trained on vast amounts of text to understand and generate human-like responses.",
                            "points": 10,
                            "fun_fact": "The largest LLMs today are trained on trillions of words from the internet!"
                        },
                        {
                            "question": "Which company created ChatGPT?",
                            "options": ["Google", "Microsoft", "OpenAI", "Meta"],
                            "correct": 2,
                            "difficulty": "easy",
                            "explanation": "ChatGPT was created by OpenAI and launched in November 2022, reaching 100 million users in just 2 months!",
                            "points": 10,
                            "fun_fact": "ChatGPT became the fastest-growing app in history!"
                        },
                        {
                            "question": "How do LLMs primarily 'understand' text?",
                            "options": ["By memorizing dictionaries", "By breaking text into tokens", "By reading word by word", "By using spell checkers"],
                            "correct": 1,
                            "difficulty": "medium",
                            "explanation": "LLMs break text into 'tokens' - roughly 4 characters or 0.75 words each. This is how they process and understand language!",
                            "points": 15,
                            "fun_fact": "A single page of text contains approximately 500-750 tokens."
                        },
                        {
                            "question": "What makes LLMs different from traditional search engines?",
                            "options": ["They're faster", "They generate new text instead of just finding existing content", "They use less electricity", "They're always accurate"],
                            "correct": 1,
                            "difficulty": "medium",
                            "explanation": "Unlike search engines that find existing content, LLMs generate brand new text based on patterns learned from training data.",
                            "points": 15,
                            "fun_fact": "LLMs can write poetry, code, and even recipes they've never seen before!"
                        }
                    ]
                },
                {
                    "id": "round2",
                    "title": "Workplace Impact 💼",
                    "description": "How AI is transforming your work",
                    "questions": [
                        {
                            "question": "By what percentage can LLMs boost worker productivity on average?",
                            "options": ["10-20%", "25-35%", "40-66%", "70-80%"],
                            "correct": 2,
                            "difficulty": "medium",
                            "explanation": "Studies show LLMs can boost productivity by 40-66% on average, with the biggest gains for junior staff and writing tasks!",
                            "points": 15,
                            "fun_fact": "That's like getting an extra 3-4 hours of productive work in an 8-hour day!"
                        },
                        {
                            "question": "What percentage of Fortune 500 companies have ChatGPT accounts?",
                            "options": ["45%", "60%", "80%", "95%"],
                            "correct": 2,
                            "difficulty": "hard",
                            "explanation": "Over 80% of Fortune 500 companies registered ChatGPT accounts within just 9 months of its launch - showing rapid enterprise adoption!",
                            "points": 20,
                            "fun_fact": "That's 400+ of the world's largest companies using AI!"
                        },
                        {
                            "question": "Which work function sees the biggest productivity gains from AI?",
                            "options": ["Data analysis", "Customer service", "Writing tasks", "Financial planning"],
                            "correct": 2,
                            "difficulty": "medium",
                            "explanation": "Writing tasks see the biggest gains - ChatGPT reduced task completion time by 40% and improved quality by 18% for writing assignments!",
                            "points": 15,
                            "fun_fact": "AI can help write emails, reports, and proposals in minutes instead of hours."
                        },
                        {
                            "question": "What percentage of workers using AI secretly haven't told their managers?",
                            "options": ["25%", "45%", "68%", "82%"],
                            "correct": 2,
                            "difficulty": "hard",
                            "explanation": "68% of professionals using AI at work haven't informed their managers - creating a 'shadow AI' adoption trend!",
                            "points": 20,
                            "fun_fact": "This creates a hidden productivity revolution happening right under management's nose!"
                        }
                    ]
                },
                {
                    "id": "round3",
                    "title": "Shocking Facts ⚡",
                    "description": "Mind-blowing AI statistics",
                    "questions": [
                        {
                            "question": "How much does it cost to run ChatGPT daily?",
                            "options": ["$70,000", "$200,000", "$700,000", "$1.2 million"],
                            "correct": 2,
                            "difficulty": "hard",
                            "explanation": "OpenAI spends approximately $700,000 DAILY to run ChatGPT - that's about $255 million per year just in operating costs!",
                            "points": 20,
                            "fun_fact": "That's enough to buy a new Ferrari every single day!"
                        },
                        {
                            "question": "How many people will work in AI by 2025?",
                            "options": ["25 million", "50 million", "75 million", "97 million"],
                            "correct": 3,
                            "difficulty": "hard",
                            "explanation": "As many as 97 million people are projected to work in the AI space by 2025 - representing massive job creation!",
                            "points": 20,
                            "fun_fact": "That's more than the entire population of Germany working in AI!"
                        },
                        {
                            "question": "What's the projected AI market value by 2030?",
                            "options": ["$500 billion", "$1.2 trillion", "$1.81 trillion", "$2.5 trillion"],
                            "correct": 2,
                            "difficulty": "hard",
                            "explanation": "The AI market is valued at $391 billion in 2025 and projected to reach $1.81 trillion by 2030!",
                            "points": 20,
                            "fun_fact": "That's larger than the entire GDP of Canada!"
                        },
                        {
                            "question": "What percentage of companies have achieved true 'AI maturity'?",
                            "options": ["1%", "15%", "35%", "50%"],
                            "correct": 0,
                            "difficulty": "hard",
                            "explanation": "Only 1% of companies have achieved true 'AI maturity' despite widespread adoption - showing huge opportunity for growth!",
                            "points": 20,
                            "fun_fact": "99% of companies are still learning how to use AI effectively!"
                        }
                    ]
                },
                {
                    "id": "round4",
                    "title": "Future Trends 🚀",
                    "description": "What's coming in 2025-2026",
                    "questions": [
                        {
                            "question": "What is 'Agentic AI' expected to manage by 2026?",
                            "options": ["10% of workflows", "30% of network operations", "50% of data processing", "70% of customer service"],
                            "correct": 1,
                            "difficulty": "hard",
                            "explanation": "Agentic AI - autonomous AI agents - are projected to manage 30% of network operations by 2026, handling routine workflows end-to-end!",
                            "points": 20,
                            "fun_fact": "These AI agents will work 24/7 without breaks, managing entire systems automatically!"
                        },
                        {
                            "question": "What percentage of companies will adopt private LLM deployments by late 2026?",
                            "options": ["35%", "45%", "55%", "75%"],
                            "correct": 2,
                            "difficulty": "medium",
                            "explanation": "55% of organizations will adopt private LLM deployments by late 2026 to safeguard sensitive data and maintain compliance!",
                            "points": 15,
                            "fun_fact": "Companies want the power of AI while keeping their secrets safe!"
                        },
                        {
                            "question": "How much new enterprise value will multi-modal AI create by 2027?",
                            "options": ["$50 billion", "$100 billion", "$200 billion", "$500 billion"],
                            "correct": 2,
                            "difficulty": "hard",
                            "explanation": "Multi-modal LLMs that process text, vision, and voice will drive an estimated $200 billion in new enterprise value by 2027!",
                            "points": 20,
                            "fun_fact": "Imagine AI that can see, hear, read, and respond all at once!"
                        },
                        {
                            "question": "According to Forrester, what will happen to AI experimentation by end of 2025?",
                            "options": ["It will increase", "Companies will stop experimenting", "It will become regulated", "Costs will decrease"],
                            "correct": 1,
                            "difficulty": "medium",
                            "explanation": "Forrester predicts that by end of 2025, firms will no longer be experimenting with AI - they'll be racing to keep up with AI's acceleration!",
                            "points": 15,
                            "fun_fact": "The experimental phase is over - it's time for full AI adoption!"
                        }
                    ]
                }
            ],
            "did_you_know_facts": [
                {
                    "title": "Speed Record",
                    "fact": "ChatGPT reached 100 million users in just 2 months - the fastest app growth in history!",
                    "icon": "🚀"
                },
                {
                    "title": "Hidden Usage",
                    "fact": "68% of professionals use AI at work without telling their managers - creating 'shadow AI' adoption!",
                    "icon": "🕵️‍♂️"
                },
                {
                    "title": "Career Boost",
                    "fact": "38% of workers using ChatGPT have received raises, citing improved job performance!",
                    "icon": "💰"
                },
                {
                    "title": "Manufacturing Impact",
                    "fact": "Manufacturing industry stands to gain $3.78 trillion from AI by 2035!",
                    "icon": "🏭"
                }
            ],
            "achievement_badges": [
                {
                    "min_score": 0,
                    "max_score": 30,
                    "title": "AI Curious 🤔",
                    "message": "Great start! You're beginning your AI journey. Keep exploring to unlock AI's potential!",
                    "color": "#6B7280",
                    "recommendations": ["Start with basic AI tools like ChatGPT", "Read introductory AI articles", "Attend AI awareness sessions"]
                },
                {
                    "min_score": 31,
                    "max_score": 60,
                    "title": "LLM Explorer 🔍",
                    "message": "Nice work! You're getting familiar with AI concepts. Time to dive deeper!",
                    "color": "#3B82F6",
                    "recommendations": ["Experiment with different AI prompts", "Join AI discussion groups", "Try AI tools in your daily work"]
                },
                {
                    "min_score": 61,
                    "max_score": 85,
                    "title": "AI Enthusiast 🚀",
                    "message": "Impressive! You have solid AI knowledge. You're ready to leverage AI in your work!",
                    "color": "#10B981",
                    "recommendations": ["Lead AI initiatives in your team", "Mentor colleagues on AI usage", "Explore advanced AI applications"]
                },
                {
                    "min_score": 86,
                    "max_score": 100,
                    "title": "Future-Ready Professional ⭐",
                    "message": "Outstanding! You're an AI expert ready to lead your organization into the AI future!",
                    "color": "#F59E0B",
                    "recommendations": ["Develop AI strategy for your organization", "Speak at AI conferences", "Create AI training programs"]
                }
            ]
        };

        // Enhanced game state with detailed tracking
        this.currentRound = 0;
        this.currentQuestion = 0;
        this.score = 0;
        this.totalQuestions = 0;
        this.answeredQuestions = 0;
        this.correctAnswers = 0;
        this.timer = null;
        this.timeLeft = 30;
        this.questionAnswered = false;
        this.totalMaxScore = 200;
        
        // Enhanced tracking for analytics
        this.sessionId = this.generateSessionId();
        this.startTime = null;
        this.endTime = null;
        this.questionTimes = [];
        this.questionStartTime = null;
        this.questionResults = [];
        this.roundScores = [];
        this.difficultyStats = { easy: { correct: 0, total: 0 }, medium: { correct: 0, total: 0 }, hard: { correct: 0, total: 0 } };
        
        // Session management
        this.sessionHistory = this.loadSessionHistory();
        this.currentAttempt = this.sessionHistory.length + 1;
        
        // Performance charts
        this.performanceChart = null;
        this.roundBreakdownChart = null;
        this.sessionComparisonChart = null;
        
        this.calculateTotalQuestions();
        this.init();
    }

    generateSessionId() {
        return 'quiz_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    loadSessionHistory() {
        // Since we can't use localStorage, we'll maintain session history in memory
        if (!window.quizSessionHistory) {
            window.quizSessionHistory = [];
        }
        return window.quizSessionHistory;
    }

    saveSessionResult(result) {
        this.sessionHistory.push(result);
        window.quizSessionHistory = this.sessionHistory;
        this.updateSessionHistoryDisplay();
    }

    updateSessionHistoryDisplay() {
        const sessionHistoryElement = document.getElementById('session-history');
        const attemptsSummary = document.getElementById('attempts-summary');
        
        if (this.sessionHistory.length > 0 && sessionHistoryElement && attemptsSummary) {
            sessionHistoryElement.classList.remove('hidden');
            
            attemptsSummary.innerHTML = '';
            this.sessionHistory.forEach((attempt, index) => {
                const attemptCard = document.createElement('div');
                attemptCard.className = 'attempt-card neon-card';
                attemptCard.innerHTML = `
                    <div class="attempt-number">Attempt ${index + 1}</div>
                    <div class="attempt-score">${attempt.score}/${attempt.maxScore}</div>
                `;
                attemptsSummary.appendChild(attemptCard);
            });
        }
    }

    init() {
        // More robust initialization
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => this.setupEventListeners(), 100);
            });
        } else {
            setTimeout(() => this.setupEventListeners(), 100);
        }
        this.updateSessionHistoryDisplay();
    }

    setupEventListeners() {
        console.log('Setting up enhanced event listeners...');
        
        // Start Quiz button - more robust handling
        this.setupStartButton();
        this.setupGameButtons();
        this.setupExportButtons();
        this.setupModalButtons();
        
        console.log('Enhanced event listeners set up successfully');
    }

    setupStartButton() {
        const startBtn = document.getElementById('start-quiz-btn');
        console.log('Start button found:', !!startBtn);
        
        if (startBtn) {
            // Remove any existing listeners
            startBtn.replaceWith(startBtn.cloneNode(true));
            const newStartBtn = document.getElementById('start-quiz-btn');
            
            newStartBtn.addEventListener('click', (e) => {
                console.log('Start button clicked!');
                e.preventDefault();
                e.stopPropagation();
                this.startQuiz();
            });
            
            // Also add backup event handling
            newStartBtn.onclick = (e) => {
                console.log('Start button onclick triggered!');
                e.preventDefault();
                this.startQuiz();
            };
        } else {
            console.error('Start quiz button not found');
        }
    }

    setupGameButtons() {
        const continueBtn = document.getElementById('continue-btn');
        if (continueBtn) {
            continueBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextQuestion();
            });
        }

        const nextRoundBtn = document.getElementById('next-round-btn');
        if (nextRoundBtn) {
            nextRoundBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextRound();
            });
        }

        const playAgainBtn = document.getElementById('play-again-btn');
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.restartQuiz();
            });
        }
    }

    setupExportButtons() {
        const exportButtons = [
            { id: 'download-pdf-btn', handler: () => this.generatePDFReport() },
            { id: 'copy-results-btn', handler: () => this.copyResultsToClipboard() },
            { id: 'download-json-btn', handler: () => this.downloadJSONData() },
            { id: 'download-csv-btn', handler: () => this.downloadCSVData() },
            { id: 'email-results-btn', handler: () => this.emailResults() },
            { id: 'share-social-btn', handler: () => this.shareOnSocial() }
        ];

        exportButtons.forEach(({ id, handler }) => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    handler();
                });
            }
        });
    }

    setupModalButtons() {
        const closeReportModal = document.getElementById('close-report-modal');
        if (closeReportModal) {
            closeReportModal.addEventListener('click', () => {
                document.getElementById('report-modal').classList.add('hidden');
            });
        }

        const printReportBtn = document.getElementById('print-report-btn');
        if (printReportBtn) {
            printReportBtn.addEventListener('click', () => {
                window.print();
            });
        }

        const downloadReportBtn = document.getElementById('download-report-btn');
        if (downloadReportBtn) {
            downloadReportBtn.addEventListener('click', () => {
                this.downloadHTMLReport();
            });
        }
    }

    calculateTotalQuestions() {
        this.totalQuestions = this.quizData.quiz_rounds.reduce((total, round) => {
            return total + round.questions.length;
        }, 0);
        console.log('Total questions calculated:', this.totalQuestions);
    }

    showScreen(screenId) {
        console.log('Attempting to show screen:', screenId);
        
        // Hide all screens immediately
        const allScreens = document.querySelectorAll('.screen');
        console.log('Found screens:', allScreens.length);
        
        allScreens.forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        console.log('Target screen found:', !!targetScreen);
        
        if (targetScreen) {
            targetScreen.classList.add('active');
            console.log('Screen shown successfully:', screenId);
        } else {
            console.error('Screen not found:', screenId);
        }
    }

    updateProgress() {
        const progressPercent = (this.answeredQuestions / this.totalQuestions) * 100;
        const progressFill = document.getElementById('progress-fill');
        
        if (progressFill) {
            progressFill.style.width = progressPercent + '%';
        }
        
        const currentRoundData = this.quizData.quiz_rounds[this.currentRound];
        const progressText = document.getElementById('progress-text');
        if (progressText) {
            progressText.textContent = 
                `${currentRoundData.title} - Question ${this.currentQuestion + 1} of ${currentRoundData.questions.length}`;
        }
    }

    updateScore(points) {
        this.score += points;
        const scoreElement = document.getElementById('score-value');
        
        if (scoreElement) {
            scoreElement.classList.add('pulse');
            scoreElement.textContent = this.score;
            
            setTimeout(() => {
                scoreElement.classList.remove('pulse');
            }, 600);
        }
    }

    startQuiz() {
        console.log('Starting enhanced quiz...');
        this.startTime = new Date();
        
        // Force screen change
        this.showScreen('quiz-screen');
        
        // Load first question with delay to ensure screen transition
        setTimeout(() => {
            this.loadQuestion();
        }, 300);
    }

    loadQuestion() {
        console.log(`Loading question: Round ${this.currentRound + 1}, Question ${this.currentQuestion + 1}`);
        
        const currentRoundData = this.quizData.quiz_rounds[this.currentRound];
        const question = currentRoundData.questions[this.currentQuestion];
        
        this.questionAnswered = false;
        this.questionStartTime = new Date();
        
        // Update round indicator
        const roundIndicator = document.getElementById('round-indicator');
        if (roundIndicator) {
            roundIndicator.textContent = currentRoundData.title;
        }
        
        // Update question text
        const questionText = document.getElementById('question-text');
        if (questionText) {
            questionText.textContent = question.question;
        }
        
        // Load options
        const optionsContainer = document.getElementById('options-container');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionButton = document.createElement('button');
                optionButton.className = 'option';
                optionButton.textContent = option;
                optionButton.addEventListener('click', () => {
                    if (!this.questionAnswered) {
                        this.selectAnswer(index, optionButton);
                    }
                });
                optionsContainer.appendChild(optionButton);
            });
        }

        this.updateProgress();
        this.startTimer();
        
        const feedback = document.getElementById('question-feedback');
        if (feedback) {
            feedback.classList.add('hidden');
        }
    }

    startTimer() {
        this.timeLeft = 30;
        const timerValue = document.getElementById('timer-value');
        const timerCircle = document.getElementById('timer-circle');
        
        if (timerValue) {
            timerValue.textContent = this.timeLeft;
        }
        
        if (timerCircle) {
            timerCircle.style.animation = 'none';
            timerCircle.offsetHeight;
            timerCircle.style.animation = 'timerSpin 30s linear forwards';
        }
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            if (timerValue) {
                timerValue.textContent = this.timeLeft;
            }
            
            if (this.timeLeft <= 0 && !this.questionAnswered) {
                this.timeUp();
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        const timerCircle = document.getElementById('timer-circle');
        if (timerCircle) {
            timerCircle.style.animation = 'none';
        }
    }

    timeUp() {
        if (this.questionAnswered) return;
        console.log('Time up!');
        this.stopTimer();
        this.selectAnswer(-1, null);
    }

    selectAnswer(selectedIndex, selectedButton) {
        if (this.questionAnswered) return;
        
        console.log('Answer selected:', selectedIndex);
        this.questionAnswered = true;
        this.stopTimer();
        
        const currentRoundData = this.quizData.quiz_rounds[this.currentRound];
        const question = currentRoundData.questions[this.currentQuestion];
        const correctIndex = question.correct;
        const isCorrect = selectedIndex === correctIndex;
        const timeSpent = new Date() - this.questionStartTime;
        const wasTimedOut = selectedIndex === -1;
        
        // Record detailed question result
        const questionResult = {
            round: this.currentRound,
            roundTitle: currentRoundData.title,
            questionIndex: this.currentQuestion,
            question: question.question,
            selectedAnswer: wasTimedOut ? null : question.options[selectedIndex],
            correctAnswer: question.options[correctIndex],
            selectedIndex: selectedIndex,
            correctIndex: correctIndex,
            isCorrect: isCorrect,
            difficulty: question.difficulty,
            points: isCorrect ? question.points : 0,
            timeSpent: timeSpent,
            wasTimedOut: wasTimedOut,
            explanation: question.explanation
        };
        
        this.questionResults.push(questionResult);
        this.questionTimes.push(timeSpent);
        
        // Update difficulty stats
        this.difficultyStats[question.difficulty].total++;
        if (isCorrect) {
            this.difficultyStats[question.difficulty].correct++;
        }
        
        // Disable all options
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.style.pointerEvents = 'none';
        });
        
        // Show correct/incorrect styling
        options.forEach((option, index) => {
            if (index === correctIndex) {
                option.classList.add('correct');
            } else if (index === selectedIndex && selectedIndex !== correctIndex) {
                option.classList.add('incorrect');
            }
        });
        
        // Update stats
        this.answeredQuestions++;
        if (isCorrect) {
            this.correctAnswers++;
            this.updateScore(question.points);
        }
        
        // Show feedback
        setTimeout(() => {
            this.showFeedback(isCorrect, question, wasTimedOut);
        }, 1000);
    }

    showFeedback(isCorrect, question, timeUp = false) {
        const feedback = document.getElementById('question-feedback');
        const icon = document.getElementById('feedback-icon');
        const text = document.getElementById('feedback-text');
        const explanation = document.getElementById('feedback-explanation');
        const funFact = document.getElementById('fun-fact');
        
        if (!feedback) return;
        
        feedback.classList.remove('hidden', 'feedback-correct', 'feedback-incorrect');
        
        if (timeUp) {
            if (icon) icon.textContent = '⏰';
            if (text) text.textContent = 'Time\'s Up!';
            feedback.classList.add('feedback-incorrect');
        } else if (isCorrect) {
            if (icon) icon.textContent = '🎉';
            if (text) text.textContent = 'Excellent! That\'s correct!';
            feedback.classList.add('feedback-correct');
        } else {
            if (icon) icon.textContent = '💡';
            if (text) text.textContent = 'Not quite right, but great effort!';
            feedback.classList.add('feedback-incorrect');
        }
        
        if (explanation) {
            explanation.textContent = question.explanation;
        }
        
        if (funFact && question.fun_fact && isCorrect) {
            funFact.textContent = '💡 ' + question.fun_fact;
            funFact.style.display = 'block';
        } else if (funFact) {
            funFact.style.display = 'none';
        }
    }

    nextQuestion() {
        const currentRoundData = this.quizData.quiz_rounds[this.currentRound];
        
        if (this.currentQuestion < currentRoundData.questions.length - 1) {
            this.currentQuestion++;
            this.loadQuestion();
        } else if (this.currentRound < this.quizData.quiz_rounds.length - 1) {
            // Record round score
            const roundScore = this.questionResults
                .filter(result => result.round === this.currentRound)
                .reduce((total, result) => total + result.points, 0);
            this.roundScores.push(roundScore);
            
            this.showFactScreen();
        } else {
            // Record final round score
            const finalRoundScore = this.questionResults
                .filter(result => result.round === this.currentRound)
                .reduce((total, result) => total + result.points, 0);
            this.roundScores.push(finalRoundScore);
            
            this.showResults();
        }
    }

    showFactScreen() {
        const factData = this.quizData.did_you_know_facts[this.currentRound];
        
        const factIcon = document.getElementById('fact-icon');
        const factText = document.getElementById('fact-text');
        
        if (factIcon) factIcon.textContent = factData.icon;
        if (factText) factText.textContent = factData.fact;
        
        this.showScreen('fact-screen');
    }

    nextRound() {
        this.currentRound++;
        this.currentQuestion = 0;
        this.showScreen('quiz-screen');
        
        setTimeout(() => {
            this.loadQuestion();
        }, 200);
    }

    showResults() {
        this.endTime = new Date();
        const totalTime = this.endTime - this.startTime;
        const percentage = Math.round((this.score / this.totalMaxScore) * 100);
        
        // Save session result
        const sessionResult = {
            sessionId: this.sessionId,
            attempt: this.currentAttempt,
            score: this.score,
            maxScore: this.totalMaxScore,
            percentage: percentage,
            correctAnswers: this.correctAnswers,
            totalQuestions: this.totalQuestions,
            totalTime: totalTime,
            averageTimePerQuestion: totalTime / this.totalQuestions,
            difficultyStats: { ...this.difficultyStats },
            roundScores: [...this.roundScores],
            questionResults: [...this.questionResults],
            completedAt: new Date().toISOString(),
            badge: this.getBadge(percentage)
        };
        
        this.saveSessionResult(sessionResult);
        
        // Update final score display
        const finalScore = document.getElementById('final-score');
        if (finalScore) {
            finalScore.textContent = this.score;
        }
        
        // Show achievement badge
        const badge = this.getBadge(percentage);
        const badgeTitle = document.getElementById('badge-title');
        const badgeMessage = document.getElementById('badge-message');
        
        if (badgeTitle) badgeTitle.textContent = badge.title;
        if (badgeMessage) badgeMessage.textContent = badge.message;
        
        // Show comprehensive analytics
        this.showComprehensiveAnalytics();
        this.showRecommendations();
        
        this.showScreen('results-screen');
        
        // Create charts after screen is shown
        setTimeout(() => {
            this.createPerformanceCharts();
        }, 500);
    }

    getBadge(percentage) {
        for (const badge of this.quizData.achievement_badges) {
            if (percentage >= badge.min_score && percentage <= badge.max_score) {
                return badge;
            }
        }
        return this.quizData.achievement_badges[0];
    }

    showComprehensiveAnalytics() {
        this.showPerformanceStats();
        this.showDetailedQuestionAnalysis();
        this.showTimeAnalysis();
        this.showSessionComparison();
    }

    showPerformanceStats() {
        const performanceGrid = document.getElementById('performance-grid');
        if (!performanceGrid) return;
        
        const accuracy = Math.round((this.correctAnswers / this.totalQuestions) * 100);
        const percentage = Math.round((this.score / this.totalMaxScore) * 100);
        const totalTime = this.endTime - this.startTime;
        const avgTimePerQuestion = Math.round((totalTime / this.totalQuestions) / 1000);
        
        performanceGrid.innerHTML = `
            <div class="stat-card">
                <div class="stat-label">Final Score</div>
                <div class="stat-value">${this.score}/${this.totalMaxScore}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Percentage</div>
                <div class="stat-value">${percentage}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Accuracy Rate</div>
                <div class="stat-value">${accuracy}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Questions Correct</div>
                <div class="stat-value">${this.correctAnswers}/${this.totalQuestions}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Total Time</div>
                <div class="stat-value">${Math.round(totalTime / 60000)}m ${Math.round((totalTime % 60000) / 1000)}s</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Avg Time/Question</div>
                <div class="stat-value">${avgTimePerQuestion}s</div>
            </div>
        `;
    }

    showDetailedQuestionAnalysis() {
        const detailedAnalysis = document.getElementById('detailed-analysis');
        if (!detailedAnalysis) return;
        
        detailedAnalysis.innerHTML = '';
        
        this.questionResults.forEach((result, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = `question-result ${result.isCorrect ? 'correct' : 'incorrect'}`;
            
            const timeSpentSeconds = Math.round(result.timeSpent / 1000);
            
            questionDiv.innerHTML = `
                <div class="question-info">
                    <div class="question-title">${result.roundTitle} - Q${result.questionIndex + 1}</div>
                    <div class="question-preview">${result.question.substring(0, 60)}${result.question.length > 60 ? '...' : ''}</div>
                </div>
                <div class="question-stats">
                    <span class="difficulty-badge difficulty-${result.difficulty}">${result.difficulty}</span>
                    <span>${timeSpentSeconds}s</span>
                    <span>${result.points} pts</span>
                    <span class="result-icon">${result.isCorrect ? '✅' : result.wasTimedOut ? '⏰' : '❌'}</span>
                </div>
            `;
            
            detailedAnalysis.appendChild(questionDiv);
        });
    }

    showTimeAnalysis() {
        const timeStats = document.getElementById('time-stats');
        if (!timeStats) return;
        
        const totalTime = this.endTime - this.startTime;
        const avgTime = totalTime / this.totalQuestions;
        const fastestTime = Math.min(...this.questionTimes);
        const slowestTime = Math.max(...this.questionTimes);
        
        timeStats.innerHTML = `
            <div class="time-stat">
                <div class="time-stat-label">Total Time</div>
                <div class="time-stat-value">${Math.round(totalTime / 60000)}m ${Math.round((totalTime % 60000) / 1000)}s</div>
            </div>
            <div class="time-stat">
                <div class="time-stat-label">Average per Question</div>
                <div class="time-stat-value">${Math.round(avgTime / 1000)}s</div>
            </div>
            <div class="time-stat">
                <div class="time-stat-label">Fastest Answer</div>
                <div class="time-stat-value">${Math.round(fastestTime / 1000)}s</div>
            </div>
            <div class="time-stat">
                <div class="time-stat-label">Slowest Answer</div>
                <div class="time-stat-value">${Math.round(slowestTime / 1000)}s</div>
            </div>
        `;
    }

    showSessionComparison() {
        if (this.sessionHistory.length <= 1) return;
        
        const sessionComparison = document.getElementById('session-comparison');
        if (sessionComparison) {
            sessionComparison.classList.remove('hidden');
        }
    }

    createPerformanceCharts() {
        this.createRoundBreakdownChart();
        this.createPerformanceOverviewChart();
        if (this.sessionHistory.length > 1) {
            this.createSessionComparisonChart();
        }
    }

    createRoundBreakdownChart() {
        const ctx = document.getElementById('round-breakdown-chart');
        if (!ctx) return;
        
        if (this.roundBreakdownChart) {
            this.roundBreakdownChart.destroy();
        }
        
        const roundLabels = this.quizData.quiz_rounds.map(round => round.title.split(' ')[0] + ' ' + round.title.split(' ')[1]);
        
        this.roundBreakdownChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: roundLabels,
                datasets: [{
                    data: this.roundScores,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderWidth: 2,
                    borderColor: '#1a1a1a'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Score by Round',
                        color: '#32a0a5'
                    },
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#e5e5e5',
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }

    createPerformanceOverviewChart() {
        const ctx = document.getElementById('performance-chart');
        if (!ctx) return;
        
        if (this.performanceChart) {
            this.performanceChart.destroy();
        }
        
        const difficultyData = {
            labels: ['Easy', 'Medium', 'Hard'],
            correct: [
                this.difficultyStats.easy.correct,
                this.difficultyStats.medium.correct,
                this.difficultyStats.hard.correct
            ],
            total: [
                this.difficultyStats.easy.total,
                this.difficultyStats.medium.total,
                this.difficultyStats.hard.total
            ]
        };
        
        this.performanceChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: difficultyData.labels,
                datasets: [
                    {
                        label: 'Correct',
                        data: difficultyData.correct,
                        backgroundColor: '#1FB8CD',
                        borderRadius: 4
                    },
                    {
                        label: 'Incorrect',
                        data: difficultyData.total.map((total, i) => total - difficultyData.correct[i]),
                        backgroundColor: '#B4413C',
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Performance by Difficulty',
                        color: '#32a0a5'
                    },
                    legend: {
                        labels: {
                            color: '#e5e5e5'
                        }
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        ticks: {
                            color: '#e5e5e5'
                        },
                        grid: {
                            color: '#333'
                        }
                    },
                    y: {
                        stacked: true,
                        ticks: {
                            color: '#e5e5e5'
                        },
                        grid: {
                            color: '#333'
                        }
                    }
                }
            }
        });
    }

    createSessionComparisonChart() {
        const ctx = document.getElementById('session-comparison-chart');
        if (!ctx) return;
        
        if (this.sessionComparisonChart) {
            this.sessionComparisonChart.destroy();
        }
        
        const labels = this.sessionHistory.map((_, index) => `Attempt ${index + 1}`);
        const scores = this.sessionHistory.map(session => session.score);
        const percentages = this.sessionHistory.map(session => session.percentage);
        
        this.sessionComparisonChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Score',
                        data: scores,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        yAxisID: 'y'
                    },
                    {
                        label: 'Percentage',
                        data: percentages,
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.1)',
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Progress Over Multiple Attempts',
                        color: '#32a0a5'
                    },
                    legend: {
                        labels: {
                            color: '#e5e5e5'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#e5e5e5'
                        },
                        grid: {
                            color: '#333'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        ticks: {
                            color: '#e5e5e5'
                        },
                        grid: {
                            color: '#333'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        ticks: {
                            color: '#e5e5e5'
                        },
                        grid: {
                            drawOnChartArea: false,
                            color: '#333'
                        }
                    }
                }
            }
        });
    }

    showRecommendations() {
        const recommendationsGrid = document.getElementById('recommendations-grid');
        if (!recommendationsGrid) return;
        
        recommendationsGrid.innerHTML = '';
        
        const badge = this.getBadge(Math.round((this.score / this.totalMaxScore) * 100));
        const recommendations = badge.recommendations || [
            'Continue learning about AI and its applications',
            'Practice with AI tools in your daily work',
            'Stay updated with the latest AI developments'
        ];
        
        recommendations.forEach(recommendation => {
            const item = document.createElement('div');
            item.className = 'recommendation-item';
            item.textContent = recommendation;
            recommendationsGrid.appendChild(item);
        });
    }

    // Enhanced Export Functions
    generatePDFReport() {
        this.generatePrintableReport();
        const modal = document.getElementById('report-modal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    generatePrintableReport() {
        const reportContainer = document.getElementById('printable-report');
        if (!reportContainer) return;
        
        const currentSession = this.sessionHistory[this.sessionHistory.length - 1];
        const badge = this.getBadge(currentSession.percentage);
        const totalTime = new Date(currentSession.completedAt) - new Date(this.startTime);
        
        reportContainer.innerHTML = `
            <div class="report-header">
                <h1>🧠 AI Quiz Challenge - Professional Assessment Report</h1>
                <p><strong>Assessment Date:</strong> ${new Date().toLocaleDateString()}</p>
                <p><strong>Session ID:</strong> ${this.sessionId}</p>
            </div>
            
            <div class="report-section">
                <h2>📊 Executive Summary</h2>
                <div class="report-grid">
                    <div class="report-item">
                        <div class="report-label">Final Score</div>
                        <div class="report-value">${currentSession.score}/${currentSession.maxScore}</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Performance Level</div>
                        <div class="report-value">${currentSession.percentage}%</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Achievement Badge</div>
                        <div class="report-value">${badge.title}</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Accuracy Rate</div>
                        <div class="report-value">${Math.round((currentSession.correctAnswers / currentSession.totalQuestions) * 100)}%</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Total Time</div>
                        <div class="report-value">${Math.round(totalTime / 60000)}m ${Math.round((totalTime % 60000) / 1000)}s</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Questions Correct</div>
                        <div class="report-value">${currentSession.correctAnswers}/${currentSession.totalQuestions}</div>
                    </div>
                </div>
            </div>
            
            <div class="report-section">
                <h2>🎯 Performance by Category</h2>
                <div class="report-grid">
                    ${this.quizData.quiz_rounds.map((round, index) => `
                        <div class="report-item">
                            <div class="report-label">${round.title}</div>
                            <div class="report-value">${currentSession.roundScores[index] || 0} points</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="report-section">
                <h2>📈 Difficulty Analysis</h2>
                <div class="report-grid">
                    <div class="report-item">
                        <div class="report-label">Easy Questions</div>
                        <div class="report-value">${currentSession.difficultyStats.easy.correct}/${currentSession.difficultyStats.easy.total}</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Medium Questions</div>
                        <div class="report-value">${currentSession.difficultyStats.medium.correct}/${currentSession.difficultyStats.medium.total}</div>
                    </div>
                    <div class="report-item">
                        <div class="report-label">Hard Questions</div>
                        <div class="report-value">${currentSession.difficultyStats.hard.correct}/${currentSession.difficultyStats.hard.total}</div>
                    </div>
                </div>
            </div>
            
            <div class="report-section">
                <h2>💡 Recommendations for Continued Learning</h2>
                <ul>
                    ${badge.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                </ul>
            </div>
            
            <div class="report-section">
                <h2>🔍 Detailed Question Analysis</h2>
                ${this.questionResults.map((result, index) => `
                    <div style="margin-bottom: 16px; padding: 12px; background: #f5f5f5; border-radius: 8px;">
                        <strong>Q${index + 1}: ${result.roundTitle}</strong><br>
                        ${result.question}<br>
                        <em>Your Answer:</em> ${result.selectedAnswer || 'No answer (timed out)'}<br>
                        <em>Correct Answer:</em> ${result.correctAnswer}<br>
                        <em>Result:</em> ${result.isCorrect ? '✅ Correct' : '❌ Incorrect'} (${result.points} points)<br>
                        <em>Time:</em> ${Math.round(result.timeSpent / 1000)}s | <em>Difficulty:</em> ${result.difficulty}
                    </div>
                `).join('')}
            </div>
        `;
    }

    downloadHTMLReport() {
        const reportHTML = document.getElementById('printable-report').outerHTML;
        const fullHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>AI Quiz Challenge Report</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .report-header { text-align: center; margin-bottom: 30px; }
                    .report-section { margin-bottom: 30px; }
                    .report-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
                    .report-item { padding: 10px; background: #f0f0f0; border-radius: 5px; }
                    .report-label { font-size: 12px; color: #666; margin-bottom: 5px; }
                    .report-value { font-size: 16px; font-weight: bold; }
                </style>
            </head>
            <body>
                ${reportHTML}
            </body>
            </html>
        `;
        
        this.downloadFile(fullHTML, 'ai-quiz-report.html', 'text/html');
    }

    copyResultsToClipboard() {
        const currentSession = this.sessionHistory[this.sessionHistory.length - 1];
        const badge = this.getBadge(currentSession.percentage);
        
        const resultsText = `🧠 AI Quiz Challenge Results
        
📊 Performance Summary:
• Final Score: ${currentSession.score}/${currentSession.maxScore} (${currentSession.percentage}%)
• Achievement: ${badge.title}
• Accuracy: ${Math.round((currentSession.correctAnswers / currentSession.totalQuestions) * 100)}%
• Questions Correct: ${currentSession.correctAnswers}/${currentSession.totalQuestions}
• Total Time: ${Math.round((this.endTime - this.startTime) / 60000)}m ${Math.round(((this.endTime - this.startTime) % 60000) / 1000)}s

🎯 Round Breakdown:
${this.quizData.quiz_rounds.map((round, index) => 
    `• ${round.title}: ${currentSession.roundScores[index] || 0} points`
).join('\n')}

📈 Difficulty Performance:
• Easy: ${currentSession.difficultyStats.easy.correct}/${currentSession.difficultyStats.easy.total}
• Medium: ${currentSession.difficultyStats.medium.correct}/${currentSession.difficultyStats.medium.total}
• Hard: ${currentSession.difficultyStats.hard.correct}/${currentSession.difficultyStats.hard.total}

Completed on ${new Date().toLocaleDateString()} | Session: ${this.sessionId}`;

        if (navigator.clipboard) {
            navigator.clipboard.writeText(resultsText).then(() => {
                this.showNotification('Results copied to clipboard!', 'success');
            }).catch(() => {
                this.showFallbackCopy(resultsText);
            });
        } else {
            this.showFallbackCopy(resultsText);
        }
    }

    downloadJSONData() {
        const currentSession = this.sessionHistory[this.sessionHistory.length - 1];
        const exportData = {
            sessionInfo: {
                sessionId: this.sessionId,
                completedAt: new Date().toISOString(),
                version: '2.0'
            },
            results: currentSession,
            detailedResults: {
                questionResults: this.questionResults,
                questionTimes: this.questionTimes,
                roundScores: this.roundScores,
                difficultyStats: this.difficultyStats
            },
            sessionHistory: this.sessionHistory
        };
        
        this.downloadFile(JSON.stringify(exportData, null, 2), 'ai-quiz-results.json', 'application/json');
    }

    downloadCSVData() {
        const headers = [
            'Question Number', 'Round', 'Question', 'Selected Answer', 'Correct Answer', 
            'Is Correct', 'Difficulty', 'Points Earned', 'Time Spent (seconds)', 'Was Timed Out'
        ];
        
        const csvData = [
            headers.join(','),
            ...this.questionResults.map((result, index) => [
                index + 1,
                result.roundTitle,
                `"${result.question.replace(/"/g, '""')}"`,
                `"${result.selectedAnswer || 'No answer'}"`,
                `"${result.correctAnswer}"`,
                result.isCorrect,
                result.difficulty,
                result.points,
                Math.round(result.timeSpent / 1000),
                result.wasTimedOut
            ].join(','))
        ].join('\n');
        
        this.downloadFile(csvData, 'ai-quiz-results.csv', 'text/csv');
    }

    emailResults() {
        const currentSession = this.sessionHistory[this.sessionHistory.length - 1];
        const badge = this.getBadge(currentSession.percentage);
        
        const subject = `AI Quiz Challenge Results - ${badge.title}`;
        const body = `I just completed the AI Quiz Challenge!

My Results:
• Score: ${currentSession.score}/${currentSession.maxScore} (${currentSession.percentage}%)
• Achievement: ${badge.title}
• Accuracy: ${Math.round((currentSession.correctAnswers / currentSession.totalQuestions) * 100)}%
• Total Time: ${Math.round((this.endTime - this.startTime) / 60000)} minutes

Round Performance:
${this.quizData.quiz_rounds.map((round, index) => 
    `• ${round.title}: ${currentSession.roundScores[index] || 0} points`
).join('\n')}

Ready to test your AI knowledge too?`;

        const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoLink, '_blank');
    }

    shareOnSocial() {
        const currentSession = this.sessionHistory[this.sessionHistory.length - 1];
        const badge = this.getBadge(currentSession.percentage);
        
        const shareText = `🧠 Just completed the AI Quiz Challenge and earned "${badge.title}"!

📊 My Results:
• Score: ${currentSession.score}/${currentSession.maxScore} (${currentSession.percentage}%)
• Accuracy: ${Math.round((currentSession.correctAnswers / currentSession.totalQuestions) * 100)}%

Ready to test your AI knowledge? 🚀

#AIQuiz #LLM #FutureOfWork #ArtificialIntelligence`;

        if (navigator.share) {
            navigator.share({
                title: 'AI Quiz Challenge Results',
                text: shareText,
                url: window.location.href
            }).catch(console.error);
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                this.showNotification('Results copied for sharing!', 'success');
            }).catch(() => {
                this.showFallbackCopy(shareText);
            });
        } else {
            this.showFallbackCopy(shareText);
        }
    }

    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        this.showNotification(`${filename} downloaded successfully!`, 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `success-notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    showFallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            this.showNotification('Results copied to clipboard!', 'success');
        } catch (err) {
            console.error('Copy failed:', err);
            this.showNotification('Unable to copy. Please select and copy manually.', 'error');
        } finally {
            document.body.removeChild(textarea);
        }
    }

    restartQuiz() {
        // Reset all game state
        this.currentRound = 0;
        this.currentQuestion = 0;
        this.score = 0;
        this.answeredQuestions = 0;
        this.correctAnswers = 0;
        this.questionAnswered = false;
        this.startTime = null;
        this.endTime = null;
        this.questionTimes = [];
        this.questionResults = [];
        this.roundScores = [];
        this.difficultyStats = { easy: { correct: 0, total: 0 }, medium: { correct: 0, total: 0 }, hard: { correct: 0, total: 0 } };
        this.sessionId = this.generateSessionId();
        this.currentAttempt = this.sessionHistory.length + 1;
        
        this.stopTimer();
        
        // Destroy existing charts
        if (this.performanceChart) {
            this.performanceChart.destroy();
            this.performanceChart = null;
        }
        if (this.roundBreakdownChart) {
            this.roundBreakdownChart.destroy();
            this.roundBreakdownChart = null;
        }
        if (this.sessionComparisonChart) {
            this.sessionComparisonChart.destroy();
            this.sessionComparisonChart = null;
        }
        
        // Reset UI elements
        const scoreValue = document.getElementById('score-value');
        const timerValue = document.getElementById('timer-value');
        
        if (scoreValue) scoreValue.textContent = '0';
        if (timerValue) timerValue.textContent = '30';
        
        // Close any open modals
        const modal = document.getElementById('report-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
        
        this.showScreen('welcome-screen');
    }
}

// Initialize the enhanced quiz game with analytics - FIXED VERSION
let enhancedGameWithAnalytics;

function initializeEnhancedGame() {
    console.log('Initializing enhanced game with analytics...');
    try {
        if (!enhancedGameWithAnalytics) {
            enhancedGameWithAnalytics = new EnhancedQuizGameWithAnalytics();
            console.log('Enhanced game initialized successfully');
        }
    } catch (error) {
        console.error('Error initializing game:', error);
        // Fallback - try again after a delay
        setTimeout(() => {
            if (!enhancedGameWithAnalytics) {
                enhancedGameWithAnalytics = new EnhancedQuizGameWithAnalytics();
            }
        }, 1000);
    }
}

// Multiple robust initialization methods
document.addEventListener('DOMContentLoaded', initializeEnhancedGame);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeEnhancedGame);
} else if (document.readyState === 'interactive' || document.readyState === 'complete') {
    initializeEnhancedGame();
}

// Additional fallback initializations
window.addEventListener('load', function() {
    if (!enhancedGameWithAnalytics) {
        initializeEnhancedGame();
    }
});

setTimeout(() => {
    if (!enhancedGameWithAnalytics) {
        initializeEnhancedGame();
    }
}, 500);

setTimeout(() => {
    if (!enhancedGameWithAnalytics) {
        initializeEnhancedGame();
    }
}, 1500);