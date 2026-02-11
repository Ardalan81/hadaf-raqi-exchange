(function () {
  "use strict";

  if (!window.AdminAuth) {
    return;
  }
  var gate = document.getElementById("adminGate");
  var content = document.getElementById("adminContent");
  var accountInput = document.getElementById("accountInput");
  var input = document.getElementById("passcodeInput");
  var button = document.getElementById("passcodeBtn");
  var message = document.getElementById("passcodeMessage");

  function unlock() {
    gate.hidden = true;
    content.hidden = false;
    sessionStorage.setItem("hr_admin_ok", "yes");
  }

  function lock() {
    gate.hidden = false;
    content.hidden = true;
  }

  function checkPasscode() {
    var account = accountInput.value.trim();
    var value = input.value.trim();
    if (!account || !value) {
      message.textContent = "Enter account name and password.";
      return;
    }
    if (window.AdminAuth.check(account, value)) {
      message.textContent = "";
      unlock();
      input.value = "";
      accountInput.value = "";
    } else {
      message.textContent = "Wrong account name or password. Try again.";
    }
  }

  if (sessionStorage.getItem("hr_admin_ok") === "yes") {
    unlock();
  } else {
    lock();
  }

  button.addEventListener("click", checkPasscode);
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      checkPasscode();
    }
  });
  accountInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      checkPasscode();
    }
  });
})();
