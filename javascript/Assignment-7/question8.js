// The document click listener uses capture=true to close the menu on outside clicks.
const dropdown = document.getElementById("customDropdown");
const toggle = document.getElementById("dropdownToggle");
const options = document.getElementById("dropdownOptions");
function closeMenu() { options.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
toggle.addEventListener("click", () => {
  const open = !options.classList.contains("open");
  options.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
});
options.addEventListener("click", event => {
  const option = event.target.closest("button[data-value]");
  if (!option) return;
  toggle.textContent = `${option.dataset.value} ▾`;
  closeMenu();
});
document.addEventListener("click", event => {
  if (!dropdown.contains(event.target)) closeMenu();
}, true);
