$(document).ready(function () {
  var visitor = "Tanishq"; // personalised name

  // 1. On page load -> greeting based on time of day
  var hour = new Date().getHours();
  var greet = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
  $("#greeting").text(greet + ", " + visitor + "!");

  // 2. Button -> change text to a random motivational quote
  var quotes = [
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Success doesn't just find you. You have to go out and get it.",
    "Don't stop when you're tired. Stop when you're done."
  ];
  $("#changeBtn").click(function () {
    $("#greeting").text(quotes[Math.floor(Math.random() * quotes.length)]);
  });

  // 3. Toggle visibility of welcome message
  $("#toggleBtn").click(function () { $("#welcome").toggle(); });

  // 4. Alert when greeting is clicked
  $("#greeting").click(function () { alert("You clicked: " + $(this).text()); });
});
