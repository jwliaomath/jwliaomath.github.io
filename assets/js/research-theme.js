(() => {
  // Share the theme preference with the existing al-folio pages.
  const storageKey = "theme";
  const prefersDark = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let savedTheme;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // Follow the system preference if the browser blocks storage.
  }

  let choice = savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
  const currentTheme = () => choice ?? (prefersDark.matches ? "dark" : "light");
  root.dataset.theme = currentTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    function render() {
      const theme = currentTheme();
      root.dataset.theme = theme;
      toggle?.setAttribute("aria-pressed", String(theme === "dark"));
    }

    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener("click", () => {
        choice = currentTheme() === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(storageKey, choice);
        } catch {
          // Keep the current page usable without persistent storage.
        }
        render();
      });
    }

    prefersDark.addEventListener("change", render);
    render();
  });
})();
