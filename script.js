const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const welcomeScreen = document.querySelector('.welcome-screen');
const resultScreen = document.querySelector('.result-screen');
const buttonStage = document.getElementById('buttonStage');

let isMobile = window.matchMedia('(hover: none), (pointer: coarse)').matches;

function getViewportSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight
  };
}

function rectsOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function moveNoButtonToRandomPlace() {
  const viewport = getViewportSize();
  const stageRect = buttonStage.getBoundingClientRect();
  const noWidth = noBtn.offsetWidth || 110;
  const noHeight = noBtn.offsetHeight || 48;
  const padding = 16;

  const maxX = Math.max(padding, stageRect.width - noWidth - padding);
  const maxY = Math.max(padding, stageRect.height - noHeight - padding);
  const yesRect = yesBtn.getBoundingClientRect();

  for (let i = 0; i < 40; i += 1) {
    const x = padding + Math.random() * maxX;
    const y = padding + Math.random() * maxY;
    const candidateRect = {
      left: stageRect.left + x,
      top: stageRect.top + y,
      right: stageRect.left + x + noWidth,
      bottom: stageRect.top + y + noHeight
    };

    if (!rectsOverlap(candidateRect, yesRect)) {
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
      return;
    }
  }

  noBtn.style.left = `${padding}px`;
  noBtn.style.top = `${padding}px`;
}

function showResult() {
  welcomeScreen.classList.remove('active');
  resultScreen.classList.add('active');
}

yesBtn.addEventListener('click', showResult);

noBtn.addEventListener('mouseover', () => {
  if (!isMobile) {
    moveNoButtonToRandomPlace();
  }
});

noBtn.addEventListener('touchstart', (event) => {
  event.preventDefault();
  moveNoButtonToRandomPlace();
}, { passive: false });

window.addEventListener('resize', () => {
  isMobile = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  moveNoButtonToRandomPlace();
});

window.addEventListener('load', () => {
  moveNoButtonToRandomPlace();
});
