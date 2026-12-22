import { GameObject } from "./gameObject.class.js";

export class MovableObject extends GameObject {
  gravity = 2000;
  speedY = 0;
  speedX = 0;
  speed = 160;

  update(dt) {
    super.update();
  }

  applyGravity(dt) {
    this.speedY += this.gravity * dt;
    this.y += this.speedY * dt;
  }

  moveCharacter(dt) {
    this.x += this.speedX * dt;
  }
}
