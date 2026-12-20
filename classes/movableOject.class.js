import { GameObject } from "./gameObject.class.js";

export class MovableObject extends GameObject {
  speed = 250;
  gravity = 2000;
  speedY = 0;

  update(dt) {
    super.update();
    this.applyGravity(dt);
  }

  applyGravity(dt) {
    this.speedY += this.gravity * dt;
    this.y += this.speedY * dt;
  }
}
