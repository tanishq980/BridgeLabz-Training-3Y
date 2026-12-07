// jQuery.noConflict(true) was called twice in index.html:
//   $v1 -> jQuery 1.12.4,  $v2 -> jQuery 3.7.1
// Global $ and jQuery are free now, so both versions work together.

$v1(document).ready(function () {
  $v1("#versions").text("Version 1 = " + $v1.fn.jquery + " | Version 2 = " + $v2.fn.jquery);

  // 1. Version 1 -> carousel slider rotation
  var slides = $v1("#carousel .slide");
  var i = 0;
  slides.eq(0).show();
  setInterval(function () {
    slides.eq(i).fadeOut(400, function () {
      i = (i + 1) % slides.length;
      slides.eq(i).fadeIn(400);
    });
  }, 3000);

  // 3. Version 1 -> highlight active widget on click
  $v1(".widget").click(function () {
    $v1(".widget").removeClass("active");
    $v1(this).addClass("active");
  });
});

$v2(function () {
  // 2. Version 2 -> modal popup for notifications
  $v2("#openModal").on("click", function () { $v2("#modal").fadeIn(); });
  $v2("#closeModal").on("click", function () { $v2("#modal").fadeOut(); });

  // 4. Version 2 -> tooltips on hover
  $v2(".widget[data-tip]").on("mouseenter", function () {
    var tip = $v2("<div class='tip'></div>").text($v2(this).data("tip"));
    $v2(this).append(tip);
    tip.css({ top: 5, right: 5 }).fadeIn(150);
  }).on("mouseleave", function () {
    $v2(this).find(".tip").remove();
  });
});
