const year = document.querySelector('[data-year]');
year.textContent = ` ${new Date().getFullYear()}`;

const video = document.querySelector('.hero-media video');
const toggle = document.querySelector('.video-toggle');
if (video && toggle) {
  function updateToggle() {
    toggle.textContent = video.paused ? 'Abspielen' : 'Pause';
    toggle.setAttribute('aria-label', video.paused ? 'Video abspielen' : 'Video pausieren');
  }

  function playVideo() {
    if (!video.src) video.src = video.dataset.src;
    video.play().catch(updateToggle);
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (video.paused) playVideo();
    else video.pause();
  });
  video.addEventListener('play', updateToggle);
  video.addEventListener('pause', updateToggle);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches) playVideo();
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) video.pause();
  });
}

const thinkingSpace = document.querySelector('.thinking-space');
if (thinkingSpace && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      thinkingSpace.classList.add('is-in-view');
      observer.disconnect();
    }
  }, { threshold: 0.15 });
  observer.observe(thinkingSpace);
}
