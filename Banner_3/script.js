const video = document.getElementById('promoVideo');
const playBtn = document.getElementById('togglePlayBtn');
const muteBtn = document.getElementById('toggleMuteBtn');

if (video && playBtn) {
  playBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      playBtn.textContent = '⏸ Pauza';
    } else {
      video.pause();
      playBtn.textContent = '▶ Davom ettirish';
    }
  });
}

if (video && muteBtn) {
  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? '🔇 Ovozni yoqish' : '🔊 Ovozni o‘chirish';
  });
}