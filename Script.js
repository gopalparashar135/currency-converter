
    // Currency-country mapping
    const countryList = {
      AED: "AE",
      ARS: "AR",
      AUD: "AU",
      BDT: "BD",
      BRL: "BR",
      CAD: "CA",
      CHF: "CH",
      CNY: "CN",
      EUR: "EU",
      GBP: "GB",
      HKD: "HK",
      INR: "IN",
      JPY: "JP",
      KRW: "KR",
      MXN: "MX",
      RUB: "RU",
      SAR: "SA",
      SGD: "SG",
      USD: "US",
      ZAR: "ZA",
    };

    // Working API
    const BASE_URL = "https://open.er-api.com/v6/latest";

    const dropdowns = document.querySelectorAll(".dropdown select");
    const btn = document.querySelector("form button");
    const fromCurr = document.querySelector(".from select");
    const toCurr = document.querySelector(".to select");
    const msg = document.querySelector(".msg");

    // Fill dropdowns
    for (let select of dropdowns) {
      for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
          newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
          newOption.selected = "selected";
        }

        select.append(newOption);
      }

      select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
      });
    }

    // Update flag
    const updateFlag = (element) => {
      let currCode = element.value;
      let countryCode = countryList[currCode];
      let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
      let img = element.parentElement.querySelector("img");
      img.src = newSrc;
    };

    // Update exchange rate
    const updateExchangeRate = async () => {
      let amount = document.querySelector(".amount input");
      let amtVal = amount.value;

      if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
      }

      const URL = `${BASE_URL}/${fromCurr.value}`;

      try {
        let response = await fetch(URL);
        let data = await response.json();

        let rate = data.rates[toCurr.value];
        let finalAmount = (amtVal * rate).toFixed(2);

        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
      } catch (error) {
        msg.innerText = "Error fetching data. Please try again.";
        console.error(error);
      }
    };

    btn.addEventListener("click", (evt) => {
      evt.preventDefault();
      updateExchangeRate();
    });

    window.addEventListener("load", () => {
      updateExchangeRate();
    });
  