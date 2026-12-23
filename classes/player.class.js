import { BoxCollider } from "./boxCollider.class.js";
import { MovableObject } from "./movableOject.class.js";

export class Player extends MovableObject {
  PLAYER_SPRITESHEET = "img/player/wizard.png";
  playerTilesize = 64;
  img;
  keyboard;
  collider;
  isGrounded = true;
  idleCounter = 1;
  sx;
  idleTimer = 0;

  constructor(keyboard) {
    super();
    this.keyboard = keyboard;
    this.loadImage(this.PLAYER_SPRITESHEET);
    this.collider = new BoxCollider(this, 10, 0, 50, 60);
  }

  loadImage(path) {
    this.img = new Image();
    this.img.src = path;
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

  idle() {
    let sx = 0;
    let sy = 0;
  }

  draw(ctx) {
    let sx = this.playerTilesize * this.idleCounter;
    ctx.drawImage(this.img, sx, 64, 64, 64, this.x, this.y, 64, 64);
    this.collider.draw(ctx);
  }

  animate(dt) {
    this.idleTimer += dt;
    if (this.idleTimer >= 0.2) {
      // hierher: dein Weiterzählen samt if aus draw
      this.idleCounter++;
      if (this.idleCounter == 5) {
        this.idleCounter = 1;
      }
      this.idleTimer = 0;
    }
  }
}
