(() => {
  const os = matchMedia("(prefers-color-scheme: light)");
  let manual = false;
  try {
    const key = localStorage.getItem("portfolio-theme");
    if (key === "day" || key === "night") {
      manual = true;
      document.documentElement.classList.toggle("day", key === "day");
    }
  } catch {}
  function sync() {
    if (!manual) {
      document.documentElement.classList.toggle("day", os.matches);
      window.dispatchEvent(new Event("themechange"));
    }
  }
  sync();
  os.addEventListener("change", sync);
  window.addEventListener("manualtheme", () => (manual = true));
  try {
    if (sessionStorage.getItem("quiet") === "yes")
      document.documentElement.classList.add("paused");
  } catch {}
})();
