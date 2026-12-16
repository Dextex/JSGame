import { World } from "../classes/world.class.js";
import { Keyboard } from "../classes/keyboard.class.js";

window.addEventListener("load", init);

function init() {
  let canvas = document.getElementById("gameField");

  let keyboard = new Keyboard();
  let world = new World(canvas, keyboard);
}
