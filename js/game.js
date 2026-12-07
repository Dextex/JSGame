import { addObject } from "./registry.js";

window.addEventListener("load", init);

function init() {
  let canvas = document.getElementById("gameField");
  let world = new World(canvas);
}
