// 1
const btn = document.querySelector("#btn");
const input = document.querySelector("#text");
const square = document.querySelector("#square");

const changeColor = function () {
  square.style.backgroundColor = input.value;
};

btn.addEventListener("click", changeColor);

// 2
document.getElementById("e_btn").style.display = "none";

// 3
const circle = document.querySelector("#circle");
const range = document.querySelector("#range");
const rangeSpan = document.querySelector("#range-span");
rangeSpan.innerHTML = "50%";

const changeCircleSize = () => {
  rangeSpan.innerHTML = range.value + "%";
  circle.style.width = range.value + "%";
  circle.style.height = range.value + "%";
};

range.addEventListener("input", changeCircleSize);
