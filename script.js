// Confetti animation
function launchConfetti() {
  const duration = 5 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 70,
      origin: { y: 0.6 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

window.onload = () => {
  launchConfetti();

  // Auto play music
  const music = document.getElementById("bg-music");
  music.play().catch(() => {
    console.log("Music autoplay blocked, waiting for user interaction.");
    document.body.addEventListener("click", () => {
      music.play();
    }, { once: true });
  });
};
