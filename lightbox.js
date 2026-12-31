// Both portfolios use the same viewer. Read the active image when opening a gallery.
function setupLightbox(onOpen = () => {}) {
  const dialog = document.getElementById("lightbox");
  if (typeof dialog.showModal !== "function") return;

  const picture = document.getElementById("lightbox-target");
  const zoom = dialog.querySelector(".lightbox-zoom");
  let opener;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-portfolio-lightbox]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    zoom.setAttribute("aria-pressed", "false");
    picture.style.transformOrigin = "";
    const thumbnail = link.querySelector("img");
    picture.alt = thumbnail.alt;
    picture.src = link.href || thumbnail.src;
    dialog.showModal();
    onOpen();
  });

  function setZoomOrigin(event) {
    const frame = zoom.getBoundingClientRect();
    const x = (event.clientX - frame.left) / frame.width * 100;
    const y = (event.clientY - frame.top) / frame.height * 100;
    picture.style.transformOrigin = x + "% " + y + "%";
  }

  zoom.addEventListener("click", (event) => {
    const enabled = zoom.getAttribute("aria-pressed") === "false";
    if (enabled && event.detail > 0) setZoomOrigin(event);
    else picture.style.transformOrigin = "";
    zoom.setAttribute("aria-pressed", String(enabled));
  });

  zoom.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse" && zoom.getAttribute("aria-pressed") === "true") {
      setZoomOrigin(event);
    }
  });

  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    picture.removeAttribute("src");
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });
}
