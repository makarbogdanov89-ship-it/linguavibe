// theme.js

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);

  const button = document.getElementById("theme-toggle");
  if (button) {
    button.textContent = isLight ? "🌙" : "☀️";
  }
}

function toggleTheme() {
  const isLight = !document.body.classList.contains("light-theme");
  const theme = isLight ? "light" : "dark";

  applyTheme(theme);
  localStorage.setItem("linguavibe_theme", theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem("linguavibe_theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
    return;
  }

  const systemPrefersLight =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;

  applyTheme(systemPrefersLight ? "light" : "dark");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTheme);
} else {
  initTheme();
}