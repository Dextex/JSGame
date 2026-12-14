import { addObject } from "../js/registry.js";
import { Player } from "../models/player.class.js";

export class World {
  player;
  canvas;
  ctx;
  keyboard;

  constructor(canvas, keyboard) {
    this.canvas = canvas;
    this.keyboard = keyboard;
    this.ctx = this.canvas.getContext("2d");
    this.player = new Player(this.keyboard);
    addObject(this.player);
    this.draw();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.drawImage(
      this.player.img,
      this.player.x,
      this.player.y,
      this.player.width,
      this.player.height,
    );

    let self = this;
    requestAnimationFrame(function () {
      self.draw();
    });
  }
}
