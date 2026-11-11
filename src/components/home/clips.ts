// Plays framed editor recordings once they are on screen; respects prefers-reduced-motion.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function start(video: HTMLVideoElement) {
  if (reduce.matches) return;
  if (video.preload === 'none') video.preload = 'auto';
  video.play().catch(() => {});
}

const videos = document.querySelectorAll<HTMLVideoElement>('video[data-clip]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) start(v);
        else v.pause();
      }
    },
    { rootMargin: '200px 0px' },
  );
  videos.forEach((v) => io.observe(v));
} else {
  videos.forEach(start);
}
