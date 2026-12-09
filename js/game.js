import { World } from "../models/world.class.js";
import { Keyboard } from "../models/keyboard.class.js";

window.addEventListener("load", init);

function init() {
  let canvas = document.getElementById("gameField");
  let world = new World(canvas, keyboard);
  let keyboard = new Keyboard();
}
