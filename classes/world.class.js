import { Player } from "../classes/player.class.js";
import { Level } from "../classes/level.class.js";
import { Camera } from "./camera.class.js";

export class World {
  player;
  canvas;
  ctx;
  keyboard;
  objectList = [];
  camera;

  constructor(canvas, keyboard) {
    this.canvas = canvas;
    this.keyboard = keyboard;
    this.ctx = this.canvas.getContext("2d");

    this.level = new Level(30, 7);
    this.objectList.push(this.level);

    this.player = new Player(this.keyboard);
    this.objectList.push(this.player);

    this.camera = new Camera();

    this.last = performance.now();
    this.loop(this.last);
  }

  loop(now) {
    let deltaTime = (now - this.last) / 1000;
    deltaTime = Math.min(deltaTime, 0.05);
    this.last = now;
    let self = this;
    this.update(deltaTime);
    this.checkGroundCollsion();
    this.draw();
    requestAnimationFrame(function (now) {
      self.loop(now);
    });
  }

  update(dt) {
    this.objectList.forEach((object) => {
      object.update(dt);
    });
    this.camera.followTarget(
      this.player,
      this.canvas.width,
      this.canvas.height,
      this.level.levelWidth,
    );
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.save();
    this.ctx.translate(-this.camera.posx, 0);
    this.objectList.forEach((object) => {
      object.draw(this.ctx);
    });
    this.ctx.restore();
  }

  checkGroundCollsion() {
    let bottomPoints = this.player.collider.getBottomPoints();

    let isLeftPointGrounded = this.level.isSolid(bottomPoints[0].x, bottomPoints[0].y);
    let isRightPointGrounded = this.level.isSolid(bottomPoints[1].x, bottomPoints[1].y);

    if ((isLeftPointGrounded || isRightPointGrounded) && this.player.speedY >= 0) {
      let row = Math.floor(bottomPoints[0].y / this.level.tileSize);
      let tileTop = row * this.level.tileSize;
      let collider = this.player.collider;
      this.player.y = tileTop - collider.offsetY - collider.height;
      this.player.speedY = 0;
      this.player.isGrounded = true;
    }

    let LeftPoints = this.player.collider.getLeftPoints();
    let isLeftPoint1 = this.level.isSolid(LeftPoints[0].x, LeftPoints[0].y);
    let isLeftPoint2 = this.level.isSolid(LeftPoints[1].x, LeftPoints[1].y);
    let isLeftPoint3 = this.level.isSolid(LeftPoints[2].x, LeftPoints[2].y);
    if (isLeftPoint1 || isLeftPoint2 || isLeftPoint3) {
      let col = Math.floor(LeftPoints[0].x / this.level.tileSize);
      let tileLeft = (col + 1) * this.level.tileSize;
      let collider = this.player.collider;
      this.player.x = tileLeft - collider.offsetX;
    }
  }
}
