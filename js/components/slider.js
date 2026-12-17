// Testimonials slider: JS only sets positions, CSS does the layout and animation.
(() => {
  document.querySelectorAll("[data-slider]").forEach((root) => {
    const track = root.querySelector("[data-slider-track]");
    const slides = [...track.children];
    const prev = root.querySelector("[data-slider-prev]");
    const next = root.querySelector("[data-slider-next]");
    const last = slides.length - 1;
    let active = Number(track.dataset.start) || 0;

    const render = () => {
      track.classList.toggle("slider--shifted", active > 0);
      slides.forEach((slide, index) => {
        const offset = index - active;
        slide.dataset.offset = Math.max(-2, Math.min(2, offset));
        slide.setAttribute("aria-hidden", String(offset < 0));
      });
      prev.disabled = active === 0;
      next.disabled = active === last;
    };

    const go = (index) => {
      active = Math.max(0, Math.min(last, index));
      render();
    };

    prev.addEventListener("click", () => go(active - 1));
    next.addEventListener("click", () => go(active + 1));

    // Touch swipe
    let startX = null;
    track.addEventListener("touchstart", (event) => {
      startX = event.touches[0].clientX;
    }, { passive: true });
    track.addEventListener("touchend", (event) => {
      if (startX === null) return;
      const delta = event.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 50) go(active - Math.sign(delta));
      startX = null;
    });

    render();
  });
})();
