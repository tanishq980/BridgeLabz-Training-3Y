$(document).ready(function () {
  // Specific banners we want to hide/show together (1st, 3rd and 5th)
  var target = $("#b1, #b3, #b5");

  $("#hideBtn").click(function () { target.hide(); });          // 1. hide
  $("#showBtn").click(function () { target.show(); });          // 2. show
  $("#slideUp").click(function () { $("#b2").slideUp(); });     // 3. slide up / down
  $("#slideDown").click(function () { $("#b2").slideDown(); });
  $("#fadeOut").click(function () { $("#b4").fadeOut(1000); }); // 4. fade out / in
  $("#fadeIn").click(function () { $("#b4").fadeIn(1000); });

  // 5. Auto rotate every 5 seconds using fadeOut() / fadeIn()
  var rot = $("#rotator .rot");
  var current = 0;
  rot.eq(current).show();
  setInterval(function () {
    rot.eq(current).fadeOut(500, function () {   // fade out current, then...
      current = (current + 1) % rot.length;      // move to next (loop back to 0)
      rot.eq(current).fadeIn(500);               // ...fade in next
    });
  }, 5000);
});
