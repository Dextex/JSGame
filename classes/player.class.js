import { BoxCollider } from "./boxCollider.class.js";
import { MovableObject } from "./movableOject.class.js";

export class Player extends MovableObject {
  IMAGES_WALING = [
    "img/2_character_pepe/2_walk/W-21.png",
    "img/2_character_pepe/2_walk/W-22.png",
    "img/2_character_pepe/2_walk/W-23.png",
    "img/2_character_pepe/2_walk/W-24.png",
    "img/2_character_pepe/2_walk/W-25.png",
    "img/2_character_pepe/2_walk/W-26.png",
  ];
  imageCache = {};
  currentImage = 0;
  img;
  keyboard;
  collider;
  isGrounded = true;

  constructor(keyboard) {
    super();
    this.keyboard = keyboard;
    this.loadImage(this.IMAGES_WALING[0]);
    this.loadImages(this.IMAGES_WALING);
    this.collider = new BoxCollider(this, 0, 26, 50, 70);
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
    this.animate();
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

  animate() {
    let i = this.currentImage % this.IMAGES_WALING.length;
    let path = this.IMAGES_WALING[i];
    this.img = this.imageCache[path];
    this.currentImage++;
  }
}
