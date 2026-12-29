import { GameObject } from "./gameObject.class.js";

export class Cloud extends GameObject {
  img;
  speed = 10;
  x = 10;
  y = 10;
  levelWidth;

  constructor(x, y, speed, levelWidth) {
    super();
    this.img = new Image();
    this.img.src = "../img/10_deco/cloud.png";
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.levelWidth = levelWidth;
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   */
  draw(ctx) {
    ctx.drawImage(this.img, this.x, this.y);
  }

  update(dt) {
    this.x = this.x - this.speed * dt;
    if (0 > this.x + this.img.width) {
      this.x = this.levelWidth;
    }
  }
}
