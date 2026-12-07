(() => {
  const buttons = document.querySelectorAll(".accordion");

  buttons.forEach((button, index) => {
    const panel = button.nextElementSibling;
    if (!panel?.classList.contains("panel")) return;

    if (!panel.id) panel.id = `servicio-panel-${index + 1}`;
    button.type = "button";
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-expanded", "false");
    panel.style.maxHeight = "0px";

    button.addEventListener("click", () => {
      const opening = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(opening));
      button.classList.toggle("active", opening);
      panel.style.maxHeight = opening ? `${panel.scrollHeight}px` : "0px";
    });
  });

  window.addEventListener("resize", () => {
    buttons.forEach((button) => {
      if (button.getAttribute("aria-expanded") === "true") {
        const panel = button.nextElementSibling;
        if (panel?.classList.contains("panel")) panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
})();

