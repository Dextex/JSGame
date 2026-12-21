export class BoxCollider {
  gameObject;
  offsetX;
  offsetY;
  width;
  height;
  visible = false;

  constructor(gameObject, offsetX, offsetY, width, height) {
    this.gameObject = gameObject;
    this.offsetX = offsetX;
    this.offsetY = offsetY;
    this.width = width;
    this.height = height;
  }

  getBounds() {
    let bounds = {
      x: this.gameObject.x + this.offsetX,
      y: this.gameObject.y + this.offsetY,
      width: this.width,
      height: this.height,
    };
    return bounds;
  }

  getLeftPoints() {
    let bounds = this.getBounds();
    let topLeftPoint = { x: bounds.x, y: bounds.y };
    let middleLeftPoint = { x: bounds.x, y: bounds.y + bounds.height / 2 };
    let bottomLeftPoint = { x: bounds.x, y: bounds.y + bounds.height - 1 };
    return [topLeftPoint, middleLeftPoint, bottomLeftPoint];
  }

  getRightPoints() {
    let bounds = this.getBounds();
    let topRightPoint = { x: bounds.x + bounds.width - 1, y: bounds.y };
    let middleRightPoint = { x: bounds.x + bounds.width - 1, y: bounds.y + bounds.height / 2 };
    let bottomRightPoint = { x: bounds.x + bounds.width - 1, y: bounds.y + bounds.height - 1 };
    return [topRightPoint, middleRightPoint, bottomRightPoint];
  }

  getBottomPoints() {
    let bounds = this.getBounds();
    let bottomLeftPoint = { x: bounds.x, y: bounds.y + bounds.height };
    let bottomRightPoint = { x: bounds.x + bounds.width - 1, y: bounds.y + bounds.height };
    return [bottomLeftPoint, bottomRightPoint];
  }
  getTopPoints() {
    let bounds = this.getBounds();
    let topLeftPoint = { x: bounds.x, y: bounds.y };
    let topRightPoint = { x: bounds.x + bounds.width - 1, y: bounds.y };
    return [topLeftPoint, topRightPoint];
  }

  draw(ctx) {
    ctx.strokeStyle = "#2bff00";
    let bounds = this.getBounds();
    ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
    this.drawPoints(this.getLeftPoints(), ctx);
    this.drawPoints(this.getRightPoints(), ctx);
    this.drawPoints(this.getBottomPoints(), ctx);
    this.drawPoints(this.getTopPoints(), ctx);
  }

  drawPoints(points, ctx) {
    ctx.strokeStyle = "#f700ff";
    points.forEach((point) => {
      ctx.fillRect(point.x - 2, point.y - 2, 4, 4);
    });
  }
}
