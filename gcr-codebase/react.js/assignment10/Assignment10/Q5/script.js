var API = "http://localhost:3005/timetable";
var select = document.getElementById("day");
var output = document.getElementById("output");

function loadDay() {
  var day = select.value;
  output.textContent = "Loading...";

  // GET /timetable?day=Monday
  fetch(API + "?day=" + encodeURIComponent(day))
    .then(function (res) {
      if (!res.ok) throw new Error("Bad response");
      return res.json();
    })
    .then(function (classes) {
      if (classes.length === 0) {              // empty array -> no classes
        output.textContent = "No classes today.";
        return;
      }
      // Build table rows dynamically
      var table = document.createElement("table");
      table.innerHTML = "<tr><th>Subject</th><th>Faculty</th><th>Time</th></tr>";
      classes.forEach(function (c) {
        var tr = document.createElement("tr");
        [c.subject, c.faculty, c.time].forEach(function (text) {
          var td = document.createElement("td");
          td.textContent = text;
          tr.appendChild(td);
        });
        table.appendChild(tr);
      });
      output.innerHTML = "";
      output.appendChild(table);
    })
    .catch(function () { output.textContent = "Could not load timetable."; });
}

select.addEventListener("change", loadDay);    // fetch on every dropdown change
loadDay();                                     // load first day on page open
