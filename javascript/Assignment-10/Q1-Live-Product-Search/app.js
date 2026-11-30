// Q1: jQuery AJAX live search. JSON Server's q parameter searches text fields.
const API_URL = "http://localhost:3001/products";
let activeRequest = null;
$("#searchInput").on("input", function () {
  const searchValue = $(this).val().trim();
  $("#loading").prop("hidden", false);
  $("#results").empty();
  if (activeRequest) activeRequest.abort();

  activeRequest = $.ajax({
    url: API_URL,
    method: "GET",
    data: { q: searchValue },
    dataType: "json"
  }).done(function (products) {
    $("#loading").prop("hidden", true);
    $("#results").empty();
    if (!products.length) {
      $("#results").text("No products found");
      return;
    }
    products.forEach(product => {
      const card = $("<article>").addClass("product-card");
      $("<img>").attr({ src: product.image, alt: product.name }).appendTo(card);
      $("<h3>").text(product.name).appendTo(card);
      $("<p>").text(`$${Number(product.price).toFixed(2)}`).appendTo(card);
      $("#results").append(card);
    });
  }).fail(function (xhr, status) {
    if (status !== "abort") $("#results").text("Could not load products. Check JSON Server.");
  }).always(function () {
    $("#loading").prop("hidden", true);
  });
});
// Load all products initially.
$("#searchInput").trigger("input");
