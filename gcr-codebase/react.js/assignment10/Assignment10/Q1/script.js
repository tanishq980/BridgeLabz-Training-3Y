// json-server runs on port 3001 for this question
var API = "http://localhost:3001/products";
var timer;   // used for debouncing
var lastReq; // keep last request so old slow responses can be cancelled

function search(term) {
  $("#loader").show();                       // loading indicator ON
  if (lastReq) lastReq.abort();              // cancel older request (avoids wrong results order)

  lastReq = $.ajax({
    url: API,
    method: "GET",
    data: { q: term },                       // becomes ?q=term (json-server full-text search)
    success: function (products) {
      var box = $("#results").empty();
      if (products.length === 0) {           // empty response
        box.text("No products found");
        return;
      }
      $.each(products, function (i, p) {
        var row = $("<div class='item'></div>");
        row.append($("<img>").attr({ src: p.image, width: 60, height: 60 }));
        row.append($("<strong></strong>").text(p.name));
        row.append($("<span></span>").text("Rs. " + p.price));
        box.append(row);
      });
    },
    error: function (xhr, status) {
      if (status !== "abort") $("#results").text("Error loading products");
    },
    complete: function (xhr, status) {
      if (status !== "abort") $("#loader").hide();   // loading indicator OFF
    }
  });
}

$(document).ready(function () {
  search("");                                // show all products on load
  // keyup fires on every key; debounce 300ms so we don't spam the server
  $("#search").on("keyup", function () {
    var term = $.trim($(this).val());
    clearTimeout(timer);
    timer = setTimeout(function () { search(term); }, 300);
  });
});
