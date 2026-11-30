// Q4: Banner controls demonstrate hide/show, slide, fade, and timed rotation.
$(function () {
  const $banners = $(".banner");
  $("#hideBanners").on("click", () => $banners.hide());
  $("#showBanners").on("click", () => $banners.show());
  $("#slideUp").on("click", () => $banners.slideUp());
  $("#slideDown").on("click", () => $banners.slideDown());
  $("#fadeOut").on("click", () => $banners.fadeOut());
  $("#fadeIn").on("click", () => $banners.fadeIn());

  // Rotate one banner at a time every five seconds using fadeOut/fadeIn.
  let currentIndex = 0;
  $banners.hide().eq(currentIndex).show();
  setInterval(function () {
    const nextIndex = (currentIndex + 1) % $banners.length;
    $banners.eq(currentIndex).fadeOut(400, function () {
      $banners.eq(nextIndex).fadeIn(400);
    });
    currentIndex = nextIndex;
  }, 5000);
});
