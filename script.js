const video = document.getElementById('bg-video');
const music = document.getElementById('bg-music');
const muteBtn = document.getElementById('muteBtn');
const iconSound = document.getElementById('icon-sound');
const iconMute = document.getElementById('icon-mute');
const preloader = document.getElementById('preloader');
const playBtn = document.getElementById('playBtn');
const copyIpBtn = document.getElementById('copyIpBtn');
const ipText = document.getElementById('ipText');
const toast = document.getElementById('toast');
const iosModal = document.getElementById('iosModal');
const modalIpDisplay = document.getElementById('modalIpDisplay');
const closeModalBtn = document.getElementById('closeModalBtn');
const liquidCard = document.getElementById('liquidCard');
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');

const SERVER_IP = 'Comingsoon';
const SERVER_PORT = '7xxx';
const FULL_IP = `${SERVER_IP}:${SERVER_PORT}`;
const DISCORD_INVITE = 'PD2hjy8HqP';
const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

if (ipText) ipText.textContent = FULL_IP;
if (modalIpDisplay) modalIpDisplay.textContent = FULL_IP;

let targetTiltX = 0;
let targetTiltY = 0;
let currentTiltX = 0;
let currentTiltY = 0;
let rafId = null;

function animateCardTilt() {
  currentTiltX += (targetTiltX - currentTiltX) * 0.1;
  currentTiltY += (targetTiltY - currentTiltY) * 0.1;

  if (liquidCard) {
    liquidCard.style.transform = `perspective(1000px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;
  }

  const stillMoving =
    Math.abs(targetTiltX - currentTiltX) > 0.01 ||
    Math.abs(targetTiltY - currentTiltY) > 0.01;

  if (stillMoving) {
    rafId = requestAnimationFrame(animateCardTilt);
  } else {
    rafId = null;
  }
}

if (liquidCard && supportsFinePointer) {
  liquidCard.addEventListener('mousemove', (e) => {
    const rect = liquidCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    liquidCard.style.setProperty('--mouse-x', `${x}px`);
    liquidCard.style.setProperty('--mouse-y', `${y}px`);

    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;
    targetTiltX = -normY * 2.5;
    targetTiltY = normX * 2.5;

    if (!rafId) {
      rafId = requestAnimationFrame(animateCardTilt);
    }
  });

  liquidCard.addEventListener('mouseleave', () => {
    liquidCard.style.setProperty('--mouse-x', '50%');
    liquidCard.style.setProperty('--mouse-y', '15%');
    targetTiltX = 0;
    targetTiltY = 0;

    if (!rafId) {
      rafId = requestAnimationFrame(animateCardTilt);
    }
  });
}

if (supportsFinePointer && (orb1 || orb2)) {
  window.addEventListener('pointermove', (e) => {
    const offsetX = (e.clientX / window.innerWidth - 0.5) * 16;
    const offsetY = (e.clientY / window.innerHeight - 0.5) * 16;
    if (orb1) {
      orb1.style.marginLeft = `${offsetX}px`;
      orb1.style.marginTop = `${offsetY}px`;
    }
    if (orb2) {
      orb2.style.marginLeft = `${-offsetX * 0.8}px`;
      orb2.style.marginTop = `${-offsetY * 0.8}px`;
    }
  }, { passive: true });
}

window.addEventListener('load', () => {
  if (video) {
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.play().catch(() => {});
  }
  if (preloader) {
    const holdDuration = 4000;
    const fadeDuration = 450;

    setTimeout(() => {
      preloader.style.opacity = '0';
    }, holdDuration);

    setTimeout(() => {
      preloader.style.display = 'none';
    }, holdDuration + fadeDuration);
  }
});

let musicStarted = false;
function startMusic() {
  if (musicStarted || !music) return;
  musicStarted = true;
  music.volume = 0.6;
  music.play().catch(() => {});
}

['click', 'touchstart', 'keydown'].forEach((eventName) => {
  window.addEventListener(eventName, startMusic, { once: true, passive: true });
});

if (muteBtn && music) {
  muteBtn.addEventListener('click', () => {
    music.muted = !music.muted;
    if (iconSound) iconSound.style.display = music.muted ? 'none' : 'block';
    if (iconMute) iconMute.style.display = music.muted ? 'block' : 'none';
  });
}

let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

if (copyIpBtn) {
  copyIpBtn.addEventListener('click', async () => {
    startMusic();
    try {
      await navigator.clipboard.writeText(FULL_IP);
      copyIpBtn.classList.add('copied');
      setTimeout(() => copyIpBtn.classList.remove('copied'), 900);
      showToast('Server IP copied!');
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = FULL_IP;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      copyIpBtn.classList.add('copied');
      setTimeout(() => copyIpBtn.classList.remove('copied'), 900);
      showToast('Server IP copied!');
    }
  });
}

function openIosModal() {
  if (!iosModal) return;
  iosModal.style.display = 'flex';
  requestAnimationFrame(() => {
    iosModal.classList.add('open');
  });
}

function closeIosModal() {
  if (!iosModal) return;
  iosModal.classList.remove('open');
  setTimeout(() => {
    if (!iosModal.classList.contains('open')) {
      iosModal.style.display = 'none';
    }
  }, 250);
}

if (closeModalBtn && iosModal) {
  closeModalBtn.addEventListener('click', closeIosModal);
  iosModal.addEventListener('click', (e) => {
    if (e.target === iosModal) {
      closeIosModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && iosModal.classList.contains('open')) {
      closeIosModal();
    }
  });
}

function triggerSampLaunch() {
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isIOS) {
    openIosModal();
    return;
  }

  let appOpened = false;

  const onAppSwitch = () => {
    if (document.hidden || document.hasFocus() === false) {
      appOpened = true;
      cleanup();
    }
  };

  const fallbackTimer = setTimeout(() => {
    cleanup();
    if (!appOpened && !document.hidden) {
      showToast('SA-MP app not detected. Please install SA-MP first.');
    }
  }, 1600);

  function cleanup() {
    clearTimeout(fallbackTimer);
    window.removeEventListener('blur', onAppSwitch);
    document.removeEventListener('visibilitychange', onAppSwitch);
  }

  window.addEventListener('blur', onAppSwitch, { once: true });
  document.addEventListener('visibilitychange', onAppSwitch);

  if (isAndroid) {
    window.location.href = `intent://${FULL_IP}#Intent;scheme=samp;package=ro.alynsampmobile.launcher;end`;
    setTimeout(() => {
      if (!appOpened && !document.hidden) {
        window.location.href = `samp://${FULL_IP}`;
      }
    }, 600);
  } else {
    window.location.href = `samp://${FULL_IP}`;
  }
}

