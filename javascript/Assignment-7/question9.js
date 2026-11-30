// preventDefault() blocks normal submission. Errors are updated as the user corrects fields.
const form = document.getElementById("signupForm");
const success = document.getElementById("submitSuccess");
const fields = [
  { input: document.getElementById("signupName"), error: document.getElementById("signupNameError"),
    valid: value => value.trim().length > 0, message: "Name is required." },
  { input: document.getElementById("signupEmail"), error: document.getElementById("signupEmailError"),
    valid: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), message: "Enter a valid email containing @." },
  { input: document.getElementById("signupPassword"), error: document.getElementById("signupPasswordError"),
    valid: value => value.length >= 6, message: "Password must be at least 6 characters." }
];
function validate(field) {
  const valid = field.valid(field.input.value);
  field.error.textContent = valid ? "" : field.message;
  return valid;
}
fields.forEach(field => field.input.addEventListener("input", () => {
  validate(field); success.textContent = "";
}));
form.addEventListener("submit", event => {
  event.preventDefault();
  const allValid = fields.map(validate).every(Boolean);
  if (allValid) {
    success.textContent = "Form Submitted Successfully";
    form.reset();
    fields.forEach(field => field.error.textContent = "");
  } else success.textContent = "";
});
