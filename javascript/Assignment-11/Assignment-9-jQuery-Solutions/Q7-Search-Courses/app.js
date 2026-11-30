// Q7: Live filtering with keyup(), CSS highlighting, and result count.
$(function () {
  const $courses = $(".course");
  $("#courseSearch").on("keyup", function () {
    const query = $(this).val().trim().toLowerCase();
    let matchCount = 0;
    $courses.each(function () {
      const originalText = $(this).text();
      const lowerText = originalText.toLowerCase();
      if (!query || lowerText.includes(query)) {
        $(this).show();
        matchCount++;
        // .css() highlights the matched course card; reset when query is empty.
        $(this).css("background-color", query ? "#fff0a8" : "");
      } else {
        $(this).hide();
        $(this).css("background-color", "");
      }
    });
    $("#courseCount").text(`${matchCount} course(s) found`);
  });
  // Empty search shows every course again.
  $("#courseSearch").trigger("keyup");
});
