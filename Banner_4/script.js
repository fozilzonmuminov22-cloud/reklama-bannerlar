const STORAGE_KEY = 'promo_banner_4_deadline';
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const resetBtn = document.getElementById('resetTimerBtn');

function getOrCreateDeadline() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const now = Date.now();
  const parsed = saved ? Number(saved) : 0;

  if (!parsed || parsed <= now) {
    const nextDeadline = now + THREE_DAYS_MS;
    localStorage.setItem(STORAGE_KEY, String(nextDeadline));
    return nextDeadline;
  }
  return parsed;
}

let deadline = getOrCreateDeadline();

function formatTwo(num) {
  return String(Math.max(0, num)).padStart(2, '0');
}

function updateTimer() {
  const now = Date.now();
  let diff = deadline - now;

  if (diff <= 0) {
    deadline = now + THREE_DAYS_MS;
    localStorage.setItem(STORAGE_KEY, String(deadline));
    diff = deadline - now;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (daysEl) daysEl.textContent = formatTwo(days);
  if (hoursEl) hoursEl.textContent = formatTwo(hours);
  if (minutesEl) minutesEl.textContent = formatTwo(minutes);
  if (secondsEl) secondsEl.textContent = formatTwo(seconds);
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    deadline = Date.now() + THREE_DAYS_MS;
    localStorage.setItem(STORAGE_KEY, String(deadline));
    updateTimer();
  });
}

updateTimer();
setInterval(updateTimer, 1000);