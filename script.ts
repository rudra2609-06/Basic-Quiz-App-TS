interface Question {
  question: string;
  choices: string[];
  answer: string;
}

interface QuizState {
  currentQuestionIndex: number;
  score: number;
  questions: Question[];
}

document.addEventListener("DOMContentLoaded", () => {
  const questionContainer = document.querySelector(
    "#question-container"
  ) as HTMLDivElement;
  const questionText = document.querySelector(
    "#question-text"
  ) as HTMLHeadingElement;
  const choicesList = document.querySelector(
    "#choices-list"
  ) as HTMLUListElement;
  const resultContainer = document.querySelector(
    "#result-container"
  ) as HTMLDivElement;
  const displayScore = document.querySelector("#score") as HTMLParagraphElement;
  const nextBtn = document.querySelector("#next-btn") as HTMLButtonElement;
  const restartBtn = document.querySelector(
    "#restart-btn"
  ) as HTMLButtonElement;
  const startBtn = document.querySelector("#start-btn") as HTMLButtonElement;

  const questions: Question[] = [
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

  let currentQuestionIndex: number = 0;
  let score: number = 0;

  startBtn.addEventListener("click", startQuiz);

  function startQuiz(): void {
    startBtn.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();
  }

  function loadQuiz(): void {
    const storedData = localStorage.getItem("QuizDetails");
    if (storedData) {
      const currentQuizState: QuizState = JSON.parse(storedData);
      currentQuestionIndex = currentQuizState.currentQuestionIndex;
      score = currentQuizState.score;
      //resume quiz
      if (currentQuestionIndex < questions.length) {
        startBtn.classList.add("hidden");
        resultContainer.classList.add("hidden");
        questionContainer.classList.remove("hidden");
        showQuestion();
      } else {
        showResult();
      }
    } else {
      startBtn.classList.remove("hidden");
      questionContainer.classList.add("hidden");
      resultContainer.classList.add("hidden");
    }
  }

  function showQuestion(): void {
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = "";
    questions[currentQuestionIndex].choices.forEach((choice: string) => {
      let choiceItem = document.createElement("li");
      choiceItem.classList.add("choices");
      choiceItem.textContent = choice;
      choicesList.appendChild(choiceItem);
      choiceItem.addEventListener("click", () => submitChoice(choice));
      saveQuizDetails();
    });
  }

  function submitChoice(choice: string): void {
    const allchoices = document.querySelectorAll(".choices");
    allchoices.forEach((choice) => {
      choice.classList.remove("selected");
    });

    const clickedChoice = [...allchoices].find((c) => c.textContent === choice);
    if (clickedChoice) clickedChoice.classList.add("selected");

    const correctAnswer = questions[currentQuestionIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    saveQuizDetails();
    nextBtn.classList.remove("hidden");
  }

  nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
      currentQuestionIndex++; //only increment current index when next btn is clicked
      showQuestion();
    } else {
      showResult();
    }
  });

  restartBtn.addEventListener("click", () => {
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
    displayScore.textContent = `Score is ${score} out of ${questions.length}`;
    localStorage.removeItem("QuizDetails");
  }

  function saveQuizDetails() {
    const quizState: QuizState = {
      currentQuestionIndex: currentQuestionIndex,
      score: score,
      questions: questions,
    };
    localStorage.setItem("QuizDetails", JSON.stringify(quizState));
  }

  loadQuiz();
});
