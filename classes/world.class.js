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
    let bound = this.player.collider.bounds;
    let bottenLeftX = bound.x;
    let bottenLeftY = bound.y + bound.height;
    let bottenRightX = bound.x + bound.width;
    let bottenRightY = bound.y + bound.height;
    let isRightGrounded = this.level.isSolid(bottenRightX, bottenRightY);
    let isLeftGrounded = this.level.isSolid(bottenLeftX, bottenLeftY);
    if ((isLeftGrounded || isRightGrounded) && this.player.speedY >= 0) {
      let row = Math.floor(bottenLeftY / this.level.tileSize);
      let tileTop = row * this.level.tileSize;
      let collider = this.player.collider;
      this.player.y = tileTop - collider.offsetY - collider.height;
      this.player.speedY = 0;
      this.player.isGrounded = true;
      collider.getBounds();
    }
  }
}
