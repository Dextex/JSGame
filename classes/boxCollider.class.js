export class BoxCollider {
  gameObject;
  offsetX;
  offsetY;
  width;
  height;
  visible = false;
  bounds;

  constructor(gameObject, offsetX, offsetY, width, height) {
    this.gameObject = gameObject;
    this.offsetX = offsetX;
    this.offsetY = offsetY;
    this.width = width;
    this.height = height;

    this.getBounds();
  }

  getBounds() {
    this.bounds = {
      x: this.gameObject.x + this.offsetX,
      y: this.gameObject.y + this.offsetY,
      width: this.width,
      height: this.height,
    };
    return this.bounds;
  }

  draw(ctx) {
    ctx.strokeStyle = "#2bff00";
    ctx.strokeRect(this.bounds.x, this.bounds.y, this.bounds.width, this.bounds.height);
  }
}
