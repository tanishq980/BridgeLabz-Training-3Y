var BASE = "http://localhost:3004";
var cards = document.getElementById("cards");
var warning = document.getElementById("warning");

// Placeholder skeletons shown while loading
function showSkeletons() {
  cards.innerHTML = "";
  for (var i = 0; i < 3; i++) {
    cards.innerHTML += "<div class='card'><div class='skeleton big'></div><div class='skeleton small'></div></div>";
  }
}

// fetch one endpoint -> returns array, or null if it fails
// .catch() here means one failed API will NOT reject Promise.all
function getList(endpoint) {
  return fetch(BASE + "/" + endpoint)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);  // fetch doesn't reject on 404/500 by itself
      return res.json();
    })
    .catch(function () { return null; });
}

function card(title, data) {
  // data === null means that API failed
  return "<div class='card'><h2>" + (data === null ? "--" : data.length) + "</h2><p>" + title + "</p></div>";
}

showSkeletons();

// Load all 3 APIs simultaneously
Promise.all([getList("users"), getList("orders"), getList("products")])
  .then(function (results) {
    var users = results[0], orders = results[1], products = results[2];
    cards.innerHTML = card("Total Users", users) + card("Total Orders", orders) + card("Total Products", products);
    // If ANY API failed -> show warning but still show the dashboard
    if (users === null || orders === null || products === null) warning.style.display = "block";
  });
