(() => {
  const dialog = document.getElementById("calendar-modal");
  if (!dialog) return;

  const closeButton = dialog.querySelector(".calendar-modal__close");
  const image = dialog.querySelector("img");
  const open = () => {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  };
  const close = () => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  };

  let delayElapsed = false;
  const openWhenReady = () => {
    if (delayElapsed && image?.naturalWidth > 0) open();
  };
  window.setTimeout(() => {
    delayElapsed = true;
    openWhenReady();
  }, 10_000);
  image?.addEventListener("load", openWhenReady, { once: true });
  closeButton?.addEventListener("click", close);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
})();

