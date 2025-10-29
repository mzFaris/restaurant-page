import cheeseSouffleImage from "./assets/cheese-souffle.webp";
import chineseBeefImage from "./assets/chinese-beef.webp";
import pumpkinLayerImage from "./assets/pumpkin-layer.webp";

function Menu() {
  const div = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.innerText = "Menu";

  const menus = [
    createMenu(cheeseSouffleImage, "Cheese Souffle"),
    createMenu(chineseBeefImage, "Chinese Beef"),
    createMenu(pumpkinLayerImage, "Pumpkin Layer Cake"),
  ];
  const menuContainer = document.createElement("div");
  menuContainer.id = "menu-container";
  menus.forEach((menu) => menuContainer.appendChild(menu));

  div.appendChild(h1);
  div.appendChild(menuContainer);

  return div;
}

function createMenu(img, name) {
  const div = document.createElement("div");

  const image = document.createElement("img");
  image.src = img;
  image.height = "200";

  const p = document.createElement("p");
  p.innerText = name;

  div.appendChild(image);
  div.appendChild(p);

  return div;
}

export default Menu;
