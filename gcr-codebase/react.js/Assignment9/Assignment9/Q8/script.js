$(document).ready(function () {
  var counter = 5;

  function makePost(title, featured) {
    var p = $("<article class='post'><h3></h3><p></p></article>");
    p.find("h3").text(title);
    p.find("p").text("This is the content of " + title + ".");
    if (featured) p.addClass("featured");
    return p;
  }

  // 1. Add new post at the end -> .append()
  $("#addPost").click(function () {
    counter++;
    $("#posts").append(makePost("New Post #" + counter, false));
  });

  // 2. Featured post at the top -> .prepend()
  $("#addFeatured").click(function () {
    counter++;
    $("#posts").prepend(makePost("Featured Post #" + counter, true));
  });

  // 3. Remove last post
  $("#removeLast").click(function () { $("#posts .post:last").remove(); });

  // 4. Tags: .before() puts tag before the title, .after() puts it after the paragraph
  function tagText() { return $.trim($("#tagText").val()) || "tag"; }
  $("#tagBefore").click(function () {
    $("#posts .post:last h3").before($("<span class='tag'></span>").text(tagText()));
  });
  $("#tagAfter").click(function () {
    $("#posts .post:last p").after($("<span class='tag'></span>").text(tagText()));
  });

  // 5. Highlight posts containing keyword (case-insensitive)
  $("#highlightBtn").click(function () {
    var k = $.trim($("#keyword").val()).toLowerCase();
    $(".post").css("background-color", "#fff");   // reset first
    if (!k) return;
    $(".post").filter(function () {
      return $(this).text().toLowerCase().indexOf(k) !== -1;
    }).css("background-color", "#fff3b0");
  });
});
