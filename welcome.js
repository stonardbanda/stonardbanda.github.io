(() => {
  const screen = document.getElementById('welcomeScreen');
  const video = document.getElementById('welcomeVideo');
  const soundButton = document.getElementById('welcomeSound');
  const skipButton = document.getElementById('welcomeSkip');
  const note = document.getElementById('welcomeNote');
  const music = document.getElementById('profileMusic');
  const musicToggle = document.getElementById('musicToggle');
  const musicStatus = document.getElementById('musicStatus');
  const volume = document.getElementById('musicVolume');
  let finished = false;
  let soundEnabled = false;

  music.volume = Number(volume.value);
  volume.addEventListener('input', () => music.volume = Number(volume.value));

  async function startMusic() {
    try {
      await music.play();
      musicToggle.textContent = 'Ⅱ';
      musicStatus.textContent = 'Now playing';
    } catch (error) {
      musicToggle.textContent = '▶';
      musicStatus.textContent = 'Tap ▶ to start music';
    }
  }

  function finishWelcome() {
    if (finished) return;
    finished = true;
    screen.classList.add('is-leaving');
    setTimeout(() => screen.remove(), 850);
    startMusic();
  }

  // Muted autoplay is supported by most modern mobile and desktop browsers.
  video.muted = true;
  const autoPlayAttempt = video.play();
  if (autoPlayAttempt && typeof autoPlayAttempt.catch === 'function') {
    autoPlayAttempt.catch(() => {
      note.textContent = 'Tap Play Welcome to start your introduction.';
      soundButton.textContent = 'PLAY WELCOME';
    });
  }

  soundButton.addEventListener('click', async () => {
    if (finished) return;
    try {
      if (video.paused) await video.play();
      video.muted = false;
      soundEnabled = true;
      await video.play();
      soundButton.textContent = 'SOUND ON';
      note.textContent = 'Welcome video is playing with sound.';
    } catch (error) {
      note.textContent = 'Your browser blocked video sound. Check your device volume and tap again.';
      soundButton.textContent = 'TRY SOUND AGAIN';
    }
  });

  video.addEventListener('ended', finishWelcome);
  video.addEventListener('error', () => {
    note.textContent = 'The welcome video could not be loaded. You can continue to the profile.';
    soundButton.textContent = 'CONTINUE TO PROFILE';
    soundButton.onclick = finishWelcome;
  });

  skipButton.addEventListener('click', finishWelcome);

  musicToggle.addEventListener('click', async () => {
    if (music.paused) await startMusic();
    else {
      music.pause();
      musicToggle.textContent = '▶';
      musicStatus.textContent = 'Paused';
    }
  });

  // If the visitor enabled sound during the clip, the browser has a user gesture
  // and may allow the soundtrack to start when the video finishes.
})();