let questions = [];

let currentQ = 0;
let score = 0;

// fetch questions from JSON
fetch('/data/questions.json')
.then(res => res.json())
.then(data => {
    questions = data;
    loadQuestion();
});

function loadQuestion() {
    let q = questions[currentQ];

    document.getElementById("question").innerText = q.question;

    let buttons = document.querySelectorAll("#options button");

    buttons.forEach((btn, index) => {
        btn.innerText = q.options[index];
    });

    document.getElementById("result").innerText = "";
}

function checkAnswer(index) {
    let correct = questions[currentQ].answer;

    if (questions[currentQ].options[index] === correct) {
        score++;
        document.getElementById("result").innerText = "✅ Correct";
    } else {
        document.getElementById("result").innerText = "❌ Wrong";
    }
}

function nextQuestion() {
    currentQ++;

    if (currentQ >= questions.length) {
        document.body.innerHTML = `
            <h1>🎉 Quiz Finished</h1>
            <h2>Your Score: ${score}/${questions.length}</h2>
        `;
        return;
    }

    loadQuestion();
}