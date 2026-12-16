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
  speed = 250;
  height = 100;
  width = 50;
  x = 120;
  y = 80;
  otherDirection = false;
  gravity = 2000;
  speedY = 0;
  groundY = 300;

  constructor(keyboard) {
    if (!!Player.instance) {
      return Player.instance;
    }
    Player.instance = this;

    this.keyboard = keyboard;
    this.loadImage(this.IMAGES_WALING[0]);
    this.loadImages(this.IMAGES_WALING);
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

  update(dt) {
    this.move(dt);
    this.applyGravity(dt);
    this.animate();
  }

  move(dt) {
    if (this.keyboard.LEFT) {
      this.otherDirection = true;
      this.x -= this.speed * dt;
    }
    if (this.keyboard.RIGHT) {
      this.otherDirection = false;
      this.x += this.speed * dt;
    }
    if (this.keyboard.UP && !this.isInAir()) {
      this.speedY = -700;
    }
  }

  applyGravity(dt) {
    this.speedY += this.gravity * dt;
    this.y += this.speedY * dt;

    if (this.y > this.groundY) {
      this.y = this.groundY;
      this.speedY = 0;
    }
  }

  isInAir() {
    return this.y < this.groundY;
  }

  animate() {
    let i = this.currentImage % this.IMAGES_WALING.length;
    let path = this.IMAGES_WALING[i];
    this.img = this.imageCache[path];
    this.currentImage++;
  }

  draw(ctx) {
    if (this.otherDirection) {
      ctx.save();
      ctx.translate(this.x + this.width, this.y);
      ctx.scale(-1, 1);
      ctx.drawImage(this.img, 0, 0, this.width, this.height);
      ctx.restore();
    } else {
      ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }
  }
}
