// Q9: The HTML isolates jQuery 3.7.1 and 2.2.4 with noConflict(true).
// Version 1 handles carousel rotation and active widget highlighting.
(function ($v1, $v2) {
  $v1(function () {
    const $slides = $v1("#carousel .widget");
    let activeIndex = 0;
    $slides.hide().eq(activeIndex).show().addClass("highlight");

    setInterval(function () {
      $slides.eq(activeIndex).removeClass("highlight").fadeOut(250);
      activeIndex = (activeIndex + 1) % $slides.length;
      $slides.eq(activeIndex).fadeIn(250).addClass("highlight");
    }, 2000);

    $slides.on("click", function () {
      $slides.removeClass("highlight");
      $v1(this).addClass("highlight");
    });
  });

  // Version 2 handles the notification modal and hover tooltip.
  $v2(function () {
    $v2("#notify").on("click", function () {
      $v2("#notificationModal").addClass("open");
    });
    $v2("#closeModal").on("click", function () {
      $v2("#notificationModal").removeClass("open");
    });
    $v2("#notificationModal").on("click", function (event) {
      if (event.target === this) $v2(this).removeClass("open");
    });

    $v2(".tooltip-target").on("mouseenter", function () {
      const tooltipText = $v2(this).attr("title");
      $v2(this).data("original-title", tooltipText).removeAttr("title");
      $v2("<span>").addClass("tooltip").text(tooltipText).appendTo(this).fadeIn(100);
    }).on("mouseleave", function () {
      $v2(this).find(".tooltip").remove();
      $v2(this).attr("title", $v2(this).data("original-title"));
    });
  });
})(window.jQueryV1, window.jQueryV2);
