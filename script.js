// History images and data
const historyData = {
    ancient: {
        caption: "The Abacus - Ancient Mesopotamia (3000 BC)",
        image: "https://readdy.ai/api/search-image?query=ancient%20wooden%20abacus%20with%20colorful%20beads%20on%20dark%20background%20museum%20piece%20historical%20counting%20device%20close%20up%20dramatic%20lighting&width=400&height=300&seq=hist1&orientation=landscape"
    },
    analytical: {
        caption: "Analytical Engine - Charles Babbage (1822)",
        image: "https://readdy.ai/api/search-image?query=old%20mechanical%20analytical%20engine%20brass%20gears%20victorian%20steampunk%20computer%20antique%20machinery%20close%20up&width=400&height=300&seq=hist2&orientation=landscape"
    },
    eniac: {
        caption: "ENIAC - First Electronic Computer (1946)",
        image: "https://readdy.ai/api/search-image?query=ENIAC%20vintage%20computer%20electronic%20tubes%20massive%20room%20size%201940s%20historical%20computing%20machine&width=400&height=300&seq=hist3&orientation=landscape"
    },
    microprocessor: {
        caption: "Intel Microprocessor Revolution (1971)",
        image: "https://readdy.ai/api/search-image?query=intel%204004%20microprocessor%20chip%20vintage%201971%20semiconductor%20close%20up%20macro%20photography&width=400&height=300&seq=hist4&orientation=landscape"
    },
    pc: {
        caption: "Apple Macintosh - Personal Computer (1984)",
        image: "https://readdy.ai/api/search-image?query=Apple%20Macintosh%201984%20vintage%20computer%20beige%20retro%20classic%20original%20design&width=400&height=300&seq=hist5&orientation=landscape"
    },
    quantum: {
        caption: "Quantum Computing - Future Technology (2020s)",
        image: "https://readdy.ai/api/search-image?query=quantum%20computer%20quantum%20processor%20futuristic%20technology%20blue%20neon%20lights&width=400&height=300&seq=hist6&orientation=landscape"
    }
};

// Setup interactive history timeline
function setupHistoryInteractive() {
    const timelineItems = document.querySelectorAll('.timeline-item.interactive');
    const historyImg = document.getElementById('history-img');
    const historyCaption = document.getElementById('history-caption');

    // Set initial active item
    if (timelineItems.length > 0) {
        timelineItems[0].classList.add('active');
        const firstKey = timelineItems[0].getAttribute('data-history');
        if (historyData[firstKey]) {
            historyImg.src = historyData[firstKey].image;
            historyCaption.textContent = historyData[firstKey].caption;
        }
    }

    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active from all items
            timelineItems.forEach(i => i.classList.remove('active'));
            // Add active to clicked item
            this.classList.add('active');

            // Update image
            const dataHistory = this.getAttribute('data-history');
            if (historyData[dataHistory]) {
                historyImg.style.opacity = '0';
                setTimeout(() => {
                    historyImg.src = historyData[dataHistory].image;
                    historyCaption.textContent = historyData[dataHistory].caption;
                    historyImg.style.opacity = '1';
                }, 150);
            }
        });

        // Also support hover for desktop
        item.addEventListener('mouseenter', function() {
            const dataHistory = this.getAttribute('data-history');
            if (historyData[dataHistory]) {
                historyImg.style.opacity = '0.7';
                setTimeout(() => {
                    historyImg.src = historyData[dataHistory].image;
                    historyCaption.textContent = historyData[dataHistory].caption;
                    historyImg.style.opacity = '1';
                }, 150);
            }
        });
    });
}

