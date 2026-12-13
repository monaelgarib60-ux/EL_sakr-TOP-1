
const $ = id => document.getElementById(id);

let questions = JSON.parse(localStorage.getItem("questions") || "[]");
let logs = JSON.parse(localStorage.getItem("logs") || "[]");

let current = 0;
let order = [];
let correct = 0;
let answered = false;

function save() {
  localStorage.setItem("questions", JSON.stringify(questions));
  localStorage.setItem("logs", JSON.stringify(logs));
}

function log(message) {
  logs.unshift(message);
  logs = logs.slice(0, 30);
  save();
  renderLogs();
}

function renderLogs() {
  $("activityLog").innerHTML = "";

  logs.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    $("activityLog").appendChild(li);
  });
}

function updateStats() {
  $("totalCount").textContent = questions.length;
  $("correctCount").textContent = correct;

  $("rateCount").textContent = current > 0
    ? Math.round(correct / current * 100) + "%"
    : "—";
}

$("questionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const answers = [
    $("answer0").value.trim(),
    $("answer1").value.trim(),
    $("answer2").value.trim(),
    $("answer3").value.trim()
  ];

  const right = Number($("correctAnswer").value);

  if (!answers[right]) {
    alert("اكتب الإجابة الصحيحة أولاً");
    return;
  }

  questions.push({
    text: $("questionText").value.trim(),
    answers,
    correct: right
  });

  save();
  this.reset();

  log("تمت إضافة سؤال جديد");
  updateStats();

  alert("تم حفظ السؤال بنجاح!");
});

function showQuestion() {
  if (current >= order.length) {
    $("quizArea").textContent =
      `انتهى التدريب! نتيجتك ${correct} من ${order.length}`;

    $("nextBtn").disabled = true;
    updateStats();
    log("انتهت جلسة التدريب");
    return;
  }

  answered = false;

  const q = questions[order[current]];

  $("quizArea").innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = q.text;
  $("quizArea").appendChild(title);

  q.answers.forEach((answer, index) => {
    if (!answer) return;

    const label = document.createElement("label");
    const radio = document.createElement("input");

    radio.type = "radio";
    radio.name = "choice";
    radio.value = index;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(" " + answer));

    label.style.display = "block";
    label.style.padding = "10px";
    label.style.cursor = "pointer";

    $("quizArea").appendChild(label);

    radio.addEventListener("change", () => {
      checkAnswer(index);
    });
  });

  $("nextBtn").disabled = true;
  updateStats();
}

function checkAnswer(index) {
  if (answered) return;

  answered = true;

  const q = questions[order[current]];
  const feedback = document.createElement("p");

  if (index === q.correct) {
    correct++;
    feedback.textContent = "إجابة صحيحة! أحسنت 🎉";
    feedback.style.color = "#55d6a3";
    log("إجابة صحيحة");
  } else {
    feedback.textContent =
      "إجابة خاطئة. الصحيحة هي: " + q.answers[q.correct];

    feedback.style.color = "#ff8ca8";
    log("إجابة غير صحيحة");
  }

  $("quizArea").appendChild(feedback);
  $("nextBtn").disabled = false;

  updateStats();
}

$("startBtn").addEventListener("click", () => {
  if (questions.length === 0) {
    alert("أضف أسئلة أولاً!");
    return;
  }

  order = questions.map((_, i) => i);
  order.sort(() => Math.random() - 0.5);

  current = 0;
  correct = 0;

  log("بدأت جلسة تدريب جديدة");

  showQuestion();

  $("practiceSection").scrollIntoView({
    behavior: "smooth"
  });
});

$("nextBtn").addEventListener("click", () => {
  if (!answered) return;

  current++;
  showQuestion();
});

$("clearLog").addEventListener("click", () => {
  logs = [];
  save();
  renderLogs();
});

updateStats();
renderLogs();
