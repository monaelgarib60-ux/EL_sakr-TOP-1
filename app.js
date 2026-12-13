const grade = document.getElementById("grade");
const subject = document.getElementById("subject");
const startBtn = document.getElementById("startBtn");
const statusBox = document.getElementById("status");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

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

grade.addEventListener("change", () => {
  subject.innerHTML = '<option value="">اختر المادة</option>';

  const selected = subjects[grade.value];

  if (!selected) {
    subject.disabled = true;
    return;
  }

  subject.disabled = false;

  selected.forEach(item => {
    const option = document.createElement("option");
    option.value = item.value;
    option.textContent = item.name;
    subject.appendChild(option);
  });

  statusBox.textContent = "اختر المادة للمتابعة.";
});

startBtn.addEventListener("click", () => {
  if (!grade.value || !subject.value) {
    statusBox.textContent = "من فضلك حدد الصف والمادة أولاً.";
    return;
  }

  const gradeName =
    grade.value === "first" ? "الأول الثانوي" : "الثاني الثانوي";

  const subjectName =
    subject.options[subject.selectedIndex].text;

  statusBox.textContent =
    `تم اختيار ${gradeName} - ${subjectName}. افتح QUREO وابدأ النشاط، ويمكنك إرسال السؤال هنا للحصول على المساعدة.`;

  progressBar.style.width = "0%";
  progressText.textContent = "جاهز لبدء التعلم.";
});