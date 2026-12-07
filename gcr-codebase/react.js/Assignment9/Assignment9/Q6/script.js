$(document).ready(function () {

  // 5. Success message dynamically inserted into the DOM
  function showMessage(text) {
    var msg = $("<div class='msg'></div>").text(text);
    $("#messages").prepend(msg);
    setTimeout(function () { msg.fadeOut(400, function () { $(this).remove(); }); }, 2500);
  }

  // Notifications are ON if at least one topic is subscribed
  function updateNotifications() {
    $("#notifStatus").text($("#topicList li.subscribed").length ? "ON" : "OFF");
  }

  // 1. Subscribe handler -> enable notifications
  function subscribe() {
    var li = $(this).closest("li");
    li.addClass("subscribed").find(".status").text("subscribed");
    updateNotifications();
    showMessage("Subscribed to " + li.data("topic"));
  }

  // 2. Unsubscribe handler -> disable notifications
  function unsubscribe() {
    var li = $(this).closest("li");
    li.removeClass("subscribed").find(".status").text("not subscribed");
    updateNotifications();
    showMessage("Unsubscribed from " + li.data("topic"));
  }

  // 4. Remove -> detach click events with .off(), then delete the topic
  function removeTopic() {
    var li = $(this).closest("li");
    li.find("button").off("click");   // .off() detaches all click handlers
    showMessage("Removed " + li.data("topic"));
    li.fadeOut(300, function () { $(this).remove(); updateNotifications(); });
  }

  // Attach handlers with .on() for existing topics
  $(".sub").on("click", subscribe);
  $(".unsub").on("click", unsubscribe);
  $(".remove").on("click", removeTopic);

  // 3. Dynamically add a new topic and attach .on() click events to its buttons
  $("#addTopic").click(function () {
    var name = $.trim($("#newTopic").val());
    if (!name) { alert("Enter a topic name"); return; }
    var li = $("<li><b></b><span class='status'>not subscribed</span>" +
      "<button class='sub'>Subscribe</button><button class='unsub'>Unsubscribe</button>" +
      "<button class='remove'>Remove</button></li>").attr("data-topic", name);
    li.find("b").text(name);
    li.find(".sub").on("click", subscribe);
    li.find(".unsub").on("click", unsubscribe);
    li.find(".remove").on("click", removeTopic);
    $("#topicList").append(li);
    $("#newTopic").val("");
    showMessage("Topic added: " + name);
  });
});
