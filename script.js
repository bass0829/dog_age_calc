document.addEventListener('DOMContentLoaded', () => {
  const birthInput = document.getElementById('birthdate');
  const sizeSelect = document.getElementById('size');
  const btn = document.getElementById('calcBtn');

  const dogAgeText = document.getElementById('dogAgeText');
  const humanAgeText = document.getElementById('humanAgeText');
  const note = document.getElementById('note');

  const themeToggle = document.getElementById('themeToggle');

  /* -------------------------
     (A) 讀取 localStorage
  ------------------------- */
  const savedBirth = localStorage.getItem("dog_birth");
  const savedSize = localStorage.getItem("dog_size");
  const savedTheme = localStorage.getItem("theme_mode");

  if (savedBirth) birthInput.value = savedBirth;
  if (savedSize) sizeSelect.value = savedSize;
  if (savedTheme === "dark") document.body.classList.add("dark");

  /* -------------------------
     (B) 深色 / 淺色模式切換
  ------------------------- */
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme_mode", mode);
  });

  /* -------------------------
     (C) 計算與 localStorage 儲存
  ------------------------- */
  btn.addEventListener('click', () => {
    const birthVal = birthInput.value;
    const size = sizeSelect.value;

    if (!birthVal) {
      alert('請選擇狗狗的出生日期。');
      return;
    }

    // 儲存到 localStorage
    localStorage.setItem("dog_birth", birthVal);
    localStorage.setItem("dog_size", size);

    const birthDate = new Date(birthVal + 'T00:00:00');
    const now = new Date();

    const msPerYear = 1000 * 60 * 60 * 24 * 365.2425;
    const ageYears = (now - birthDate) / msPerYear;
    const ageDisplay = ageYears.toFixed(2);

    const addPerYear = {
      small: 4, medium: 5, large: 6, giant: 7
    }[size];

    let humanYears;
    if (ageYears <= 0) humanYears = 0;
    else if (ageYears < 1) humanYears = ageYears * 15;
    else if (ageYears < 2) humanYears = 15 + (ageYears - 1) * 9;
    else humanYears = 24 + (ageYears - 2) * addPerYear;

    const humanRounded = Math.round(humanYears * 10) / 10;

    dogAgeText.innerHTML = `狗狗現在大約是 <strong>${ageDisplay}</strong> 歲`;
    humanAgeText.innerHTML = `換算成人類年齡大約是 <strong>${humanRounded}</strong> 歲`;

    note.textContent =
      '說明：計算採用常見換算法 — 第1年15歲、第2年9歲、之後依體型增加不同年數。';
  });
});