export class Camera {
  posx = 0;
  posy = 0;

  followTarget(target, canvasWidth, canvasHeight) {
    this.posx = target.x - canvasWidth / 2;
  }
}
