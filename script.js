
/* ==================================
   THE BOYFRIEND EXAMINATION
   Official Cat Council Script 🐈
================================== */


/* QUESTIONS */

const questions = [

    {
        question: "Your girlfriend says 'Kuch Nahi'. What do you do?",

        answers: [
            "Okay, cool.",
            "Investigate with love.",
            "Disappear for 3 business days.",
            "Block and Date another Girl."
        ],

        correct: 1,

        success: "GOOD. YOU HAVE BASIC SURVIVAL INSTINCTS. 💗",

        failure: "THE CAT COUNCIL IS DEEPLY DISAPPOINTED.",

        reactionCorrect: "happy1.jpg",

        reactionWrong: "sad2.jpg"
    },

    {
        question: "Your girlfriend sends you 50+ reels in a row. You:",

        answers: [
            "Watch every single one. And Learn from them.",
            "Like the first one and vanish.",
            "Send a thumbs up.",
            "Block Instagram."
        ],

        correct: 0,

        success: "A MAN OF CULTURE. THE REELS SHALL BE WATCHED.",

        failure: "50+ REELS. AND YOU FAILED THE TEST?",

        reactionCorrect: "happy.jpg",

        reactionWrong: "sad3.jpg"
    },

    {
        question: "Who loves you the most in the whole wide world?",

        answers: [
            "A Random Girl!",
            "Your Best Friend.",
            "Your girlfriend.",
            "Anay"
        ],

        correct: 2,

        success: "CORRECT. THE CAT COUNCIL IS PROUD OF YOU.",

        failure: "INTERESTING. VERY INTERESTING. 🐈",

        reactionCorrect: "download.png",

        reactionWrong: "sad4.jpg"
    },

    {
        question: "You join the Gym. What now?",

        answers: [
            "Send her a PIC everyday",
            "Let her feel your Pecks. Mr. Eyecandy.",
            "Say she is Fat",
            "1 and 2 and also let her spank you. "
        ],

        correct: 3,

        success: "YOU UNDERSTAND THE LAWS OF RELATIONSHIPS.",

        failure: "SHE OWNS YOUR BODY , BUCKO",

        reactionCorrect: "happy4.jpg",

        reactionWrong: "sad 5.jpg"
    },

    {
        question: "What is the secret to a successful relationship?",

        answers: [
            "Let Her Spank You.",
            "Worship Her.",
            "Love Her Silliness.",
            "All of the above."
        ],

        correct: 3,

        success: "WAIT... HE ACTUALLY UNDERSTANDS.",

        failure: "THE CAT COUNCIL REQUESTS A RE-EDUCATION SESSION ON HOW TO LIVE WITH A BADDIE.",

        reactionCorrect: "happy.jpg",

        reactionWrong: "sad.jpg"
    },
    {
        question: "When your GF asks you to show your phone. What Do you do?",

        answers: [
            "Say NO!!.",
            "Ask her for A MINUTE.",
            "Put it on her Feet. And Say-Here My Queen",
            "Admit you have another GF"
        ],

        correct: 2,

        success: "Thats A GOOD BOYY!!!!",

        failure: "THE CAT COUNCIL ORDERS A HOUSE ARREST.",

        reactionCorrect: "happy6.jpg",

        reactionWrong: "sad6.jpg"
    },
    {
        question: "If your GF Asks you to kiss her in Public what do you do?",

        answers: [
            "Say NO!!.",
            "KISS HER.",
            "Push her away.",
            "Make an Excuse!"
        ],

        correct: 1,

        success: "Ooohh!! The Cat Council is Impressed!!",

        failure: "THE CAT COUNCIL JUDGES YOU HARD.",

        reactionCorrect: "happy7.jpg",

        reactionWrong: "sad7.jpg"
    },
    {
        question: "If your GF wants your shoes and coat on a windy night date. What do you do?",

        answers: [
            "Say- You shudve packed accordingly.",
            "Let her turn into Block of ICE. Jusst like your heart",
            "Mock and laugh at her.",
            "Remove all yr warm clothes and shoes and give it to her!"
        ],

        correct: 3,

        success: "Ooohh!! The Cat Council is Impressed!!",

        failure: "THE CAT COUNCIL WRITES IN THE IMPORTANT BOOKS.",

        reactionCorrect: "happy8.jpg",

        reactionWrong: "sad8.jpg"
    },
    {
        question: "If your girlfriend asks you to wake up at 6 am. What do you do?",

        answers: [
            "Say- Set An Alarm.",
            "Wake her up with yr Melodious voice even if she falls asleep again.",
            "Pour a bucket of Cold Water. ",
            "Let her Sleep in."
        ],

        correct: 1,

        success: "Somebody Call The Heart Police!!! There's A Robbery..!!",

        failure: "THE CAT COUNCIL SENTENCES YOU TO NO NIGHT SLEEP",

        reactionCorrect: "happy.jpg",

        reactionWrong: "sad9.jpg"
    },
    {
        question: "If a Girl asks you- You're Cute!! Do you have a girlfriend?",

        answers: [
            "Stay away you witch!! (Run away from there)",
            "Yeah thank you, Here have my Number.",
            "Thanks.. yes i do, she is beautiful.",
            "IKR.. Let's Makeout!!"
        ],

        correct: 0,

        success: "NOW, THAT'S A WELL TRAINED BOYFIE!!",

        failure: "THE CAT COUNCIL JUST DROPPED THEIR PENS.",

        reactionCorrect: "happy7.jpg",

        reactionWrong: "sad.jpg"
    }

];



