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
  otherDirection = false;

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

  draw(ctx) {
    super.draw(ctx);
    let sx = this.width * this.animationCounter;
    if (this.otherDirection) {
      ctx.save();
      ctx.translate(this.x + this.width, this.y);
      ctx.scale(-1, 1);
      ctx.drawImage(this.img, sx, this.row * this.width, 64, 64, 0, 0, 64, 64);
      ctx.restore();
    } else {
      ctx.drawImage(this.img, sx, this.row * this.width, 64, 64, this.x, this.y, 64, 64);
    }
  }
}
