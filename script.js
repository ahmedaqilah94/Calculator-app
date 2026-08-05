//logic for the calculator
let stordNum = "";
let currentNum = "";
let operator = "";
const resultElement = document.querySelector(".result-section");
const keyElements = document.querySelectorAll("button");

const updateScreen = (value) => {
  resultElement.innerText = !value ? "0" : value;
};

const numberButtonHandler = (value) => {
  if (value === "." && currentNum.includes(".")) return;
  if (value === "0" && !currentNum) return;
  currentNum += value;
  updateScreen(currentNum);
};

const resetButtonHandler = () => {
  stordNum = "";
  currentNum = "";
  operator = "";
  updateScreen();
};

const deleteButtonHandler = () => {
  if (!currentNum || currentNum === "0") return;
  if (currentNum.length === 1) {
    currentNum = "";
  } else {
    currentNum = currentNum.substring(0, currentNum.length - 1);
  }
  updateScreen(currentNum);
};

const oprationButtonHandler = (operationValue) => {
  if (!currentNum && !stordNum) return;

  if (currentNum && !stordNum) {
    stordNum = currentNum;
    currentNum = "";
    operator = operationValue;
  } else if (stordNum) {
    operator = operationValue;

    if (currentNum) excuteOparation();
  }
};

const excuteOparation = () => {
  if (currentNum && stordNum && operator) {
    switch (operator) {
      case "+":
        stordNum = parseFloat(stordNum) + parseFloat(currentNum);
        break;
      case "-":
        stordNum = parseFloat(stordNum) - parseFloat(currentNum);
        break;
      case "*":
        stordNum = parseFloat(stordNum) * parseFloat(currentNum);
        break;
      case "/":
        stordNum = parseFloat(stordNum) / parseFloat(currentNum);
        break;
    }
    currentNum = "";
    updateScreen(stordNum);
  }
};

const keyElementsHandler = (btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    if (type === "number") {
      numberButtonHandler(btn.dataset.value);
    } else if (type === "operation") {
      switch (btn.dataset.value) {
        case "c":
          resetButtonHandler();
          break;
        case "Backspace":
          deleteButtonHandler();
          break;
        case "Enter":
          excuteOparation();
          break;
        default:
          oprationButtonHandler(btn.dataset.value);
      }
    }
  });
};
keyElements.forEach(keyElementsHandler);

// using keyboard:

const usingKeyboard = (btn) => {
  window.addEventListener("keydown", (event) => {
    const key = event.key;
    const buttonValue = btn.dataset.value;
    if (key === buttonValue) {
      btn.click();
      btn.classList.add("active-effect");
      return btn;
      console.log(btn);
    }
    window.addEventListener("keyup", (event) => {
      btn.classList.remove("active-effect");
    });
  });
};
keyElements.forEach(usingKeyboard);

// update theme :

const theme1 = document.querySelector("#theme1");
const theme2 = document.querySelector("#theme2");
const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

const updateTheme = () => {
  if (mediaQuery.matches) {
    theme1.click();
  } else {
    theme2.click();
  }
};

updateTheme();

mediaQuery.addEventListener("change", updateTheme);
