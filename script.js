const questionPool = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        correct: 1
    },
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hypertext Markdown Language", "Hyperloop Machine Language", "Helicopters Terminals Motorboats Lamborginis"],
        correct: 0
    },
    {
        question: "Which year was JavaScript launched?",
        options: ["1996", "1995", "1994", "None of the above"],
        correct: 1
    },
    {
        question: "Which tool is used to ensure code quality in JavaScript?",
        options: ["JSLint", "TypeScript", "ESLint", "jQuery"],
        correct: 2
    },
    {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"],
        correct: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: ["msg('Hello World');", "alertBox('Hello World');", "msgBox('Hello World');", "alert('Hello World');"],
        correct: 3
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<style>", "<script>", "<css>", "<link>"],
        correct: 0
    },
    {
        question: "Which property is used to change the background color?",
        options: ["color", "bgcolor", "background-color", "background"],
        correct: 2
    },
    {
        question: "How do you add a comment in a CSS file?",
        options: ["// this is a comment", "/* this is a comment */", "' this is a comment", "<!-- this is a comment -->"],
        correct: 1
    },
    {
        question: "Which event occurs when the user clicks on an HTML element?",
        options: ["onchange", "onmouseclick", "onmouseover", "onclick"],
        correct: 3
    },
    {
        question: "How do you declare a JavaScript variable?",
        options: ["variable carName;", "v carName;", "var carName;", "val carName;"],
        correct: 2
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        options: ["*", "-", "=", "x"],
        correct: 2
    },
    {
        question: "What is the correct HTML element for inserting a line break?",
        options: ["<lb>", "<br>", "<break>", "<newline>"],
        correct: 1
    },
    {
        question: "Choose the correct HTML element to define important text",
        options: ["<important>", "<b>", "<strong>", "<i>"],
        correct: 2
    },
    {
        question: "Which character is used to indicate an end tag?",
        options: ["/", "*", "^", "<"],
        correct: 0
    },
    {
        question: "How can you make a numbered list?",
        options: ["<ol>", "<ul>", "<dl>", "<list>"],
        correct: 0
    },
    {
        question: "What is the correct CSS syntax?",
        options: ["body {color: black;}", "{body;color:black;}", "body:color=black;", "{body:color=black;}"],
        correct: 0
    },
    {
        question: "Which property is used to change the text color of an element?",
        options: ["text-color", "fgcolor", "color", "font-color"],
        correct: 2
    },
    {
        question: "Which SQL statement is used to extract data from a database?",
        options: ["OPEN", "EXTRACT", "GET", "SELECT"],
        correct: 3
    }
];

let questions = [];
let userAnswers = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
const QUESTIONS_PER_QUIZ = 5;

const questionElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionCountElement = document.getElementById('question-count');
const progressFill = document.getElementById('progress-fill');
const quizContent = document.getElementById('quiz-content');
const resultScreen = document.getElementById('result-screen');
const finalScoreElement = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');


function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initQuiz() {

    const shuffledPool = shuffleArray([...questionPool]);
    questions = shuffledPool.slice(0, QUESTIONS_PER_QUIZ);

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    selectedOptionIndex = null;
    resultScreen.classList.add('hidden');
    quizContent.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
    restartBtn.classList.add('hidden');
    nextBtn.innerText = "Next Question";

    loadQuestion();
}

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    selectedOptionIndex = null;


    questionElement.innerText = currentQuestion.question;
    questionCountElement.innerText = `Question ${currentQuestionIndex + 1}/${questions.length}`;


    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressFill.style.width = `${progressPercent}%`;


    optionsContainer.innerHTML = '';
    nextBtn.disabled = true;


    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('div');
        button.innerText = option;
        button.classList.add('option-item');
        button.addEventListener('click', (e) => selectOption(index, e));
        optionsContainer.appendChild(button);
    });


    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerText = "Submit Quiz";
    } else {
        nextBtn.innerText = "Next Question";
    }
}

function selectOption(index, event) {
    selectedOptionIndex = index;


    const options = optionsContainer.children;
    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove('selected');
    }


    options[index].classList.add('selected');


    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    event.currentTarget.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);

    nextBtn.disabled = false;
}

function handleNext() {

    userAnswers.push(selectedOptionIndex);

    if (selectedOptionIndex === questions[currentQuestionIndex].correct) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        quizContent.style.opacity = '0';
        setTimeout(() => {
            loadQuestion();
            quizContent.style.opacity = '1';
        }, 300);
    } else {
        showResults();
    }
}

function showResults() {
    quizContent.classList.add('hidden');
    nextBtn.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    restartBtn.classList.remove('hidden');


    progressFill.style.width = '100%';


    finalScoreElement.innerText = score;
    const totalScoreElement = document.querySelector('.total-score');
    totalScoreElement.innerText = `/ ${questions.length}`;

    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = '';

    questions.forEach((q, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');

        const questionTitle = document.createElement('div');
        questionTitle.classList.add('review-question');
        questionTitle.innerText = `${index + 1}. ${q.question}`;
        reviewItem.appendChild(questionTitle);

        q.options.forEach((opt, optIndex) => {
            const optionDiv = document.createElement('div');
            optionDiv.classList.add('review-option');

            const optionText = document.createElement('span');
            optionText.innerText = opt;
            optionDiv.appendChild(optionText);

            const isCorrect = optIndex === q.correct;
            const isSelected = optIndex === userAnswers[index];

            if (isCorrect) {
                optionDiv.classList.add('correct-answer');
                const label = document.createElement('span');
                label.classList.add('review-label');
                label.innerText = 'Correct';
                optionDiv.appendChild(label);
            } else if (isSelected) {
                optionDiv.classList.add('wrong-answer');
                const label = document.createElement('span');
                label.classList.add('review-label');
                label.innerText = 'Your Answer';
                optionDiv.appendChild(label);
            }

            reviewItem.appendChild(optionDiv);
        });

        reviewContainer.appendChild(reviewItem);
    });

    let message = "";
    if (score === questions.length) {
        message = "Perfect Score! You're a pro!";
    } else if (score >= questions.length / 2) {
        message = "Great job! You passed the quiz.";
    } else {
        message = "Keep practicing! You can do better.";
    }
    resultMessage.innerText = message;
}

nextBtn.addEventListener('click', handleNext);
restartBtn.addEventListener('click', initQuiz);


initQuiz();
