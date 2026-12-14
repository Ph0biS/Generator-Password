import type { ThemeName } from "./types";
const root = document.documentElement;
const themeButtons = document.querySelectorAll<HTMLButtonElement>(".theme-key");
if (themeButtons.length !== 3) throw new Error("Кнопки не инициализированы");
const applyTheme = (theme: ThemeName): void => {
  root.dataset.theme = theme;
  themeButtons.forEach((button) => {
    const isActive = button.dataset.themeOption === theme;
    button.setAttribute("aria-pressed", String(isActive));
  });
  localStorage.setItem("defpass-theme", theme);
};
const isThemeName = (value: string | undefined|null): value is ThemeName => {
  return value === "industrial" || value === "retro" || value === "graphite";
};
themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.themeOption;
    if (!isThemeName(theme)) return;
    applyTheme(theme);
  });
});
const savedTheme = localStorage.getItem("defpass-theme");
if(isThemeName(savedTheme))applyTheme(savedTheme);
else applyTheme("industrial");