export class GameObject {
  height = 100;
  width = 50;
  x = 120;
  y = 80;
  otherDirection = false;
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
    if (this.otherDirection) {
      ctx.save();
      ctx.translate(this.x + this.width, this.y);
      ctx.scale(-1, 1);
      ctx.drawImage(this.img, 0, 0, this.width, this.height);
      ctx.restore();
    } else {
      ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }
    if (this.collider) {
      this.collider.draw(ctx);
    }
  }

  loadImage(path) {
    this.img = new Image();
    this.img.src = path;
  }
}
