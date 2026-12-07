import { addObject } from "../js/registry.js";
import { Player } from "../models/player.class.js";

export class World {
  player = new Player();
  canvas;
  ctx;

  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = this.canvas.getContext("2d");
    addObject(this.player);
    this.draw();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.drawImage(this.player.img, 20, 20, 50, 105);

    let self = this;
    requestAnimationFrame(function () {
      self.draw();
    });
  }
}
