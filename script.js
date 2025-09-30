var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
document.addEventListener("DOMContentLoaded", function () {
    var questionContainer = document.querySelector("#question-container");
    var questionText = document.querySelector("#question-text");
    var choicesList = document.querySelector("#choices-list");
    var resultContainer = document.querySelector("#result-container");
    var displayScore = document.querySelector("#score");
    var nextBtn = document.querySelector("#next-btn");
    var restartBtn = document.querySelector("#restart-btn");
    var startBtn = document.querySelector("#start-btn");
    var questions = [
        {
            question: "What is the capital of France",
            choices: ["Paris", "New Delhi", "London", "Mumbai"],
            answer: "Paris",
        },
        {
            question: "Which Planet is called as Red Planet",
            choices: ["Mars", "Venus", "Saturn", "Jupiter"],
            answer: "Mars",
        },
        {
            question: "Which Bird is national bird of India",
            choices: ["Eagle", "Peacock", "Pegion", "Crow"],
            answer: "Peacock",
        },
    ];
    var currentQuestionIndex = 0;
    var score = 0;
    startBtn.addEventListener("click", startQuiz);
    function startQuiz() {
        startBtn.classList.add("hidden");
        resultContainer.classList.add("hidden");
        questionContainer.classList.remove("hidden");
        showQuestion();
    }
    function loadQuiz() {
        var storedData = localStorage.getItem("QuizDetails");
        if (storedData) {
            var currentQuizState = JSON.parse(storedData);
            currentQuestionIndex = currentQuizState.currentQuestionIndex;
            score = currentQuizState.score;
            //resume quiz
            if (currentQuestionIndex < questions.length) {
                startBtn.classList.add("hidden");
                resultContainer.classList.add("hidden");
                questionContainer.classList.remove("hidden");
                showQuestion();
            }
            else {
                showResult();
            }
        }
        else {
            startBtn.classList.remove("hidden");
            questionContainer.classList.add("hidden");
            resultContainer.classList.add("hidden");
        }
    }
    function showQuestion() {
        questionText.textContent = questions[currentQuestionIndex].question;
        choicesList.innerHTML = "";
        questions[currentQuestionIndex].choices.forEach(function (choice) {
            var choiceItem = document.createElement("li");
            choiceItem.classList.add("choices");
            choiceItem.textContent = choice;
            choicesList.appendChild(choiceItem);
            choiceItem.addEventListener("click", function () { return submitChoice(choice); });
            saveQuizDetails();
        });
    }
    function submitChoice(choice) {
        var allchoices = document.querySelectorAll(".choices");
        allchoices.forEach(function (choice) {
            choice.classList.remove("selected");
        });
        var clickedChoice = __spreadArray([], allchoices, true).find(function (c) { return c.textContent === choice; });
        if (clickedChoice)
            clickedChoice.classList.add("selected");
        var correctAnswer = questions[currentQuestionIndex].answer;
        if (choice === correctAnswer) {
            score++;
        }
        saveQuizDetails();
        nextBtn.classList.remove("hidden");
    }
    nextBtn.addEventListener("click", function () {
        if (currentQuestionIndex < questions.length) {
            currentQuestionIndex++;
            showQuestion();
        }
        else {
            showResult();
        }
    });
    restartBtn.addEventListener("click", function () {
        currentQuestionIndex = 0;
        score = 0;
        localStorage.removeItem("QuizDetails");
        resultContainer.classList.add("hidden");
        questionContainer.classList.remove("hidden");
        startQuiz();
    });
    function showResult() {
        questionContainer.classList.add("hidden");
        resultContainer.classList.remove("hidden");
        nextBtn.classList.add("hidden");
        displayScore.textContent = "Score is ".concat(score, " out of ").concat(questions.length);
        localStorage.removeItem("QuizDetails");
    }
    function saveQuizDetails() {
        var quizState = {
            currentQuestionIndex: currentQuestionIndex,
            score: score,
            questions: questions,
        };
        localStorage.setItem("QuizDetails", JSON.stringify(quizState));
    }
    loadQuiz();
});
