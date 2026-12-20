import { createLyrics } from './lyrics.js';

// The first sound in the supplied Đôi Lời recording starts at 10.518 s.
const endingTrackStart = 10.45;

// One clock drives both the camera and the stage cues. If audio is blocked,
// keep the show moving and seek to the current position on the next tap.
export function createShowViewer({ cues, onFinish }) {
  const viewer = document.getElementById('show-viewer');
  const music = document.getElementById('show-music');
  const fullscreen = document.getElementById('show-fullscreen');
  const ending = document.getElementById('show-ending');
  const question = document.getElementById('show-question');
  const invitation = document.getElementById('show-invitation');
  const choices = document.getElementById('show-choices');
  const thanks = document.getElementById('show-thanks');
  const no = document.getElementById('show-no');
  const renderLyrics = createLyrics(document.getElementById('show-lyrics'));
  const track = __SHOW_TRACK__ || __ENDING_TRACK__ ? new Audio() : null;
  let playing = false;
  let progress = 0;
  let nextCue = 0;
  let lastTick = 0;
  let blocked = false;
  let stalled = 0;
  let request = 0;

  function refreshMusic() {
    music.hidden = !playing || !track?.src || Boolean(track.error);
    if (music.hidden) return;
    const enabled = !blocked && !track.muted;
    music.setAttribute('aria-pressed', String(enabled));
    music.querySelector('span').textContent = enabled ? 'Tắt nhạc' : 'Bật nhạc';
  }

  function duration() {
    return Number.isFinite(track?.duration) && track.duration > 0 ? track.duration : 60;
  }

  function useSilentClock() {
    request++;
    blocked = true;
    track?.pause();
    refreshMusic();
  }

  function playTrack(seek = true) {
    if (!track?.src || track.error) return;
    const id = ++request;
    stalled = 0;
    blocked = false;
    if (seek && progress < 1 && track.readyState) track.currentTime = progress * duration();
    track.play().catch(() => {
      if (id === request) useSilentClock();
    });
    refreshMusic();
  }

  if (track) {
    track.preload = 'auto';
    track.addEventListener('error', useSilentClock);
    if (__SHOW_TRACK__) track.src = new URL('audio/' + __SHOW_TRACK__, document.baseURI).href;
    music.addEventListener('click', () => {
      if (blocked) {
        track.muted = false;
        playTrack();
      } else {
        track.muted = !track.muted;
        refreshMusic();
      }
    });
  }

  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      fullscreen.hidden = true;
    }
  });
  document.addEventListener('fullscreenchange', () => {
    fullscreen.setAttribute('aria-label', document.fullscreenElement ? 'Thoát toàn màn hình' : 'Toàn màn hình');
  });

  function start() {
    if (playing) return;
    viewer.hidden = false;
    ending.hidden = true;
    choices.hidden = thanks.hidden = true;
    question.hidden = invitation.hidden = false;
    no.classList.remove('dodging');
    renderLyrics(null);
    playing = true;
    nextCue = 0;
    progress = 0;
    lastTick = performance.now();
    playTrack();
    refreshMusic();
    tick(lastTick);
  }

  function revealQuestion() {
    choices.hidden = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ending.setAttribute('aria-busy', 'true');
    invitation.style.visibility = 'hidden';
    typeText(question, 34, () => {
      invitation.style.visibility = '';
      typeText(invitation, 70, () => ending.removeAttribute('aria-busy'));
    });
  }

  function typeText(element, interval, done) {
    const message = element.textContent.trim().normalize();
    const typed = document.createTextNode('');
    // Reserve the complete paragraph so words stay on the same lines while typing.
    const remaining = document.createElement('span');
    remaining.style.visibility = 'hidden';
    remaining.textContent = message;
    element.replaceChildren(typed, remaining);
    let index = 0;
    let next = performance.now();
    function type(now) {
      if (now >= next) {
        while (index < message.length && now >= next) {
          const char = message[index++];
          next += /[.!?…]/.test(char) ? 340 : /[,:]/.test(char) ? 150 : interval;
        }
        typed.data = message.slice(0, index);
        remaining.textContent = message.slice(index);
        if (element.scrollHeight > element.clientHeight) {
          const line = remaining.getClientRects()[0];
          if (line && line.bottom > element.getBoundingClientRect().bottom) {
            element.scrollTop += element.clientHeight * .7;
          }
        }
      }
      if (index < message.length) requestAnimationFrame(type);
      else {
        remaining.remove();
        done();
      }
    }
    requestAnimationFrame(type);
  }

  function tick(now) {
    if (!playing || progress >= 1 || document.hidden) return;
    const dt = Math.max(0, now - lastTick) / 1000;
    lastTick = now;
    const hasAudio = track?.src && !blocked && !track.error;
    if (hasAudio) {
      const position = track.ended ? 1 : track.currentTime / duration();
      stalled = position > progress ? 0 : stalled + dt;
      progress = Math.max(progress, position);
      if (stalled > 4) useSilentClock();
    } else {
      progress += dt / duration();
    }

    while (nextCue < cues.length && progress >= cues[nextCue][0]) {
      const [at, run] = cues[nextCue++];
      viewer.dataset.stage = String(Math.round(at * 100));
      run();
    }
    // The final two lines run past the old 95% greeting cue.
    if (ending.hidden && progress >= (hasAudio ? 1 : .95)) {
      ending.hidden = false;
      revealQuestion();
    }
    renderLyrics(hasAudio && ending.hidden ? track.currentTime : null);
    if (progress >= 1) {
      request++;
      track?.pause();
      onFinish();
      if (__ENDING_TRACK__) {
        // Reuse the unlocked player and its mute setting. The visual clock stays at 100%.
        track.src = new URL('audio/' + __ENDING_TRACK__, document.baseURI).href;
        track.currentTime = endingTrackStart;
        track.addEventListener('ended', stopMusic, { once: true });
        playTrack(false);
      } else {
        stopMusic();
      }
    }
  }

  function stopMusic() {
    playing = false;
    refreshMusic();
  }

  document.getElementById('show-yes').addEventListener('click', () => {
    question.hidden = invitation.hidden = choices.hidden = true;
    thanks.hidden = false;
  });

  function dodge() {
    const rect = no.getBoundingClientRect();
    const moveRight = rect.left + rect.width / 2 < innerWidth / 2;
    no.classList.add('dodging');
    no.style.left = moveRight ? 'calc(100% - 128px)' : '20px';
    const room = Math.max(0, question.getBoundingClientRect().top - 150);
    no.style.bottom = `calc(100dvh - ${132 + Math.random() * room}px)`;
  }
  no.addEventListener('pointerenter', dodge);
  no.addEventListener('click', dodge);
  window.addEventListener('resize', () => no.classList.remove('dodging'));
  document.addEventListener('visibilitychange', () => {
    if (!playing) return;
    lastTick = performance.now();
    if (document.hidden) {
      request++;
      track?.pause();
    } else if (!blocked) playTrack(false);
  });

  return {
    start,
    tick,
    get duration() { return duration(); },
    get progress() { return Math.min(1, progress); },
  };
}
