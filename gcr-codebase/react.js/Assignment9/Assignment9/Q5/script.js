$(document).ready(function () {
  // 1. Click a manager -> highlight all direct reports (matched by data-manager)
  $(".manager").click(function () {
    var id = $(this).data("id");
    $(".team li").removeClass("hl sib");
    $(".employee[data-manager='" + id + "']").addClass("hl");
  });

  // 2. Hover on a name -> show contact info using .next()
  $(".name").hover(
    function () { $(this).next(".contact").show(); },
    function () { $(this).next(".contact").hide(); }
  );

  // 3. Click a department -> change background of all members using .children()
  $(".dept-title").click(function () {
    // .siblings(".team") = the <ul>; its .children() = all <li> members
    $(this).siblings(".team").children().css("background-color", "#d6eaff");
  });

  // 4. Random employee -> highlight its siblings
  $("#randomBtn").click(function () {
    $(".team li").removeClass("hl sib");
    var emps = $(".employee");
    var pick = emps.eq(Math.floor(Math.random() * emps.length));
    pick.addClass("hl");
    pick.siblings().addClass("sib");
    alert("Selected: " + pick.find(".name").text());
  });

  // 5. Collapse/expand team using .parent() and .find()
  $(".toggle-team").click(function () {
    $(this).parent().find(".team").slideToggle();
  });
});
