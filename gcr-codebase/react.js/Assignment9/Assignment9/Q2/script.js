$(document).ready(function () {
  // 4. Attribute selector -> style only products having data-discount
  $(".product[data-discount]").css("background-color", "#fff8ee");

  // 1. Click a product -> highlight its background (toggle)
  // 5. data-stock="false" -> out of stock alert (reads data attribute with .data())
  $(".product").click(function () {
    if ($(this).data("stock") === false) {
      alert($(this).find("h3").text() + " is OUT OF STOCK!");
      return;
    }
    $(this).toggleClass("highlight");
  });

  // 2. Hover -> show extra product details
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // 3. Favorite icon -> toggle "selected" class
  $(".fav").click(function (e) {
    e.stopPropagation(); // don't trigger the product's own click handler
    $(this).toggleClass("selected");
    $(this).html($(this).hasClass("selected") ? "&#9829;" : "&#9825;");
  });
});
