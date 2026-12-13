
const $ = id => document.getElementById(id);

let logs = JSON.parse(
  localStorage.getItem("elsakr_logs") || "[]"
);

function saveLogs() {
  localStorage.setItem(
    "elsakr_logs",
    JSON.stringify(logs)
  );
}

function addLog(message) {
  const time = new Date().toLocaleTimeString("ar-EG");

  logs.unshift(`${time} - ${message}`);
  logs = logs.slice(0, 30);

  saveLogs();
  renderLogs();
}

function renderLogs() {
  const list = $("activityLog");
  list.innerHTML = "";

  logs.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  if (logs.length === 0) {
    const li = document.createElement("li");
    li.textContent = "لا يوجد نشاط حتى الآن.";
    list.appendChild(li);
  }
}

// فتح منصة QUREO
$("openLesson").addEventListener("click", () => {
  const url = $("lessonUrl").value.trim();

  if (url) {
    try {
      const parsed = new URL(url);

      if (parsed.protocol !== "https:") {
        alert("استخدم رابط HTTPS آمن.");
        return;
      }

      window.open(parsed.href, "_blank", "noopener,noreferrer");
      addLog("تم فتح رابط الدرس");
    } catch {
      alert("الرابط غير صحيح.");
    }
  } else {
    window.open(
      "https://qureo.education/",
      "_blank",
      "noopener,noreferrer"
    );

    addLog("تم فتح منصة QUREO");
  }
});

// شرح السؤال
$("solveBtn").addEventListener("click", () => {
  const question = $("question").value.trim();

  if (!question) {
    alert("اكتب السؤال أولاً.");
    return;
  }

  $("answer").textContent =
    "تم تسجيل السؤال. يمكنك مراجعة نصه وطلب شرح خطوات الحل من مساعدك التعليمي.";

  addLog("تم تسجيل سؤال للمراجعة");
});

// مسح السجل
$("clearLog").addEventListener("click", () => {
  if (confirm("هل تريد مسح سجل النشاط؟")) {
    logs = [];
    saveLogs();
    renderLogs();
  }
});

renderLogs();
