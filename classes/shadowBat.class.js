import { MovableObject } from "./movableOject.class.js";

export class ShadowBat extends MovableObject {
  SPRITESHEET = "img/enemies/shadowBat.png";
  startX;
  patrolDistance = 160;

  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.loadImage(this.SPRITESHEET);
    this.row = 0;
    this.speed = 90;
    this.speedX = this.speed;
    this.lastColumn = 8;
    this.animationSpeed = 0.08;
    this.startX = x;
  }

  update(dt) {
    super.update(dt);

    this.moveDirection();
    this.animate(dt);
  }

  moveDirection() {
    if (this.x >= this.startX + this.patrolDistance) {
      this.otherDirection = true;
      this.speedX = -this.speed;
    } else if (this.x <= this.startX) {
      this.otherDirection = false;
      this.speedX = this.speed;
    }
  }
}
