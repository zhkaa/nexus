// Forms: native validation, then a JSON POST to data-endpoint when it is set.
(() => {
  document.querySelectorAll("[data-form]").forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector("[type='submit']");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const { endpoint } = form.dataset;

      if (!endpoint) {
        status.textContent = "Demo form: nothing was sent.";
        return;
      }

      submit.disabled = true;
      status.textContent = "Sending…";
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        status.textContent = "Thank you! We will be in touch.";
      } catch {
        status.textContent = "Could not send. Please try again.";
      } finally {
        submit.disabled = false;
      }
    });
  });
})();
