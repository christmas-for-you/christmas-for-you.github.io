import { createLyrics } from './lyrics.js';

// One clock drives both the camera and the stage cues. If audio is blocked,
// keep the show moving and seek to the current position on the next tap.
export function createShowViewer({ cues, onFinish }) {
  const viewer = document.getElementById('show-viewer');
  const music = document.getElementById('show-music');
  const fullscreen = document.getElementById('show-fullscreen');
  const ending = document.getElementById('show-ending');
  const replay = document.getElementById('show-replay');
  const renderLyrics = createLyrics(document.getElementById('show-lyrics'));
  const track = __SHOW_TRACK__ ? new Audio() : null;
  let playing = false;
  let progress = 0;
  let nextCue = 0;
  let lastTick = 0;
  let blocked = false;
  let stalled = 0;
  let request = 0;

  function refreshMusic() {
    music.hidden = !playing || !track || Boolean(track.error);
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
    if (!track || track.error) return;
    const id = ++request;
    stalled = 0;
    blocked = false;
    if (seek && track.readyState) track.currentTime = progress * duration();
    track.play().catch(() => {
      if (id === request) useSilentClock();
    });
    refreshMusic();
  }

  if (track) {
    track.preload = 'auto';
    track.addEventListener('error', useSilentClock);
    track.src = new URL('audio/' + __SHOW_TRACK__, document.baseURI).href;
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
    ending.hidden = replay.hidden = true;
    renderLyrics(null);
    playing = true;
    nextCue = 0;
    progress = 0;
    lastTick = performance.now();
    playTrack();
    refreshMusic();
    tick(lastTick);
  }

  function tick(now) {
    if (!playing || document.hidden) return;
    const dt = Math.max(0, now - lastTick) / 1000;
    lastTick = now;
    if (track && !blocked && !track.error) {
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
    const hasAudio = track && !blocked && !track.error;
    // The final two lines run past the old 95% greeting cue.
    ending.hidden = progress < (hasAudio ? 1 : .95);
    renderLyrics(hasAudio && ending.hidden ? track.currentTime : null);
    if (progress >= 1) {
      playing = false;
      request++;
      track?.pause();
      refreshMusic();
      replay.hidden = false;
      onFinish();
    }
  }

  replay.addEventListener('click', start);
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
