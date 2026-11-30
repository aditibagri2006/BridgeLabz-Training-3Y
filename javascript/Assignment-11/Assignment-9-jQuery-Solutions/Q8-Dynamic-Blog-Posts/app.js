// Q8: Append, prepend, remove, place tags with before()/after(), and keyword highlight.
$(function () {
  let postNumber = 5;
  $("#addPost").on("click", function () {
    postNumber++;
    const $post = $("<article>").addClass("post")
      .append($("<h2>").text(`New Blog Post ${postNumber}`))
      .append($("<p>").text("This is a newly added draft post."));
    $("#posts").append($post);
  });
  $("#featuredPost").on("click", function () {
    const $featured = $("<article>").addClass("post")
      .append($("<h2>").text("Featured: The Future of Web Development"))
      .append($("<p>").text("A featured article placed at the top of the list."));
    $("#posts").prepend($featured);
  });
  $("#removeLast").on("click", function () { $("#posts").children(".post").last().remove(); });
  // Add tag elements before and after the first post to demonstrate both methods.
  const $firstPost = $("#posts .post").first();
  $firstPost.before($("<p>").addClass("blog-tag").text("Editor's Pick"));
  $firstPost.after($("<p>").addClass("blog-tag").text("5 min read"));
  function highlightKeywords() {
    $("#posts .post").each(function () {
      const text = $(this).text().toLowerCase();
      $(this).toggleClass("highlight", ["javascript", "api", "accessibility"].some(word => text.includes(word)));
    });
  }
  $("#posts").on("DOMNodeInserted DOMNodeRemoved", highlightKeywords);
  $("#addPost, #featuredPost, #removeLast").on("click", highlightKeywords);
  highlightKeywords();
});
