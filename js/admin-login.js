(function () {
  "use strict";

  if (!window.AdminAuth) {
    return;
  }

  var form = document.getElementById("adminLoginForm");
  if (!form) {
    return;
  }

  var accountInput = document.getElementById("adminAccount");
  var passwordInput = document.getElementById("adminPassword");
  var message = document.getElementById("adminLoginMessage");

  function setMessage(text, isError) {
    message.textContent = text;
    message.className = text ? (isError ? "notice error" : "notice") : "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var account = accountInput.value.trim();
    var pass = passwordInput.value.trim();

    if (!account || !pass) {
      setMessage("Enter account name and password.", true);
      return;
    }

    if (window.AdminAuth.check(account, pass)) {
      sessionStorage.setItem("hr_admin_ok", "yes");
      window.location.href = "admin.html";
    } else {
      setMessage("Wrong account name or password.", true);
    }
  });
})();