/* VARIABLES */

let currentQuestion = 0;

let score = 0;

let userAnswers = [];

let boyfriendName = "";

let submissionStarted = false;


/* ELEMENTS */

const welcomeScreen = document.getElementById("welcomeScreen");

const quizScreen = document.getElementById("quizScreen");

const resultScreen = document.getElementById("resultScreen");

const nameInput = document.getElementById("boyfriendName");

const questionNumber = document.getElementById("questionNumber");

const scoreDisplay = document.getElementById("scoreDisplay");

const progressBar = document.getElementById("progressBar");

const questionText = document.getElementById("questionText");

const questionCat = document.getElementById("questionCat");

const answersContainer = document.getElementById("answersContainer");

const feedback = document.getElementById("feedback");

const nextButton = document.getElementById("nextButton");


/* SCREEN SWITCHING */

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(section => {
        section.classList.remove("active");
    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* START QUIZ */

function startQuiz() {

    boyfriendName = nameInput.value.trim();

    if (!boyfriendName) {

        alert("EXCUSE ME. ENTER YOUR NAME FIRST MR. EYECANDY 😭");

        nameInput.focus();

        return;
    }

    currentQuestion = 0;

    score = 0;

    userAnswers = [];

    submissionStarted = false;

    showScreen(quizScreen);

    loadQuestion();
}


/* LOAD QUESTION */

function loadQuestion() {

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}/${questions.length}`;

    scoreDisplay.textContent = `SCORE: ${score}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    questionText.textContent = q.question;

    questionCat.src = "think.jpg";

    answersContainer.innerHTML = "";

    feedback.textContent = "";

    feedback.className = "feedback";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "SEE MY RESULTS →"
        : "NEXT QUESTION →";


    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-button";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.addEventListener("click", () => {

            selectAnswer(index);

        });

        answersContainer.appendChild(button);

    });

}


/* SELECT ANSWER */

function selectAnswer(index) {

    const q = questions[currentQuestion];

    const answerButtons =
        document.querySelectorAll(".answer-button");

    // Prevent changing an answer after selection

    if (userAnswers[currentQuestion] !== undefined) {
        return;
    }

    userAnswers[currentQuestion] = index;

    const isCorrect = index === q.correct;

    answerButtons.forEach((button, i) => {

        button.disabled = true;

        if (i === q.correct) {
            button.classList.add("correct");
        }

        if (i === index && !isCorrect) {
            button.classList.add("wrong");
        }

    });


    if (isCorrect) {

        score++;

        feedback.textContent = q.success;

        feedback.className = "feedback success";

        questionCat.src = q.reactionCorrect;

    } else {

        feedback.textContent = q.failure;

        feedback.className = "feedback failure";

        questionCat.src = q.reactionWrong;

    }

    scoreDisplay.textContent = `SCORE: ${score}`;

    nextButton.disabled = false;

}


