// Seconds in the 90-second Christmas Tree edit, including the fade on each line.
export const lyrics = [
  [6.35, 13.40, "In this moment I see you"],
  [13.40, 19.05, "It always comes around as I believed"],
  [20.05, 27.05, "When the rain stops you shine on me"],
  [27.05, 33.40, "Your light's the only thing that keeps the cold out"],
  [33.40, 36.85, "Moon in the summer night"],
  [36.85, 40.05, "Whispering of the stars"],
  [40.05, 46.45, "They're singing like Christmas trees for us"],
  [47.25, 49.80, "So, I'll tell you"],
  [49.80, 53.30, "A million tiny things that"],
  [53.30, 56.95, "You have never known"],
  [57.05, 61.05, "It all gets tangled up inside"],
  [61.05, 63.55, "And I'll tell you"],
  [63.55, 66.95, "A million little reasons"],
  [66.95, 70.95, "I'm falling for your eyes"],
  [70.95, 76.30, "I just want to be where you are"],
  [76.30, 79.65, "It's such a strange thing to do"],
  [79.65, 83.25, "Sometimes I don't understand you"],
  [83.25, 87.25, "But it always brings me back"],
  [87.25, 89.95, "To where you are"],
];

export function createLyrics(element) {
  const text = element.querySelector('span');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = null;

  return function render(seconds) {
    const line = seconds == null ? null : lyrics.find(([start, end]) => seconds >= start && seconds < end);
    if (line !== current) {
      current = line;
      element.hidden = !line;
      text.textContent = line?.[2] ?? '';
    }
    if (!line) return;

    // Derive the fades from playback time so pausing or seeking never leaves a stale animation.
    const enter = Math.min(1, (seconds - line[0]) / .5);
    const exit = Math.min(1, (line[1] - seconds) / .4);
    const opacity = Math.min(enter, exit);
    text.style.opacity = opacity * (2 - opacity);
    text.style.transform = reducedMotion.matches ? 'none' : `translateY(${6 * (1 - enter) ** 2}px)`;
  };
}
