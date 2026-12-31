import { GameObject } from "./gameObject.class.js";

export class MovableObject extends GameObject {
  gravity = 2000;
  maxSpeedY = 1000;
  speedY = 0;
  speedX = 0;
  speed = 160;
  animationTimer = 0;
  lastColumn = 4;
  animationSpeed;
  loopStart = 1;

  update(dt) {
    super.update(dt);
  }

  applyGravity(dt) {
    this.speedY += this.gravity * dt;
    if (this.speedY > this.maxSpeedY) {
      this.speedY = this.maxSpeedY;
    }
    this.y += this.speedY * dt;
  }

  moveCharacter(dt) {
    this.x += this.speedX * dt;
  }

  animate(dt) {
    this.animationTimer += dt;
    if (this.animationTimer >= this.animationSpeed) {
      this.animationCounter++;
      this.animationTimer = 0;
    }
    if (this.animationCounter > this.lastColumn) {
      this.animationCounter = this.loopStart;
    }
  }
}
