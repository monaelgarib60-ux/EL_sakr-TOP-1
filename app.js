const grade = document.getElementById("grade");
const subject = document.getElementById("subject");
const startBtn = document.getElementById("startBtn");
const statusBox = document.getElementById("status");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

grade.addEventListener("change", () => {
  subject.innerHTML = "";

  if (grade.value === "first") {
    subject.disabled = false;
    addSubject("javascript", "JavaScript");
  } else if (grade.value === "second") {
    subject.disabled = false;
    addSubject("finance", "الثقافة المالية");
    addSubject("python", "Python");
    addSubject("javascript", "JavaScript");
  } else {
    subject.disabled = true;
    addSubject("", "حدد الصف أولاً");
  }
});

function addSubject(value, text) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = text;
  subject.appendChild(option);
}

startBtn.addEventListener("click", () => {
  const code = document.getElementById("studentCode").value.trim();
  const password = document.getElementById("studentPassword").value;

  if (!code || !password || !grade.value || !subject.value) {
    statusBox.textContent = "من فضلك أكمل جميع البيانات والاختيارات.";
    return;
  }

  statusBox.textContent =
    "تم التحقق من إدخال البيانات. لم يتم تسجيل الدخول أو بدء الحل؛ يلزم ربط رسمي وآمن بمنصة QUREO.";

  progressBar.style.width = "0%";
  progressText.textContent = "في انتظار الربط الرسمي بالمنصة.";

  // لا ترسل بيانات الدخول إلى أي مكان.
  // لا يوجد اتصال تلقائي بمنصة QUREO في هذه النسخة.
});