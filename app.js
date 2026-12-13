const chaptersContainer = document.getElementById("chapters");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

let completed = JSON.parse(
  localStorage.getItem("completedChapters") || "[]"
);

function renderChapters() {
  chaptersContainer.innerHTML = "";

  for (let i = 1; i <= 42; i++) {
    const isCompleted = completed.includes(i);

    const chapter = document.createElement("div");
    chapter.className = "chapter";

    chapter.innerHTML = `
      <h3>الفصل ${i}</h3>
      <p>${isCompleted ? "مكتمل ✅" : "لم يكتمل بعد"}</p>
      <button data-id="${i}">
        ${isCompleted ? "إلغاء الإنجاز" : "تحديد كمكتمل"}
      </button>
    `;

    chapter.querySelector("button").addEventListener("click", () => {
      toggleChapter(i);
    });

    chaptersContainer.appendChild(chapter);
  }

  updateProgress();
}

function toggleChapter(id) {
  if (completed.includes(id)) {
    completed = completed.filter(ch => ch !== id);
  } else {
    completed.push(id);
  }

  localStorage.setItem(
    "completedChapters",
    JSON.stringify(completed)
  );

  renderChapters();
}

function updateProgress() {
  const count = completed.length;
  const percentage = (count / 42) * 100;

  progressBar.style.width = percentage + "%";
  progressText.textContent = `${count} / 42 فصل`;
}

document.getElementById("solveBtn").addEventListener("click", () => {
  const question = document.getElementById("question").value.trim();
  const answer = document.getElementById("answer");

  if (!question) {
    answer.textContent = "اكتب السؤال أولًا.";
    return;
  }

  answer.textContent =
    "تم استلام السؤال. راجعه مع المساعد التعليمي للحصول على شرح الحل.";
});

renderChapters();