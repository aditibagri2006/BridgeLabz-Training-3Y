// Q3: jQuery AJAX query parameters and PATCH completed status.
const API_URL = "http://localhost:3003/tasks";

function loadTasks() {
  const selectedFilter = $("#taskFilter").val();
  const query = {};
  if (["low", "medium", "high"].includes(selectedFilter)) query.priority = selectedFilter;
  if (selectedFilter === "completed") query.completed = true;

  $("#taskMessage").text("Loading tasks...");
  $.ajax({ url: API_URL, method: "GET", data: query, dataType: "json" })
    .done(tasks => {
      $("#taskList").empty();
      $("#taskMessage").text(tasks.length ? "" : "No tasks found.");
      tasks.forEach(task => {
        const item = $("<li>");
        const checkbox = $("<input>", { type: "checkbox", checked: task.completed });
        checkbox.on("change", function () {
          const newCompleted = this.checked;
          // PATCH only the changed field. Revert the checkbox if the request fails.
          $.ajax({
            url: `${API_URL}/${task.id}`, method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: newCompleted })
          }).fail(() => {
            checkbox.prop("checked", !newCompleted);
            $("#taskMessage").text("Could not update task. Please try again.");
          });
        });
        item.append(checkbox, document.createTextNode(` ${task.title} `));
        item.append($("<small>").text(`(${task.priority} priority)`));
        $("#taskList").append(item);
      });
    })
    .fail(() => $("#taskMessage").text("Failed to load tasks."));
}
$("#taskFilter").on("change", loadTasks);
loadTasks();
