(function () {
  "use strict";

  var ACCOUNT_NAME = "Ardalan";
  var PASSWORD = "Update2020@@";

  function check(account, password) {
    return account === ACCOUNT_NAME && password === PASSWORD;
  }

  window.AdminAuth = {
    ACCOUNT_NAME: ACCOUNT_NAME,
    PASSWORD: PASSWORD,
    check: check
  };
})();