const quizQuestions = [
    {
        id: 1,
        question: "What does CSS stand for in the context of Technical Vocational Education?",
        options: [
            { text: "Computer Software System", correct: false },
            { text: "Computer System Servicing", correct: true },
            { text: "Central System Support", correct: false },
            { text: "Computing Skill Standard", correct: false }
        ],
        explanation: "CSS stands for Computer System Servicing, which is a Technical and Vocational Education (TLE) course for Grade 9 students."
    },
    {
        id: 2,
        question: "Which component is responsible for processing data in a computer?",
        options: [
            { text: "RAM (Random Access Memory)", correct: false },
            { text: "Hard Drive (HDD)", correct: false },
            { text: "CPU (Central Processing Unit)", correct: true },
            { text: "Graphics Card (GPU)", correct: false }
        ],
        explanation: "The CPU (Central Processing Unit) is the main processor that performs all calculations and logical operations in a computer."
    },
    {
        id: 3,
        question: "What is the main function of a motherboard?",
        options: [
            { text: "To store data permanently", correct: false },
            { text: "To connect all computer components and allow them to communicate", correct: true },
            { text: "To provide power to the computer", correct: false },
            { text: "To display information on screen", correct: false }
        ],
        explanation: "The motherboard serves as the backbone of the system, connecting all components and enabling communication between them."
    },
    {
        id: 4,
        question: "Which of the following is NOT a classification of computers by size?",
        options: [
            { text: "Supercomputer", correct: false },
            { text: "Mainframe", correct: false },
            { text: "Smart Computer", correct: true },
            { text: "Microcomputer", correct: false }
        ],
        explanation: "'Smart Computer' is not a standard classification. Computers are classified by size as: Supercomputer, Mainframe, Minicomputer, and Microcomputer."
    },
    {
        id: 5,
        question: "What is the main purpose of the Power Supply Unit (PSU)?",
        options: [
            { text: "To cool the computer components", correct: false },
            { text: "To convert AC power to DC power for internal components", correct: true },
            { text: "To store backup power", correct: false },
            { text: "To manage data transfers", correct: false }
        ],
        explanation: "The PSU converts AC power from the wall outlet into the regulated DC power needed by computer components."
    },
    {
        id: 6,
        question: "Which port is used for high-speed data transfer with modern devices?",
        options: [
            { text: "VGA Port", correct: false },
            { text: "USB-C / Thunderbolt", correct: true },
            { text: "Audio Jack", correct: false },
            { text: "PS/2 Port", correct: false }
        ],
        explanation: "USB-C and Thunderbolt are modern high-speed connectors used for data transfer, video output, and power delivery."
    },
    {
        id: 7,
        question: "What does the term '80 Plus Platinum' refer to?",
        options: [
            { text: "A CPU brand", correct: false },
            { text: "A power supply efficiency rating of 90-92%", correct: true },
            { text: "A type of RAM", correct: false },
            { text: "A storage device brand", correct: false }
        ],
        explanation: "'80 Plus Platinum' is an energy efficiency certification for power supplies, indicating 90-92% efficiency in converting AC to DC power."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// Initialize quiz
document.addEventListener('DOMContentLoaded', function() {
    loadQuestion();
    setupTabFunctionality();
    setupSmoothScroll();
    setupScrollAnimations();
    setupHistoryInteractive();
});

function loadQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const quizContent = document.getElementById('quizContent');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    answered = false;

    let optionsHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const optionLetter = String.fromCharCode(65 + index);
        optionsHTML += `
            <label class="quiz-option">
                <input type="radio" name="quiz-answer" value="${index}" class="quiz-radio">
                <span class="option-text">${optionLetter}) ${option.text}</span>
            </label>
        `;
    });

    quizContent.innerHTML = `
        <div class="quiz-question">
            <h3>${currentQuestion.question}</h3>
            <div class="quiz-options">
                ${optionsHTML}
            </div>
            <button class="btn btn-primary" onclick="submitAnswer()">Confirm Answer</button>
            <div class="quiz-feedback" id="feedback"></div>
        </div>
    `;

    // Add event listeners to options for visual feedback
    document.querySelectorAll('.quiz-radio').forEach(radio => {
        radio.addEventListener('change', function() {
            document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
            this.parentElement.classList.add('selected');
        });
    });
}

function submitAnswer() {
    if (answered) {
        nextQuestion();
        return;
    }

    const selectedOption = document.querySelector('input[name="quiz-answer"]:checked');
    if (!selectedOption) {
        alert('Please select an answer!');
        return;
    }

    const selectedIndex = parseInt(selectedOption.value);
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isCorrect = currentQuestion.options[selectedIndex].correct;
    const feedbackEl = document.getElementById('feedback');
    const btn = document.querySelector('.btn-primary');

    answered = true;

    if (isCorrect) {
        score++;
        document.getElementById('score').textContent = score;
        feedbackEl.innerHTML = `
            <div class="feedback correct">
                <strong>✓ Correct!</strong>
                <p>${currentQuestion.explanation}</p>
                <button class="btn btn-primary" onclick="nextQuestion()">Next Question</button>
            </div>
        `;
        document.querySelector('.quiz-option.selected').classList.add('correct-answer');
    } else {
        feedbackEl.innerHTML = `
            <div class="feedback incorrect">
                <strong>✗ Incorrect!</strong>
                <p>${currentQuestion.explanation}</p>
                <button class="btn btn-primary" onclick="nextQuestion()">Next Question</button>
            </div>
        `;
        document.querySelector('.quiz-option.selected').classList.add('incorrect-answer');
    }

    document.querySelectorAll('.quiz-radio').forEach(r => r.disabled = true);
    btn.style.display = 'none';
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    const quizContent = document.getElementById('quizContent');
    const percentScore = Math.round((score / quizQuestions.length) * 100);

    let resultMessage = '';
    if (percentScore === 100) {
        resultMessage = 'Perfect Score! You are a CSS expert! 🎉';
    } else if (percentScore >= 80) {
        resultMessage = 'Great job! You have excellent knowledge of Computer System Servicing! 🌟';
    } else if (percentScore >= 60) {
        resultMessage = 'Good effort! You know the basics of CSS well. 👍';
    } else {
        resultMessage = 'Keep learning! Review the material and try again. 📚';
    }

    quizContent.innerHTML = `
        <div class="quiz-results">
            <h3>Quiz Complete!</h3>
            <div class="results-score">
                <span class="score-circle">${score}/${quizQuestions.length}</span>
                <p class="score-percentage">${percentScore}%</p>
            </div>
            <p class="results-message">${resultMessage}</p>
            <button class="btn btn-primary" onclick="restartQuiz()">Retake Quiz</button>
        </div>
    `;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('score').textContent = '0';
    loadQuestion();
}

// Tab functionality for peripherals section
function setupTabFunctionality() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });

    // Set first tab as active by default
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
    }
    if (tabContents.length > 0) {
        tabContents[0].classList.add('active');
    }
}

// Smooth scrolling for navigation links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll animation to elements
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe service cards and component items
    document.querySelectorAll('.service-card, .component, .classification-card, .port-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}
