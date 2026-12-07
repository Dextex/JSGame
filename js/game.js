import { World } from "../models/world.class.js";

window.addEventListener("load", init);

function init() {
  let canvas = document.getElementById("gameField");
  let world = new World(canvas);
}
