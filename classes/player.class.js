import { BoxCollider } from "./boxCollider.class.js";
import { MovableObject } from "./movableOject.class.js";

export class Player extends MovableObject {
  PLAYER_SPRITESHEET = "img/player/wizard.png";
  playerTilesize = 64;
  keyboard;
  collider;
  isGrounded = true;
  sleepCounter = 0;
  sleepAfter = 15;

  constructor(keyboard) {
    super(120, 80, 64, 64);
    this.keyboard = keyboard;
    this.loadImage(this.PLAYER_SPRITESHEET);
    this.collider = new BoxCollider(this, 10, 0, 50, 60);
    this.speed = 200;
  }

  loadImages(arr) {
    arr.forEach((path) => {
      let img = new Image();
      img.src = path;
      this.imageCache[path] = img;
    });
  }

  update(dt) {
    super.update(dt);
    this.moveDirection();
    this.chooseAnimation(dt);
    this.animate(dt);
  }

  moveDirection() {
    if (this.keyboard.LEFT) {
      this.otherDirection = true;
      this.speedX = -this.speed;
    } else if (this.keyboard.RIGHT) {
      this.otherDirection = false;
      this.speedX = +this.speed;
    } else {
      this.speedX = 0;
    }
    if (this.keyboard.UP && this.isGrounded) {
      this.isGrounded = false;
      this.speedY = -700;
    }
  }

  draw(ctx) {
    let sx = this.playerTilesize * this.animationCounter;
    if (this.otherDirection) {
      ctx.save();
      ctx.translate(this.x + this.playerTilesize, this.y);
      ctx.scale(-1, 1);
      ctx.drawImage(this.img, sx, this.row * this.playerTilesize, 64, 64, 0, 0, 64, 64);
      ctx.restore();
    } else {
      ctx.drawImage(this.img, sx, this.row * this.playerTilesize, 64, 64, this.x, this.y, 64, 64);
    }

    this.collider.draw(ctx);
  }

  chooseAnimation(dt) {
    const oldRow = this.row;

    if (!this.isGrounded) {
      this.row = 2;
      this.lastColumn = 8;
      this.loopStart = 1;
      this.animationSpeed = 0.1;
      this.sleepCounter = 0;
    } else if (this.speedX != 0) {
      this.row = 0;
      this.lastColumn = 8;
      this.loopStart = 1;
      this.animationSpeed = 0.08;
      this.sleepCounter = 0;
    } else if (this.sleepAfter <= this.sleepCounter) {
      this.sleepAnimation();
    } else {
      this.row = 1;
      this.lastColumn = 4;
      this.loopStart = 1;
      this.animationSpeed = 0.2;
      this.sleepCounter += dt;
    }

    if (oldRow !== this.row) {
      this.animationCounter = 1;
      this.animationTimer = 0;
    }
  }

  sleepAnimation() {
    this.row = 5;
    this.loopStart = 9;
    this.lastColumn = 12;
    this.animationSpeed = 0.08;
    if (this.animationCounter >= 9) {
      this.animationSpeed = 0.4;
    }
  }
}