if (playBtn) {
  playBtn.addEventListener('click', (e) => {
    e.preventDefault();
    startMusic();
    triggerSampLaunch();
  });
}

async function updatePlayers() {
  const el = document.getElementById('playerCount');
  const dot = document.querySelector('.dot');
  if (!el) return;

  try {
    const api = `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://tsarvar.com/api/server/${FULL_IP}`)}`;
    const res = await fetch(api, { cache: 'no-store' });
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();

    if (data && data.online) {
      const players = typeof data.players === 'number' ? data.players : 0;
      const maxplayers = typeof data.maxplayers === 'number' ? data.maxplayers : 100;
      el.textContent = `${players} / ${maxplayers} Online`;
      if (dot) {
        dot.style.background = '#10b981';
        dot.style.boxShadow = '0 0 8px rgba(16, 185, 129, 0.65)';
      }
    } else {
      el.textContent = 'Server Online • Join Now';
    }
  } catch {
    el.textContent = `IP: ${FULL_IP}`;
  }
}

async function updateDiscord() {
  const el = document.getElementById('discordCount');
  if (!el) return;

  try {
    const api = 'https://api.allorigins.win/raw?url=' +
      encodeURIComponent(`https://discord.com/api/v10/invites/${DISCORD_INVITE}?with_counts=true`);
    const res = await fetch(api, { cache: 'no-store' });
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();

    if (
      data &&
      typeof data.approximate_presence_count === 'number' &&
      typeof data.approximate_member_count === 'number'
    ) {
      const online = data.approximate_presence_count.toLocaleString('en-US');
      const members = data.approximate_member_count.toLocaleString('en-US');
      el.innerHTML = `<span class="pulse-dot"></span> ${online} Online • ${members} Members`;
    } else {
      el.innerHTML = '<span class="pulse-dot"></span> Join Discord';
    }
  } catch {
    el.innerHTML = '<span class="pulse-dot"></span> Join Discord';
  }
}

updatePlayers();
updateDiscord();
setInterval(updatePlayers, 30000);
setInterval(updateDiscord, 60000);
