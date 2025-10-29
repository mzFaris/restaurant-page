import "./styles.css";

import Home from "./home";
import Menu from "./menu";
import About from "./about";

const content = document.querySelector("#content");
content.appendChild(Home());

document.querySelector("#home").addEventListener("click", (e) => {
  content.innerHTML = "";
  content.appendChild(Home());
});

document.querySelector("#menu").addEventListener("click", (e) => {
  content.innerHTML = "";
  content.appendChild(Menu());
});

document.querySelector("#about").addEventListener("click", (e) => {
  content.innerHTML = "";
  content.appendChild(About());
});
