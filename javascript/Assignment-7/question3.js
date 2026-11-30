// Validate each step before allowing the user to move forward.
const steps = [...document.querySelectorAll(".step")];
const back = document.getElementById("backButton");
const next = document.getElementById("nextButton");
const controls = document.getElementById("stepControls");
const summary = document.getElementById("formSummary");
const nameField = document.getElementById("fullName");
const emailField = document.getElementById("userEmail");
const passwordField = document.getElementById("userPassword");
let currentStep = 0;
function showStep() {
  steps.forEach((step, index) => step.classList.toggle("active", index === currentStep));
  back.hidden = currentStep === 0;
  next.textContent = currentStep === 2 ? "Finish" : "Next";
}
function validCurrentStep() {
  let valid, error;
  if (currentStep === 0) { valid = !!nameField.value.trim(); error = "nameError"; }
  else if (currentStep === 1) { valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim()); error = "emailError"; }
  else { valid = passwordField.value.length >= 6; error = "passwordError"; }
  document.getElementById(error).textContent = valid ? "" :
    (currentStep === 0 ? "Name is required." : currentStep === 1 ? "Enter a valid email." : "Password must be at least 6 characters.");
  return valid;
}
next.addEventListener("click", () => {
  if (!validCurrentStep()) return;
  if (currentStep < 2) { currentStep++; showStep(); }
  else {
    steps.forEach(step => step.classList.remove("active"));
    summary.hidden = false;
    summary.textContent = `Completed! Name: ${nameField.value.trim()} | Email: ${emailField.value.trim()} | Password: ${"*".repeat(passwordField.value.length)}`;
    controls.hidden = true;
  }
});
back.addEventListener("click", () => { if (currentStep > 0) { currentStep--; showStep(); } });
showStep();
