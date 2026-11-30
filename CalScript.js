const inputValve = document.getElementById("user-input"); // display; Stores input-output in variable [inputValue]

// Handle operation buttons (+ - * / = AC DEL %)
document.querySelectorAll(".operations, .Eh").forEach(function (item) {  //.forEach loops through all the buttons under operations
  item.addEventListener("click", function (e) {
    let lastValve = inputValve.innerText.slice(-1);

    if (e.target.innerText === "=") {
      try {
        inputValve.innerText = eval(inputValve.innerText);
      } catch {
        inputValve.innerText = "Error";
      }
    } else if (e.target.innerText === "AC") {
      inputValve.innerText = "0";
    } else if (e.target.innerText === "DEL") {
      inputValve.innerText = inputValve.innerText.slice(0, -1);
      if (inputValve.innerText.length === 0) {
        inputValve.innerText = "0";
      }
    } else if (e.target.innerText === "%") {
      // Convert current number into percentage
      try {
        inputValve.innerText = eval(inputValve.innerText) / 100;
      } catch {
        inputValve.innerText = "Error";
      }
    } else {
      // Prevent duplicate operators
      if (!isNaN(lastValve) || lastValve === ".") {
        inputValve.innerText += e.target.innerText;
      }
    }
  });
});

// Handle number buttons
document.querySelectorAll(".numbers").forEach(function (item) {
  item.addEventListener("click", function (e) {
    if (inputValve.innerText === "0" || inputValve.innerText === "Error") {
      inputValve.innerText = "";
    }
    inputValve.innerText += e.target.innerText.trim();
  });
});
