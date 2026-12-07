(() => {
  const track = document.querySelector(".brand-track");
  if (!track) return;

  const slides = Array.from(track.querySelectorAll(".brand-slide"));
  const previous = document.querySelector(".carousel-control--prev");
  const next = document.querySelector(".carousel-control--next");
  if (slides.length === 0) return;

  const step = () => {
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 14;
    return slides[0].getBoundingClientRect().width + gap;
  };

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    if (previous) previous.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max - 2;
  };

  const move = (direction) => {
    const max = track.scrollWidth - track.clientWidth;
    if (direction > 0 && track.scrollLeft >= max - 2) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && track.scrollLeft <= 2) {
      track.scrollTo({ left: max, behavior: "smooth" });
    } else {
      track.scrollBy({ left: step() * direction, behavior: "smooth" });
    }
  };

  previous?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
  update();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && slides.length > 1) {
    let timer;
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => move(1), 3500);
    };
    const stop = () => window.clearInterval(timer);
    const region = track.closest(".brand-carousel");
    region?.addEventListener("mouseenter", stop);
    region?.addEventListener("mouseleave", start);
    region?.addEventListener("focusin", stop);
    region?.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => {
      document.hidden ? stop() : start();
    });
    start();
  }
})();

