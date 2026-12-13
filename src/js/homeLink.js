// Clic en el logo: avisa al inicio que debe mostrar el preloader (ver Preloader.astro).
document.querySelectorAll("[data-home-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    // Ctrl/Cmd/Shift + clic abre otra pestaña: ahí ya aparece solo.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    try {
      sessionStorage.setItem("show-preloader", "1");
    } catch {
      // Sin almacenamiento, el enlace funciona igual, solo que sin preloader.
    }
  });
});
