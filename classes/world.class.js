import { addObject } from "../js/registry.js";
import { Player } from "../classes/player.class.js";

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

    if (this.player.otherDirection) {
      this.ctx.save();
      this.ctx.translate(this.player.width, 0);
      this.ctx.scale(-1, 1);
      this.player.x = this.player.x * -1;
    }

    this.ctx.drawImage(
      this.player.img,
      this.player.x,
      this.player.y,
      this.player.width,
      this.player.height,
    );

    if (this.player.otherDirection) {
      this.ctx.restore();
      this.player.x = this.player.x * -1;
    }
    let self = this;
    requestAnimationFrame(function () {
      self.draw();
    });
  }
}
