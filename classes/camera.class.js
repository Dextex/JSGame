export class Camera {
  posx = 0;
  posy = 0;

  followTarget(target, canvasWidth, canvasHeight, levelWidth) {
    this.posx = target.x - canvasWidth / 2;
    this.posx = Math.max(0, this.posx);
    this.posx = Math.min(this.posx, levelWidth - canvasWidth);
    this.posx = Math.round(this.posx);
  }
}
