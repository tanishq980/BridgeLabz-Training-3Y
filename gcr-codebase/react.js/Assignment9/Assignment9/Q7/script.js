$(document).ready(function () {
  // keep original text so we can reset highlighting later
  $(".course").each(function () { $(this).data("orig", $(this).text()); });

  function showCount(n) { $("#count").text("Matched courses: " + n); }
  showCount($(".course").length);

  // 1. Real-time filtering using .keyup()
  $("#search").keyup(function () {
    var term = $.trim($(this).val()).toLowerCase();
    var matched = 0;

    $(".course").each(function () {
      var orig = $(this).data("orig");
      var idx = orig.toLowerCase().indexOf(term);

      if (term === "" || idx !== -1) {
        $(this).show();                       // 3. show matching, hide the rest
        matched++;
        if (term !== "") {
          // 2. wrap matched part in a span and style it with .css()
          var before = orig.substring(0, idx);
          var hit = orig.substring(idx, idx + term.length);
          var after = orig.substring(idx + term.length);
          $(this).empty().append(document.createTextNode(before))
            .append($("<span></span>").text(hit).css({ "background-color": "yellow", "font-weight": "bold" }))
            .append(document.createTextNode(after));
        } else { $(this).text(orig); }
      } else {
        $(this).hide();
      }
    });
    showCount(matched);                       // 4. dynamic count
  });

  // 5. Clear -> reset everything
  $("#clear").click(function () {
    $("#search").val("");
    $(".course").each(function () { $(this).text($(this).data("orig")).show(); });
    showCount($(".course").length);
  });
});
