// Q2: Product click highlight, favorite toggle, and stock alert.
$(function () {
  $(".product").on("click", function (event) {
    // Ignore clicks on the favorite button so it only toggles the favorite state.
    if ($(event.target).closest(".favorite").length) return;
    $(this).toggleClass("selected");
    if ($(this).attr("data-stock") === "no") alert("This product is currently out of stock.");
  });
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).closest(".product").toggleClass("selected");
    $(this).text($(this).closest(".product").hasClass("selected") ? "♥ Favorited" : "♡ Favorite");
  });
  // Hover details are revealed by the CSS .product:hover selector.
  // Discounted items are styled with the CSS attribute selector [data-discount="true"].
});
