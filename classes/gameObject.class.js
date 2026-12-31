export class GameObject {
  height = 100;
  width = 50;
  x = 120;
  y = 80;
  collider;
  img;
  animationCounter = 0;
  row = 1;

  constructor(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.height = height;
    this.width = width;
  }

  update(dt) {
    if (this.collider) {
      this.collider.getBounds();
    }
  }

  draw(ctx) {
    if (this.collider) {
      this.collider.draw(ctx);
    }
  }

  loadImage(path) {
    this.img = new Image();
    this.img.src = path;
  }
}
