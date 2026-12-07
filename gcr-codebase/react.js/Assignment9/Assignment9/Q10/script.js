$(document).ready(function () {
  // pretend these emails already exist in the database
  var existingEmails = ["test@gmail.com", "admin@site.com"];

  // 5. helper: mark field invalid/valid using .css()
  function mark(field, errBox, ok, msg) {
    $(field).css("border", ok ? "2px solid green" : "2px solid red");
    $(errBox).text(ok ? "" : msg);
    return ok;
  }

  $("#regForm").submit(function (e) {
    e.preventDefault();                       // stop real form submit
    $("#success").hide();

    // 1. Name -> not empty
    var name = $.trim($("#name").val());
    var okName = mark("#name", "#nameErr", name !== "", "Name is required");

    // 2. Email -> valid format + uniqueness
    var email = $.trim($("#email").val()).toLowerCase();
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var okEmail;
    if (!pattern.test(email)) okEmail = mark("#email", "#emailErr", false, "Enter a valid email");
    else if ($.inArray(email, existingEmails) !== -1) okEmail = mark("#email", "#emailErr", false, "Email already registered");
    else okEmail = mark("#email", "#emailErr", true);

    // 3. Password -> min 8 characters
    var okPass = mark("#password", "#passErr", $("#password").val().length >= 8, "Minimum 8 characters");

    // 4. All valid -> success message
    if (okName && okEmail && okPass) {
      existingEmails.push(email);             // email now taken
      $("#success").text("Registration successful! Welcome, " + name).fadeIn();
      this.reset();
      $("input").css("border", "1px solid #ccc");
    }
  });
});
