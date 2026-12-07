var API = "http://localhost:3002/employees";
var list = document.getElementById("list");
var errBox = document.getElementById("error");

function showError(msg) {
  errBox.textContent = msg;
  errBox.style.display = "block";
  setTimeout(function () { errBox.style.display = "none"; }, 3000);
}

// Update one row's UI (badge + button text) based on status
function paintRow(row, status) {
  var badge = row.querySelector(".badge");
  badge.textContent = status;
  badge.className = "badge " + status;
  row.querySelector("button").textContent = status === "active" ? "Set Inactive" : "Set Active";
  row.dataset.status = status;
}

function render(employees) {
  list.innerHTML = "";
  employees.forEach(function (emp) {
    var row = document.createElement("div");
    row.className = "row";
    row.innerHTML = "<span><strong></strong><span class='badge'></span></span><button></button>";
    row.querySelector("strong").textContent = emp.name;
    paintRow(row, emp.status);

    row.querySelector("button").addEventListener("click", function () {
      toggle(emp.id, row);
    });
    list.appendChild(row);
  });
}

// GET all employees with XMLHttpRequest
function loadEmployees() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", API);
  xhr.onload = function () {
    if (xhr.status === 200) render(JSON.parse(xhr.responseText));
    else showError("Could not load employees");
  };
  xhr.onerror = function () { showError("Server not reachable"); };
  xhr.send();
}

// PATCH status using XMLHttpRequest
function toggle(id, row) {
  var oldStatus = row.dataset.status;
  var newStatus = oldStatus === "active" ? "inactive" : "active";

  paintRow(row, newStatus);                  // update UI immediately (optimistic)

  var xhr = new XMLHttpRequest();
  xhr.open("PATCH", API + "/" + id);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () {
    if (xhr.status < 200 || xhr.status >= 300) {   // server replied with error
      paintRow(row, oldStatus);                    // revert UI
      showError("Update failed (status " + xhr.status + ")");
    }
  };
  xhr.onerror = function () {                      // network failure
    paintRow(row, oldStatus);                      // revert UI
    showError("Update failed. Please try again.");
  };
  xhr.send(JSON.stringify({ status: newStatus })); // only changed field is sent
}

loadEmployees();
