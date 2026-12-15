const toggleBtn = document.getElementById('toggleDetailsBtn');
const detailsBox = document.getElementById('promoDetails');

if (toggleBtn && detailsBox) {
  toggleBtn.addEventListener('click', () => {
    const isHidden = detailsBox.hasAttribute('hidden');
    if (isHidden) {
      detailsBox.removeAttribute('hidden');
      toggleBtn.textContent = 'Скрыть условия';
    } else {
      detailsBox.setAttribute('hidden', '');
      toggleBtn.textContent = 'Условия акции';
    }
  });
}