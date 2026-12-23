/**
 * Silent looping clips. The poster shows first; the video is fetched only when it nears the
 * screen, pauses when it leaves, and never starts for people who asked for less motion or data.
 * A [data-clips] block holds the clips and one [data-pause] button that stops them all.
 */
const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || !!saver;

document.querySelectorAll<HTMLElement>('[data-clips]').forEach((box) => {
  const vids = [...box.querySelectorAll<HTMLVideoElement>('video[data-src]')], btn = box.querySelector<HTMLButtonElement>('[data-pause]')!;
  const seen = new Set<HTMLVideoElement>();
  let on = !quiet;
  const play = (v: HTMLVideoElement) => {
    if (!v.src) { v.src = v.dataset.src!; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); }
    v.muted = true;
    v.play().catch(() => {});
  };
  const label = () => { btn.textContent = on ? 'Pause video' : 'Play video'; };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { seen.add(v); if (on) play(v); } else { seen.delete(v); v.pause(); }
  }), { rootMargin: '120px' });
  vids.forEach((v) => io.observe(v));
  btn.hidden = false; label();
  btn.addEventListener('click', () => { on = !on; seen.forEach((v) => (on ? play(v) : v.pause())); label(); });
});
