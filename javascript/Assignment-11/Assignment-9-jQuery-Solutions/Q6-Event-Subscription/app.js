// Q6: .on() attaches handlers to each topic; .off() detaches them before removal.
$(function () {
  const $topics = $("#topics");

  function showMessage(text) {
    $("#subscriptionMessage").stop(true, true).text(text).hide().fadeIn();
  }

  function bindTopicEvents($topic) {
    $topic.find(".subscribe").on("click", function () {
      $topic.attr("data-subscribed", "true");
      showMessage("Subscription enabled. Notifications are on.");
    });
    $topic.find(".unsubscribe").on("click", function () {
      $topic.attr("data-subscribed", "false");
      showMessage("Subscription disabled. Notifications are off.");
    });
    $topic.find(".remove").on("click", function () {
      // Detach this topic's direct click handlers, then remove its DOM element.
      $topic.find("button").off("click");
      $topic.remove();
      showMessage("Subscription topic removed.");
    });
  }

  // Attach handlers to the five initial topic items.
  $topics.children(".topic").each(function () {
    bindTopicEvents($(this));
  });

  $("#addTopic").on("click", function () {
    const topicName = $("#newTopic").val().trim();
    if (!topicName) {
      showMessage("Enter a topic name first.");
      return;
    }
    const $topic = $("<article>").addClass("topic").attr("data-subscribed", "false");
    $("<span>").text(topicName).appendTo($topic);
    $("<button>").addClass("subscribe").text("Subscribe").appendTo($topic);
    $("<button>").addClass("unsubscribe").text("Unsubscribe").appendTo($topic);
    $("<button>").addClass("remove").text("Remove").appendTo($topic);

    // Newly created elements receive the same .on() click handlers.
    bindTopicEvents($topic);
    $topics.append($topic);
    $("#newTopic").val("");
    showMessage("New subscription topic added.");
  });
});
