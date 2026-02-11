(function () {
  "use strict";

  var currencySelect = document.getElementById("currencySelect");
  var buyInput = document.getElementById("buyInput");
  var sellInput = document.getElementById("sellInput");
  var form = document.getElementById("rateForm");
  var statusEl = document.getElementById("status");
  var lastUpdatedEl = document.getElementById("lastUpdated");
  var resetBtn = document.getElementById("resetBtn");

  var rates = [];

  function setStatus(message, isError) {
    statusEl.textContent = message;
    statusEl.className = message ? (isError ? "notice error" : "notice") : "";
  }

  function updateLastUpdated() {
    var stamp = window.StorageAPI.getLastUpdated();
    if (stamp) {
      var date = new Date(stamp);
      lastUpdatedEl.textContent = "Last updated: " + date.toLocaleString();
    } else {
      lastUpdatedEl.textContent = "Last updated: Default rates.";
    }
  }

  function fillSelect(select, data) {
    select.innerHTML = "";
    data.forEach(function (rate) {
      var option = document.createElement("option");
      option.value = rate.code;
      option.textContent = rate.code + " - " + rate.name;
      select.appendChild(option);
    });
  }

  function setDefaultValues(code) {
    var rate = rates.find(function (item) {
      return item.code === code;
    });
    if (!rate) {
      buyInput.value = "";
      sellInput.value = "";
      return;
    }
    buyInput.value = rate.buy;
    sellInput.value = rate.sell;
  }

  function validateRate(buy, sell) {
    if (Number.isNaN(buy) || Number.isNaN(sell)) {
      return "Both buy and sell must be numbers.";
    }
    if (buy <= 0 || sell <= 0) {
      return "Rates must be positive values.";
    }
    if (buy > sell) {
      return "Buy rate should be less than or equal to sell rate.";
    }
    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();

    var code = currencySelect.value;
    var buy = Number(buyInput.value);
    var sell = Number(sellInput.value);

    var error = validateRate(buy, sell);
    if (error) {
      setStatus(error, true);
      return;
    }

    window.StorageAPI.saveCustomRate(code, buy, sell);
    rates = rates.map(function (rate) {
      if (rate.code === code) {
        return Object.assign({}, rate, { buy: buy, sell: sell, mid: (buy + sell) / 2 });
      }
      return rate;
    });
    setStatus("Saved new rate for " + code + ".", false);
    updateLastUpdated();
  }

  function handleReset() {
    window.StorageAPI.clearCustomRates();
    setStatus("Default rates restored.", false);
    updateLastUpdated();
    window.DataAPI.getRates().then(function (data) {
      rates = data;
      setDefaultValues(currencySelect.value);
    });
  }

  function init() {
    setStatus("Loading rates…", false);
    window.DataAPI
      .getRates()
      .then(function (data) {
        rates = data;
        fillSelect(currencySelect, data);
        currencySelect.value = "USD";
        setDefaultValues(currencySelect.value);
        updateLastUpdated();
        setStatus("", false);
      })
      .catch(function () {
        setStatus("Couldn't load rates right now.", true);
      });
  }

  currencySelect.addEventListener("change", function () {
    setDefaultValues(currencySelect.value);
  });

  form.addEventListener("submit", handleSubmit);
  resetBtn.addEventListener("click", handleReset);

  init();
})();