/* NEXT QUESTION */

function nextQuestion() {

    if (userAnswers[currentQuestion] === undefined) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResults();

    }

}


/* SHOW RESULTS */

function showResults() {

    showScreen(resultScreen);

    const finalScore = document.getElementById("finalScore");

    const resultTitle = document.getElementById("resultTitle");

    const resultMessage = document.getElementById("resultMessage");

    const resultCat = document.getElementById("resultCat");

    const certificateName =
        document.getElementById("certificateName");

    const certificateTitle =
        document.getElementById("certificateTitle");

    const certificateDescription =
        document.getElementById("certificateDescription");


    finalScore.textContent = `${score}/${questions.length}`;

    certificateName.textContent = boyfriendName;

    const percentage = (score / questions.length) * 100;


    if (percentage === 100) {

        resultTitle.textContent = "CERTIFIED GREEN FLAG 💚";

        resultMessage.textContent =
            "THE CATS HAVE ACCEPTED YOU. YOUR DUDU IS VERY LUCKY.";

        certificateTitle.textContent =
            "CERTIFIED PERFECT CUTIE BOYFRIEND";

        certificateDescription.textContent =
            "For demonstrating elite boyfriend behaviour.";

        resultCat.src = "finalhappy.jpg";

    } else if (percentage >= 60) {

        resultTitle.textContent = "BOYFRIEND MATERIAL 💗";

        resultMessage.textContent =
            "Not bad, human. The cats are cautiously impressed.";

        certificateTitle.textContent =
            "APPROVED BOYFRIEND";

        certificateDescription.textContent =
            "For showing acceptable boyfriend potential.";

        resultCat.src = "finalbeech.jpg";

    } else {

        resultTitle.textContent = "UNDER INVESTIGATION 🚨";

        resultMessage.textContent =
            "The cats need to speak with your Owner.";

        certificateTitle.textContent =
            "BOYFRIEND IN TRAINING";

        certificateDescription.textContent =
            "Further training is strongly recommended.";

        resultCat.src = "finalsad.jpg";

    }


    document.getElementById("submissionStatus").textContent =
        "Sending your answers to the Cat Council...";

    submitQuizResults();

}


/* SEND RESULTS TO NETLIFY */

async function submitQuizResults() {

    if (submissionStarted) return;

    submissionStarted = true;

    const formData = new URLSearchParams();

    formData.append("form-name", "boyfriend-quiz");

    formData.append("boyfriend-name", boyfriendName);

    formData.append("score", `${score}/${questions.length}`);


    const allAnswers = questions.map((q, index) => {

        const selectedIndex = userAnswers[index];

        const selectedAnswer =
            selectedIndex !== undefined
            ? q.answers[selectedIndex]
            : "No answer recorded";

        const correctAnswer = q.answers[q.correct];

        return (
            `QUESTION ${index + 1}: ${q.question}\n` +
            `His answer: ${selectedAnswer}\n` +
            `Correct answer: ${correctAnswer}\n` +
            `Result: ${selectedIndex === q.correct ? "Correct" : "Incorrect"}`
        );

    }).join("\n\n");


    formData.append("answers", allAnswers);


    try {

        const response = await fetch("/", {

            method: "POST",

            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },

            body: formData.toString()

        });


        if (!response.ok) {

            throw new Error("Could not submit quiz.");

        }


        document.getElementById("submissionStatus").textContent =
            "🐈 Your answers have been delivered to the Cat Council!";


    } catch (error) {

        console.error("Submission error:", error);

        document.getElementById("submissionStatus").textContent =
            "⚠️ Submission failed. Please try again.";

        submissionStarted = false;

    }

}


/* RESTART QUIZ */

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    userAnswers = [];

    submissionStarted = false;

    nameInput.value = "";

    showScreen(welcomeScreen);

}


/* BUTTON EVENTS */

document.getElementById("startButton")
    .addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

document.getElementById("restartButton")
    .addEventListener("click", restartQuiz);


/* PRESS ENTER TO START */

nameInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        startQuiz();
    }

});
