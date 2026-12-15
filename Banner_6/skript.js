const PLANS = {
  start: {
    badge: '⚡ TEZKOR START',
    tag: 'BOSHLANG‘ICH SOZLASH',
    title: 'Start Paket',
    subtitle: 'Kartochkani tartibga solish va ilk mijozlarni jalb qilish uchun.',
    price: '$79',
    oldPrice: '$110',
    features: [
      'Profil ma’lumotlari va ish vaqtini to‘liq to‘ldirish',
      '10 ta saralangan rasm va ko‘rinishni yaxshilash',
      'Murojaat havolasini ulash va tekshirish'
    ]
  },
  pro: {
    badge: '🔥 ENG OMMABOP',
    tag: '2GIS + PROFOIL',
    title: 'Pro Paket',
    subtitle: 'Mahalliy mijozlar oqimini tez oshirish uchun to‘liq tayyor yechim.',
    price: '$149',
    oldPrice: '$210',
    features: [
      'Raqobatchilar tahlili va kalit yo‘nalishlarni sozlash',
      '20+ rasm, aksiya bloklari va aniq CTA tugmalar',
      '2 hafta davomida natijani kuzatish va tuzatish'
    ]
  },
  business: {
    badge: '🚀 MAKSIMUM QAMROV',
    tag: 'BIR NECHA FILIAL UCHUN',
    title: 'Biznes Paket',
    subtitle: 'Bir nechta nuqta yoki xizmat yo‘nalishini kengaytirish uchun.',
    price: '$249',
    oldPrice: '$340',
    features: [
      '3 tagacha filial yoki xizmat sahifasini tayyorlash',
      'Barcha promo banner shablonlari va matn variantlari',
      '1 oy davomida haftalik hisobot va optimallashtirish'
    ]
  }
};

const buttons = document.querySelectorAll('.plan-btn');
const badgeEl = document.getElementById('planBadge');
const tagEl = document.getElementById('planTag');
const titleEl = document.getElementById('planTitle');
const subtitleEl = document.getElementById('planSubtitle');
const priceEl = document.getElementById('planPrice');
const oldPriceEl = document.getElementById('planOldPrice');
const featureListEl = document.getElementById('featureList');

function renderPlan(planKey) {
  const plan = PLANS[planKey] || PLANS.pro;

  if (badgeEl) badgeEl.textContent = plan.badge;
  if (tagEl) tagEl.textContent = plan.tag;
  if (titleEl) titleEl.textContent = plan.title;
  if (subtitleEl) subtitleEl.textContent = plan.subtitle;
  if (priceEl) priceEl.textContent = plan.price;
  if (oldPriceEl) oldPriceEl.textContent = plan.oldPrice;

  if (featureListEl) {
    featureListEl.innerHTML = '';
    plan.features.forEach((itemText) => {
      const li = document.createElement('li');
      li.textContent = itemText;
      featureListEl.appendChild(li);
    });
  }

  buttons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.plan === planKey);
  });
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    renderPlan(btn.dataset.plan);
  });
});

renderPlan('pro');