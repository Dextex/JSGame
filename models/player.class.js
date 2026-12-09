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

  constructor(keyboard) {
    if (!!Player.instance) {
      return Player.instance;
    }
    Player.instance = this;

    this.keyDownListener = this.keyDownListener.bind(this);
    this.keyUpListener = this.keyUpListener.bind(this);
    window.addEventListener("keydown", this.keyDownListener);
    window.addEventListener("keyup", this.keyUpListener);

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
      this.animate();
      // console.log(this.keyboard);
      // console.log(this.keyboard.LEFT);
    }, 100);
  }

  keyDownListener(e) {
    let code = e.keyCode;
    console.log(this.keyboard);
    switch (code) {
      case 37:
        this.keyboard.LEFT = true;
        break; //Left key
      case 38:
        this.keyboard.UP = true;
        break; //Up key
      case 39:
        this.keyboard.RIGHT = true;
        break; //Right key
      case 40:
        this.keyboard.DOWN = true;
        break; //Down key
    }
  }

  keyUpListener(e) {
    let code = e.keyCode;

    switch (code) {
      case 37:
        this.keyboard.LEFT = false;
        break; //Left key
      case 38:
        this.keyboard.UP = false;
        break; //Up key
      case 39:
        this.keyboard.RIGHT = false;
        break; //Right key
      case 40:
        this.keyboard.DOWN = false;
        break; //Down key
    }
  }

  animate() {
    let i = this.currentImage % this.IMAGES_WALING.length;
    let path = this.IMAGES_WALING[i];
    this.img = this.imageCache[path];
    this.currentImage++;
  }
}
