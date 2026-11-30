// setAttribute() applies both the theme class and custom data-theme attribute.
const themeStatus = document.getElementById("themeStatus");
document.querySelectorAll("[data-theme-choice]").forEach(button => {
  button.addEventListener("click", () => {
    const theme = button.dataset.themeChoice;
    document.body.setAttribute("class", `theme-${theme}`);
    document.body.setAttribute("data-theme", theme);
    themeStatus.textContent = `Current theme: ${theme[0].toUpperCase()}${theme.slice(1)}`;
  });
});
document.body.setAttribute("class", "theme-light");
document.body.setAttribute("data-theme", "light");
themeStatus.textContent = "Current theme: Light";
