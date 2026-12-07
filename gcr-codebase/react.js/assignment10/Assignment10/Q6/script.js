var API = "http://localhost:3006/users";
var msg = document.getElementById("msg");

function show(text, ok) {
  msg.textContent = text;
  msg.className = ok ? "ok" : "bad";
  msg.style.display = "block";
}

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var user = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    password: document.getElementById("password").value
  };

  // Step 1: GET /users?email=... to check duplicate
  axios.get(API, { params: { email: user.email } })
    .then(function (res) {
      if (res.data.length > 0) {
        show("Email already registered.", false);
        return null;                           // stop here, no POST
      }
      // Step 2: email is new -> POST
      return axios.post(API, user).then(function () {
        show("Registration successful!", true);
        document.getElementById("form").reset();
      });
    })
    .catch(function () { show("Something went wrong. Is the server running?", false); });
});
