// Countdown to the ISO date stored in data-deadline.
(() => {
  const MINUTE = 60_000;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;

  document.querySelectorAll("[data-deadline]").forEach((root) => {
    const deadline = Date.parse(root.dataset.deadline);
    if (Number.isNaN(deadline)) return;

    const set = (name, value) => {
      root.querySelector(`[data-${name}]`).textContent = String(value).padStart(2, "0");
    };

    const update = () => {
      const left = Math.max(0, deadline - Date.now());
      set("days", Math.floor(left / DAY));
      set("hours", Math.floor((left % DAY) / HOUR));
      set("minutes", Math.floor((left % HOUR) / MINUTE));
      if (left === 0) clearInterval(timer);
    };

    const timer = setInterval(update, 1000);
    update();
  });
})();
