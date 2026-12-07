$(document).ready(function () {
  // 1. Click question -> toggle its answer
  $(".question").click(function () {
    $(this).next(".answer").slideToggle();
  });

  // 2. Hover -> change question colour (toggle a class)
  $(".question").hover(
    function () { $(this).addClass("hovered"); },
    function () { $(this).removeClass("hovered"); }
  );

  // 3. Double-click question -> collapse ALL answers
  $(".question").dblclick(function () {
    $(".answer").slideUp();
  });

  // 4. Focus on input -> highlight the parent FAQ item
  $(".answer input").focus(function () {
    $(this).closest(".faq-item").addClass("focused");
  });

  // 5. Blur -> reset background colour
  $(".answer input").blur(function () {
    $(this).closest(".faq-item").removeClass("focused").css("background-color", "");
  });
});
