let main = document.querySelector("main");
let div = document.querySelector("div");
let h1 = document.querySelector("h1");
let button = document.querySelector("button");

let obj = [
  { name: "RCB", color: "red", primeColor: "Green" },
  { name: "KKR", color: "Purple", primeColor: "gold" },
  { name: "Mumbai", color: "Blue", primeColor: "royalblue" },
];

button.addEventListener("click", function () {
  let r = Math.floor(Math.random() * obj.length);
  h1.textContent = obj[r].name;
  div.style.backgroundColor = obj[r].color;
  main.style.backgroundColor = obj[r].primeColor;
});
