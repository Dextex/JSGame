export class Keyboard {
  LEFT = false;
  RIGHT = false;
  UP = false;
  DOWN = false;

  constructor() {
    this.keyDownListener = this.keyDownListener.bind(this);
    this.keyUpListener = this.keyUpListener.bind(this);
    window.addEventListener("keydown", this.keyDownListener);
    window.addEventListener("keyup", this.keyUpListener);
    return this;
  }

  setkey(isKeyDown, e) {
    let code = e.key;
    switch (code) {
      case "a":
      case "ArrowLeft":
        this.LEFT = isKeyDown;
        break; //Left key
      case "w":
      case "ArrowUp":
        this.UP = isKeyDown;
        break; //Up key
      case "d":
      case "ArrowRight":
        this.RIGHT = isKeyDown;
        break; //Right key
      case "s":
      case "ArrowDown":
        this.DOWN = isKeyDown;
        break; //Down key
    }
  }

  keyDownListener(e) {
    this.setkey(true, e);
  }

  keyUpListener(e) {
    this.setkey(false, e);
  }
}
