let currentCategory = 0;
let currentQuestionIndex = 0;
let isFlipped = false;

const flashCard = document.getElementById('flash-card');
const questionTitle = document.getElementById('question-title');
const methodology = document.getElementById('methodology');
const timeComplexity = document.getElementById('time-complexity');
const spaceComplexity = document.getElementById('space-complexity');
const categoryName = document.getElementById('category-name');
const progress = document.getElementById('progress');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const flipBtn = document.getElementById('flip-btn');
const navigationDots = document.getElementById('navigation-dots');

function loadQuestion() {
    const category = questionsData[currentCategory];
    const question = category.questions[currentQuestionIndex];

    questionTitle.textContent = question.title;
    methodology.innerHTML = question.methodology;
    timeComplexity.textContent = `Time: ${question.timeComplexity}`;
    spaceComplexity.textContent = `Space: ${question.spaceComplexity}`;

    categoryName.textContent = category.name;
    progress.textContent = `${currentQuestionIndex + 1} / ${category.questions.length}`;

    updateNavigationButtons();
    updateNavigationDots();

    if (isFlipped) {
        flipCard();
    }
}

function flipCard() {
    isFlipped = !isFlipped;
    flashCard.classList.toggle('flipped');
}

function nextQuestion() {
    const category = questionsData[currentCategory];
    if (currentQuestionIndex < category.questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function updateNavigationButtons() {
    const category = questionsData[currentCategory];
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === category.questions.length - 1;
}

function updateNavigationDots() {
    const category = questionsData[currentCategory];
    navigationDots.innerHTML = '';

    for (let i = 0; i < category.questions.length; i++) {
        const dot = document.createElement('span');
        dot.className = 'dot';
        if (i === currentQuestionIndex) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            currentQuestionIndex = i;
            loadQuestion();
        });
        navigationDots.appendChild(dot);
    }
}

flashCard.addEventListener('click', flipCard);
flipBtn.addEventListener('click', flipCard);
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', prevQuestion);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && !nextBtn.disabled) {
        nextQuestion();
    } else if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
        prevQuestion();
    } else if (e.key === ' ') {
        e.preventDefault();
        flipCard();
    }
});

loadQuestion();