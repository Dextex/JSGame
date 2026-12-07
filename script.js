import { addObject } from "./js/registry.js";
let ctx;
let player = new Player("peter");

window.addEventListener("load", init);

function init() {
  console.log(player);
  addObject(player);
  player.print();
  draw();
}

function draw() {
  let canvas = document.getElementById("gameField");
  ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(player.img, 20, 20, 50, 105);

  let self = this;
  requestAnimationFrame(draw);
  // requestAnimationFrame(function () {
  //   self.draw();
  // });
}
