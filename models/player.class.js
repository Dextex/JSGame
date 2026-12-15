import { Keyboard } from "./keyboard.class.js";

export class Player {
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
  speed = 1;
  height = 100;
  width = 50;
  x = 120;
  y = 80;
  otherDirection = false;
  speedY = 0;
  acceleration = 1;

  constructor(keyboard) {
    if (!!Player.instance) {
      return Player.instance;
    }
    Player.instance = this;

    this.keyboard = keyboard;
    this.loadImage(this.IMAGES_WALING[0]);
    this.loadImages(this.IMAGES_WALING);
    this.update();
    return this;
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

  update() {
    setInterval(() => {
      if (this.keyboard.LEFT) {
        this.otherDirection = true;
        this.animate();
      }
      if (this.keyboard.RIGHT) {
        this.otherDirection = false;
        this.animate();
      }
    }, 100);
    this.move();
    this.applyGravity();
  }

  move() {
    setInterval(() => {
      if (this.keyboard.LEFT) {
        this.x -= this.speed;
      }
      if (this.keyboard.RIGHT) {
        this.x += this.speed;
      }
      if (this.keyboard.UP && !this.isInAir()) {
        this.speedY = 20;
      }
    }, 1000 / 25);
  }

  applyGravity() {
    console.log("ddd");

    setInterval(() => {
      if (this.isInAir() || this.speedY > 0) {
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
      }
    }, 1000 / 25);
  }

  isInAir() {
    return this.y < 180;
  }

  animate() {
    let i = this.currentImage % this.IMAGES_WALING.length;
    let path = this.IMAGES_WALING[i];
    this.img = this.imageCache[path];
    this.currentImage++;
  }
}
