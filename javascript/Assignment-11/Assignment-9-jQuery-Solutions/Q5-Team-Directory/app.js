// Q5: Demonstrate jQuery traversal methods: next(), children(), parent(), find().
$(function () {
  $(".manager").on("click", function () {
    // Direct reports are sibling .report elements in the same department grid.
    $(this).siblings(".report").toggleClass("highlight");
  });
  $(".employee").on("mouseenter", function () {
    // .next() selects the contact paragraph immediately after the employee heading.
    $(this).find("h3").next(".contact").stop(true, true).slideDown(150);
  }).on("mouseleave", function () {
    $(this).find("h3").next(".contact").stop(true, true).slideUp(150);
  });
  $(".department").on("click", function () {
    // .children() targets the department's direct member container.
    $(this).next(".team-grid").children(".employee").css("background-color", "#eaf2ff");
  });
  $("#randomEmployee").on("click", function () {
    const $employees = $(".employee");
    const index = Math.floor(Math.random() * $employees.length);
    const $chosen = $employees.eq(index);
    $employees.removeClass("highlight");
    $chosen.siblings(".employee").addClass("highlight");
  });
  $("#collapseTeam").on("click", function () {
    // .parent() reaches the panel; .find() selects all employee cards inside it.
    const $team = $(this).parent().find(".employee");
    $team.slideToggle();
  });
});
