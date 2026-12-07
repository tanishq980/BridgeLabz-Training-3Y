var API = "http://localhost:3003/tasks";

// Build query params from dropdown value
function getParams() {
  var f = $("#filter").val();
  if (f === "completed") return { completed: true };   // ?completed=true
  if (f === "all") return {};                          // no filter
  return { priority: f };                              // ?priority=low/medium/high
}

// GET /tasks (with query params) and render list
function loadTasks() {
  $.ajax({
    url: API, method: "GET", data: getParams(),
    success: function (tasks) {
      var ul = $("#tasks").empty();
      if (tasks.length === 0) { ul.append("<li>No tasks found</li>"); return; }
      $.each(tasks, function (i, t) {
        var li = $("<li></li>").toggleClass("done", t.completed);
        var cb = $("<input type='checkbox'>").prop("checked", t.completed);
        // checkbox click -> PATCH completed
        cb.on("change", function () { toggleTask(t.id, cb.is(":checked")); });
        li.append(cb, " ",
          $("<span class='title'></span>").text(t.title),
          $("<span class='pr'></span>").text(t.priority));
        ul.append(li);
      });
    },
    error: function () { $("#tasks").html("<li>Error loading tasks</li>"); }
  });
}

// PATCH only the completed field
function toggleTask(id, value) {
  $.ajax({
    url: API + "/" + id, method: "PATCH",
    contentType: "application/json",
    data: JSON.stringify({ completed: value }),
    success: loadTasks,                       // reload so filter stays correct
    error: function () { alert("Update failed"); loadTasks(); }
  });
}

$(document).ready(function () {
  loadTasks();
  $("#filter").on("change", loadTasks);       // reload list on dropdown change
});
