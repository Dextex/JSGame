export class Pointer {
  x = 0;
  y = 0;
  isPressed = false;

  constructor() {
    this.pointerMoveListener = this.pointerMoveListener.bind(this);
    this.pointerDownListener = this.pointerDownListener.bind(this);
    this.pointerUpListener = this.pointerUpListener.bind(this);
    window.addEventListener("pointermove", this.pointerMoveListener);
    window.addEventListener("pointerdown", this.pointerDownListener);
    window.addEventListener("pointerup", this.pointerUpListener);
    window.addEventListener("pointercancel", this.pointerUpListener);
  }

  setPosition(e) {
    this.x = e.clientX;
    this.y = e.clientY;
  }

  pointerMoveListener(e) {
    this.setPosition(e);
  }

  pointerDownListener(e) {
    this.setPosition(e);
    this.isPressed = true;
  }

  pointerUpListener() {
    this.isPressed = false;
  }
}
