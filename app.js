
const grade = document.getElementById("grade");
const subject = document.getElementById("subject");
const startBtn = document.getElementById("startBtn");

const statusBox = document.getElementById("status");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const browserUrl = document.getElementById("browserUrl");
const openBrowser = document.getElementById("openBrowser");
const browserPreview = document.getElementById("browserPreview");
const browserStatus = document.getElementById("browserStatus");

const question = document.getElementById("question");
const copyQuestion = document.getElementById("copyQuestion");
const questionStatus = document.getElementById("questionStatus");

const chaptersContainer = document.getElementById("chapters");
const activityLog = document.getElementById("activityLog");
const clearLog = document.getElementById("clearLog");

const subjects = {
  first: [
    { value: "javascript", name: "JavaScript" }
  ],
  second: [
    { value: "finance", name: "الثقافة المالية" },
    { value: "python", name: "Python" },
    { value: "javascript", name: "JavaScript" }
  ]
};

let completed = JSON.parse(
  localStorage.getItem("elsakr_completed") || "[]"
);

function logActivity(message) {
  if (!activityLog) return;

  const item = document.createElement("p");
  item.textContent =
    new Date().toLocaleTimeString("ar-EG") + " - " + message;

  activityLog.prepend(item);
}

function updateProgress() {
  const count = completed.length;
  const percentage = (count / 42) * 100;

  if (progressBar) {
    progressBar.style.width = percentage + "%";
  }

  if (progressText) {
    progressText.textContent = `${count} / 42 فصل`;
  }
}

function renderChapters() {
  if (!chaptersContainer) return;

  chaptersContainer.innerHTML = "";

  for (let i = 1; i <= 42; i++) {
    const done = completed.includes(i);
    const card = document.createElement("div");

    card.className = "chapter";

    const title = document.createElement("h3");
    title.textContent = `الفصل ${i}`;

    const state = document.createElement("p");
    state.textContent = done ? "مكتمل ✅" : "لم يبدأ";

    const button = document.createElement("button");
    button.textContent = done
      ? "إلغاء الإنجاز"
      : "تحديد كمكتمل";

    button.addEventListener("click", () => {
      if (completed.includes(i)) {
        completed = completed.filter(x => x !== i);
      } else {
        completed.push(i);
      }

      localStorage.setItem(
        "elsakr_completed",
        JSON.stringify(completed)
      );

      renderChapters();
      updateProgress();
      logActivity(`تم تحديث حالة الفصل ${i}`);
    });

    card.append(title, state, button);
    chaptersContainer.appendChild(card);
  }

  updateProgress();
}

if (grade && subject) {
  grade.addEventListener("change", () => {
    subject.innerHTML = "";

    const list = subjects[grade.value];

    if (!list) {
      subject.disabled = true;
      subject.add(new Option("اختر الصف أولاً", ""));
      return;
    }

    subject.disabled = false;
    subject.add(new Option("اختر المادة", ""));

    list.forEach(item => {
      subject.add(new Option(item.name, item.value));
    });

    logActivity("تم اختيار الصف الدراسي");
  });
}

if (startBtn) {
  startBtn.addEventListener("click", () => {
    if (!grade.value || !subject.value) {
      statusBox.textContent = "حدد الصف والمادة أولاً.";
      return;
    }

    const gradeName = grade.value === "first"
      ? "الأول الثانوي"
      : "الثاني الثانوي";

    const subjectName =
      subject.options[subject.selectedIndex].text;

    statusBox.textContent =
      `تم اختيار ${gradeName} - ${subjectName}. افتح QUREO لبدء النشاط.`;

    logActivity(`اختيار ${gradeName} - ${subjectName}`);
  });
}

if (openBrowser) {
  openBrowser.addEventListener("click", () => {
    try {
      const url = new URL(browserUrl.value.trim());

      if (url.protocol !== "https:") {
        throw new Error("HTTPS فقط");
      }

      window.open(url.href, "_blank", "noopener,noreferrer");

      browserStatus.textContent =
        "تم فتح رابط المنصة في تبويب جديد.";

      logActivity("تم فتح رابط خارجي");
    } catch {
      browserStatus.textContent = "الرابط غير صحيح.";
    }
  });
}

if (copyQuestion) {
  copyQuestion.addEventListener("click", async () => {
    const text = question.value.trim();

    if (!text) {
      questionStatus.textContent = "اكتب السؤال أولاً.";
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      questionStatus.textContent = "تم نسخ السؤال.";
      logActivity("تم نسخ سؤال للمراجعة");
    } catch {
      questionStatus.textContent = "تعذر النسخ من المتصفح.";
    }
  });
}

if (clearLog) {
  clearLog.addEventListener("click", () => {
    activityLog.innerHTML = "";
  });
}

renderChapters();
