// Q10: Client-side validation with live invalid-field styling.
$(function () {
  const $name = $("#fullName");
  const $email = $("#email");
  const $password = $("#password");
  function validateField($field, isValid) {
    // .css() applies a red border to invalid fields and clears it when corrected.
    $field.css("border", isValid ? "" : "2px solid #c62828");
    return isValid;
  }
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const nameValid = validateField($name, $name.val().trim().length > 0);
    const emailValid = validateField($email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($email.val().trim()));
    const passwordValid = validateField($password, $password.val().length >= 8);
    if (nameValid && emailValid && passwordValid) {
      $("#formMessage").text("Registration successful!").css("color", "#16803c");
      this.reset();
    } else {
      $("#formMessage").text("Please correct the highlighted fields.").css("color", "#c62828");
    }
  });
  // As the user edits a field, clear its red border once it becomes valid.
  $name.add($email).add($password).on("input", function () {
    const $field = $(this);
    let valid = this.id === "fullName" ? $field.val().trim().length > 0
      : this.id === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($field.val().trim())
      : $field.val().length >= 8;
    validateField($field, valid);
  });
});
