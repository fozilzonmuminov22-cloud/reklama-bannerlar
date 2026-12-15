const STEPS = [
  {
    question: 'Biznesingizga hozir nima ko‘proq kerak?',
    options: [
      { label: 'Ko‘proq yangi mijoz va qo‘ng‘iroq', value: 'leads' },
      { label: 'Aksiya va taklifni tez ko‘rsatish', value: 'promo' }
    ]
  },
  {
    question: 'Qachon boshlamoqchisiz?',
    options: [
      { label: 'Shu hafta ichida', value: 'fast' },
      { label: 'Avval variantlarni ko‘rib chiqaman', value: 'explore' }
    ]
  }
];

const ANSWERS = [];
let currentStep = 0;

const progressEl = document.getElementById('quizProgress');
const stepAreaEl = document.getElementById('quizStepArea');
const questionEl = document.getElementById('quizQuestion');
const optionsEl = document.getElementById('quizOptions');
const resultAreaEl = document.getElementById('quizResultArea');
const resultTitleEl = document.getElementById('resultTitle');
const resultDescEl = document.getElementById('resultDesc');
const restartBtn = document.getElementById('restartQuizBtn');

function renderStep() {
  const step = STEPS[currentStep];
  if (!step) return;

  if (progressEl) {
    progressEl.textContent = `${currentStep + 1} / ${STEPS.length} savol`;
  }
  if (questionEl) {
    questionEl.textContent = step.question;
  }
  if (optionsEl) {
    optionsEl.innerHTML = '';
    step.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => handleSelect(opt.value));
      optionsEl.appendChild(btn);
    });
  }
}

function handleSelect(value) {
  ANSWERS.push(value);
  if (currentStep + 1 < STEPS.length) {
    currentStep += 1;
    renderStep();
  } else {
    showResult();
  }
}

function showResult() {
  if (progressEl) progressEl.textContent = 'Tayyor';
  if (stepAreaEl) stepAreaEl.classList.add('hidden');
  if (resultAreaEl) resultAreaEl.classList.remove('hidden');

  const goal = ANSWERS[0];
  if (goal === 'promo') {
    if (resultTitleEl) resultTitleEl.textContent = 'Taymerli yoki Slayderli Promo Banner';
    if (resultDescEl) {
      resultDescEl.textContent =
        'Cheklangan aksiya yoki bir nechta taklifni yorqin ko‘rsatish uchun mos format tayyor.';
    }
  } else {
    if (resultTitleEl) resultTitleEl.textContent = 'Konversiyali Banner + 2GIS Sahifa';
    if (resultDescEl) {
      resultDescEl.textContent =
        'Mahalliy mijozlardan murojaat olishni tezlashtirish uchun aniq tugmali yechim tayyor.';
    }
  }
}

if (restartBtn) {
  restartBtn.addEventListener('click', () => {
    ANSWERS.length = 0;
    currentStep = 0;
    if (resultAreaEl) resultAreaEl.classList.add('hidden');
    if (stepAreaEl) stepAreaEl.classList.remove('hidden');
    renderStep();
  });
}

renderStep();