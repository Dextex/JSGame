import { MovableObject } from "./movableOject.class.js";

export class Skitterer extends MovableObject {
  SPRITESHEET = "img/enemies/skitterer.png";
  startPositionX;
  patrolDistance = 60;

  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.loadImage(this.SPRITESHEET);
    this.row = 0;
    this.speed = 60;
    this.speedX = this.speed;
    this.lastColumn = 8;
    this.animationSpeed = 0.08;
    this.startPositionX = x;
  }

  update(dt) {
    super.update(dt);

    this.moveDirection();
    this.animate(dt);
  }

  moveDirection() {
    if (this.x > this.startPositionX + this.patrolDistance) {
      this.otherDirection = true;
      this.speedX = -this.speed;
    } else if (this.x < this.startPositionX - this.patrolDistance) {
      this.otherDirection = false;
      this.speedX = this.speed;
    }
  }
}
