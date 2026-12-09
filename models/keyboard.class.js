export class Keyboard {
  LEFT = false;
  RIGHT = false;
  UP = false;
  DOWN = false;

  constructor() {
    //window.addEventListener("keyup", keyUpListener);
    window.addEventListener("keydown", this.keyDownListener);
    window.addEventListener("keyup", this.keyUpListener);
  }

  keyDownListener(e) {
    let code = e.keyCode;
    console.log(code);

    switch (code) {
      case 37:
        LEFT = true;
        break; //Left key
      case 38:
        UP = true;
        break; //Up key
      case 39:
        RIGHT = true;
        break; //Right key
      case 40:
        DOWN = true;
        break; //Down key
    }
  }

  keyUpListener(e) {
    let code = e.keyCode;
    console.log(code);

    switch (code) {
      case 37:
        LEFT = false;
        break; //Left key
      case 38:
        UP = false;
        break; //Up key
      case 39:
        RIGHT = false;
        break; //Right key
      case 40:
        DOWN = false;
        break; //Down key
    }
  }
}
