import { MovableObject } from "./movableOject.class.js";

export class Skitterer extends MovableObject {
  SPRITESHEET = "img/enemies/skitterer.png";

  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.loadImage(this.SPRITESHEET);
    this.row = 0;
    this.speed = 60;
    this.speedX = this.speed;
    this.lastColumn = 8;
    this.animationSpeed = 0.08;
  }

  update(dt) {
    super.update(dt);
    if (this.collider) {
      this.collider.getBounds();
    }

    this.animate(dt);
  }

  draw(ctx) {
    let sx = this.width * this.animationCounter;
    ctx.drawImage(
      this.img,
      sx,
      this.row * this.width,
      this.width,
      this.height,
      this.x,
      this.y,
      this.width,
      this.height,
    );

    if (this.collider) {
      this.collider.draw(ctx);
    }
  }
}
