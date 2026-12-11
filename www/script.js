const button = document.querySelector("#theme");
button.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  button.setAttribute("aria-pressed", String(dark));
  button.textContent = dark ? "Light theme" : "Dark theme";
});
