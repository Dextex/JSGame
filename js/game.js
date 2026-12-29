import { World } from "../classes/world.class.js";
import { Keyboard } from "../classes/keyboard.class.js";
import { Pointer } from "../classes/pointer.class.js";

window.addEventListener("load", init);

function init() {
  let canvas = document.getElementById("gameField");

  let keyboard = new Keyboard();
  let pointer = new Pointer();
  let world = new World(canvas, keyboard, pointer);
}
