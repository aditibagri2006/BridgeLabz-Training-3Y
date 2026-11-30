// Q3: FAQ answers toggle; double-click collapses all answers.
$(function () {
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").stop(true, true).slideToggle();
  });
  $(".faq-question").on("dblclick", function () {
    $(".faq-answer").stop(true, true).slideUp();
  });
  $(".faq-answer input").on("focus", function () {
    // Move to the parent FAQ item and highlight its question.
    $(this).closest(".faq-item").find(".faq-question").css("background-color", "#fff0a8");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background-color", "");
  });
  // Hover color change is provided by the .faq-question:hover CSS rule.
});
