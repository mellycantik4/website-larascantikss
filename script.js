const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicText = document.getElementById('musicText');
const openBtn = document.getElementById('openBtn');
const messageCard = document.getElementById('messageCard');
const photoSection = document.getElementById('photoSection');
const hint = document.getElementById('hint');

music.volume = 0.55;

musicBtn.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
    } catch (error) {
      musicText.textContent = 'Periksa file lagu';
      hint.textContent = 'Pastikan file MP3 berada di folder yang sama dengan index.html.';
      console.error('Audio gagal diputar:', error);
    }
  } else {
    music.pause();
  }
});

music.addEventListener('play', () => {
  musicText.textContent = 'Jeda lagu';
  musicBtn.setAttribute('aria-pressed', 'true');
});
music.addEventListener('pause', () => {
  musicText.textContent = 'Putar lagu';
  musicBtn.setAttribute('aria-pressed', 'false');
});
music.addEventListener('error', () => {
  musicText.textContent = 'File lagu tidak ditemukan';
});

openBtn.addEventListener('click', () => {
  const opening = messageCard.classList.contains('hidden');
  messageCard.classList.toggle('hidden', !opening);
  photoSection.classList.toggle('hidden', !opening);
  messageCard.setAttribute('aria-hidden', String(!opening));
  photoSection.setAttribute('aria-hidden', String(!opening));

  if (opening) {
    openBtn.innerHTML = 'Yay! Kejutan terbuka <span>♡</span>';
    hint.textContent = 'Semoga senyummu ikut mekar hari ini! 🌼';
    launchConfetti(34);
    setTimeout(() => messageCard.scrollIntoView({behavior:'smooth', block:'start'}), 120);
  } else {
    openBtn.innerHTML = 'Buka kejutan <span>↗</span>';
    hint.textContent = 'Klik tombolnya, let the good vibes begin!';
  }
});

function launchConfetti(amount) {
  const shapes = ['🌼','🌸','💛','✨','🎀','🦋','✿'];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti';
    bit.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.fontSize = `${14 + Math.random() * 17}px`;
    bit.style.animationDuration = `${4 + Math.random() * 4}s`;
    bit.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 8500);
  }
}

// Floating flower confetti, kept subtle so the text stays readable.
const flowers = ['✿','❀','🌼','🌸'];
for (let i = 0; i < 16; i++) {
  const flower = document.createElement('span');
  flower.className = 'confetti';
  flower.textContent = flowers[i % flowers.length];
  flower.style.left = `${Math.random() * 100}vw`;
  flower.style.fontSize = `${11 + Math.random() * 10}px`;
  flower.style.animationDuration = `${13 + Math.random() * 12}s`;
  flower.style.animationDelay = `${-Math.random() * 20}s`;
  flower.style.setProperty('--drift', `${Math.random() * 130 - 65}px`);
  document.body.appendChild(flower);
}
