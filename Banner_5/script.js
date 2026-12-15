const rangeInput = document.getElementById('baRange');
const beforeLayer = document.getElementById('baBefore');
const dividerEl = document.getElementById('baDivider');

function setSplitPosition(percent) {
  const clamped = Math.max(5, Math.min(95, Number(percent)));
  const rightInset = 100 - clamped;

  if (beforeLayer) {
    beforeLayer.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
  }
  if (dividerEl) {
    dividerEl.style.left = `${clamped}%`;
  }
  if (rangeInput) {
    rangeInput.value = String(clamped);
  }
}

if (rangeInput) {
  rangeInput.addEventListener('input', (event) => {
    setSplitPosition(event.target.value);
  });
}

setSplitPosition(50);