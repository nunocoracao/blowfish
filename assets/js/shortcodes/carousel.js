function initCarousel(root) {
  const track = root.querySelector(".carousel-track");
  const slides = Array.from(root.querySelectorAll(".carousel-slide"));
  const controls = root.querySelector(".carousel-controls");
  if (!track || !controls || slides.length < 2) return;

  const dots = Array.from(root.querySelectorAll(".carousel-dot"));
  const toggle = root.querySelector(".carousel-toggle");
  const interval = parseInt(root.dataset.interval, 10) || 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let current = 0;
  let playing = interval > 0 && !reducedMotion.matches;
  let held = false; // paused for now by hover, focus or being off screen
  let visible = false;
  let timer;

  // Offsets are relative to the first slide, so they are negative in RTL pages,
  // which is what scrollLeft expects there.
  const offset = (index) => slides[index].offsetLeft - slides[0].offsetLeft;

  function goTo(index) {
    const target = (index + slides.length) % slides.length;
    track.scrollTo({
      left: offset(target),
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  }

  function update() {
    current = slides.reduce(
      (best, _, i) =>
        Math.abs(offset(i) - track.scrollLeft) < Math.abs(offset(best) - track.scrollLeft)
          ? i
          : best,
      0,
    );
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function schedule() {
    clearInterval(timer);
    if (playing && !held && visible) {
      timer = setInterval(() => goTo(current + 1), interval);
    }
  }

  function setPlaying(value) {
    playing = value;
    root.classList.toggle("carousel-paused", !playing);
    if (toggle) {
      toggle.setAttribute("aria-label", playing ? toggle.dataset.labelPause : toggle.dataset.labelPlay);
    }
    schedule();
  }

  function hold(value) {
    held = value;
    schedule();
  }

  // Choosing a slide by hand stops the autoplay.
  function pick(index) {
    setPlaying(false);
    goTo(index);
  }

  root.querySelector(".carousel-prev").addEventListener("click", () => pick(current - 1));
  root.querySelector(".carousel-next").addEventListener("click", () => pick(current + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => pick(i)));
  toggle?.addEventListener("click", () => {
    const play = !playing;
    // The pointer and the focus are on the button, so they must not hold it.
    held = false;
    setPlaying(play);
  });

  track.addEventListener("keydown", (event) => {
    const forward = getComputedStyle(root).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    pick(current + (event.key === forward ? 1 : -1));
  });

  let frame;
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    },
    { passive: true },
  );
  track.addEventListener("touchstart", () => setPlaying(false), { passive: true });
  track.addEventListener("pointerenter", () => hold(true));
  track.addEventListener("focusin", () => hold(true));
  root.addEventListener("pointerleave", () => hold(false));
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) hold(false);
  });

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    },
    { threshold: 0.5 },
  ).observe(root);

  controls.hidden = false;
  update();
  setPlaying(playing);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".carousel").forEach(initCarousel);
});
