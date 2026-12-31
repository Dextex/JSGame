import { MovableObject } from "./movableOject.class.js";

export class ShadowBat extends MovableObject {
  SPRITESHEET = "img/enemies/ShadowBat.png";
  level;
  bodyLeft = 13;
  bodyRight = 53;

  constructor(x, y, width, height, level) {
    super(x, y, width, height);
    this.loadImage(this.SPRITESHEET);
    this.row = 0;
    this.speed = 60;
    this.speedX = this.speed;
    this.lastColumn = 8;
    this.animationSpeed = 0.08;
    this.level = level;
  }

  update(dt) {
    super.update(dt);

    // this.moveDirection();
    this.animate(dt);
  }

  moveDirection() {
    // let frontX = this.x + (this.otherDirection ? this.bodyLeft : this.bodyRight);
    // let feetY = this.y + this.height;
    // let hasGround = this.level.isSolid(frontX, feetY + 1);
    // let hasWall = this.level.isSolid(frontX, feetY - 1);
    // if (!hasGround || hasWall) {
    //   this.otherDirection = !this.otherDirection;
    //   this.speedX = -this.speedX;
    // }
  }
}
