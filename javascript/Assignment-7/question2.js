// Counter warns at 20 remaining and blocks new characters at 100.
const textArea = document.getElementById("message");
const counter = document.getElementById("counter");
const resetButton = document.getElementById("resetText");
const limit = 100;
function updateCounter() {
  const remaining = limit - textArea.value.length;
  counter.textContent = `${remaining} characters remaining`;
  counter.classList.toggle("warning", remaining <= 20 && remaining > 0);
  counter.classList.toggle("danger", remaining === 0);
}
textArea.addEventListener("keydown", event => {
  const navigationKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "Tab"];
  const typingCharacter = event.key.length === 1 && !event.ctrlKey && !event.metaKey;
  const selectedLength = textArea.selectionEnd - textArea.selectionStart;
  if (typingCharacter && textArea.value.length - selectedLength >= limit && !navigationKeys.includes(event.key)) {
    event.preventDefault();
  }
});
textArea.addEventListener("input", updateCounter);
resetButton.addEventListener("click", () => { textArea.value = ""; updateCounter(); });
updateCounter();
