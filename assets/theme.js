try {
  if (localStorage.getItem("portfolio-theme") === "day")
    document.documentElement.classList.add("day");
  if (sessionStorage.getItem("quiet") === "yes")
    document.documentElement.classList.add("paused");
} catch {}
