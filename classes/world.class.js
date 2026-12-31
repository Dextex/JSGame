import { Player } from "../classes/player.class.js";
import { Level } from "../classes/level.class.js";
import { Camera } from "./camera.class.js";
import { TILESIZE } from "../js/tiles.js";
import { Skitterer } from "./skitterer.class.js";
import { ShadowBat } from "./shadowBat.class.js";

export class World {
  player;
  canvas;
  ctx;
  keyboard;
  objectList = [];
  camera;
  sky;
  trees;
  darkCanvas;
  pointer;
  enemies = [];
  minLightRadiusPlayer = 60;
  maxLightRadiusPlayer = 100;
  minLightRadiusPointer = 60;
  maxLightRadiusPointer = 100;
  maxLightDistance = 160;

  constructor(canvas, keyboard, pointer) {
    this.canvas = canvas;
    this.keyboard = keyboard;
    this.ctx = this.canvas.getContext("2d");
    this.ctx.imageSmoothingEnabled = false;

    this.level = new Level(90, 14);
    this.objectList.push(this.level);

    this.player = new Player(this.keyboard);
    this.objectList.push(this.player);

    this.camera = new Camera();
    this.sky = new Image();
    this.sky.src = "img/5_background/forest_sky.png";

    this.trees = new Image();
    this.trees.src = "img/5_background/forest_trees.png";

    this.enemies.push(new Skitterer(544, 320, 64, 64, this.level));
    this.objectList.push(this.enemies[0]);

    this.enemies.push(new ShadowBat(800, 192, 64, 64));
    this.objectList.push(this.enemies[1]);

    this.createSecondCanvas();
    this.darkCtx;

    this.pointer = pointer;

    this.last = performance.now();
    this.loop(this.last);
  }

  loop(now) {
    let deltaTime = (now - this.last) / 1000;
    deltaTime = Math.min(deltaTime, 0.05);
    this.last = now;
    let self = this;
    this.update(deltaTime);
    this.player.moveCharacter(deltaTime);
    this.enemies.forEach((enemy) => {
      enemy.moveCharacter(deltaTime);
    });
    this.checkHorizontalCollision();
    this.player.applyGravity(deltaTime);
    this.checkVerticalCollision();
    this.updateCamera();
    this.draw();
    requestAnimationFrame(function (now) {
      self.loop(now);
    });
  }

  updateCamera() {
    this.camera.followTarget(
      this.player,
      this.canvas.width,
      this.canvas.height,
      this.level.levelWidth,
    );
  }

  update(dt) {
    this.objectList.forEach((object) => {
      object.update(dt);
    });
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawBackground();
    this.ctx.save();
    this.ctx.translate(-this.camera.posx, 0);
    this.objectList.forEach((object) => {
      object.draw(this.ctx);
    });
    this.ctx.restore();
    this.drawDarkness();
  }

  checkHorizontalCollision() {
    // Left
    let leftPoints = this.player.collider.getLeftPoints();
    let isLeftPoint1 = this.level.isSolid(leftPoints[0].x, leftPoints[0].y);
    let isLeftPoint2 = this.level.isSolid(leftPoints[1].x, leftPoints[1].y);
    let isLeftPoint3 = this.level.isSolid(leftPoints[2].x, leftPoints[2].y);
    if (isLeftPoint1 || isLeftPoint2 || isLeftPoint3) {
      let col = Math.floor(leftPoints[0].x / TILESIZE);
      let tileLeft = (col + 1) * TILESIZE;
      let collider = this.player.collider;
      this.player.x = tileLeft - collider.offsetX;
    }

    // RIGHT
    let rightPoints = this.player.collider.getRightPoints();
    let isRightPoint1 = this.level.isSolid(rightPoints[0].x, rightPoints[0].y);
    let isRightPoint2 = this.level.isSolid(rightPoints[1].x, rightPoints[1].y);
    let isRightPoint3 = this.level.isSolid(rightPoints[2].x, rightPoints[2].y);
    if (isRightPoint1 || isRightPoint2 || isRightPoint3) {
      let col = Math.floor(rightPoints[0].x / TILESIZE);
      let tileRight = col * TILESIZE;
      let collider = this.player.collider;

      this.player.x = tileRight - collider.offsetX - collider.width;
    }
  }

  checkVerticalCollision() {
    //BOTTOM
    let bottomPoints = this.player.collider.getBottomPoints();

    let isLeftPointGrounded = this.level.isSolid(bottomPoints[0].x, bottomPoints[0].y);
    let isRightPointGrounded = this.level.isSolid(bottomPoints[1].x, bottomPoints[1].y);

    if ((isLeftPointGrounded || isRightPointGrounded) && this.player.speedY >= 0) {
      let row = Math.floor(bottomPoints[0].y / TILESIZE);
      let tileTop = row * TILESIZE;
      let collider = this.player.collider;
      this.player.y = tileTop - collider.offsetY - collider.height;
      this.player.speedY = 0;
      this.player.isGrounded = true;
    } else {
      this.player.isGrounded = false;
    }
    // TOP

    let topPoints = this.player.collider.getTopPoints();

    let isTopPoint1 = this.level.isSolid(topPoints[0].x, topPoints[0].y);
    let isTopPoint2 = this.level.isSolid(topPoints[1].x, topPoints[1].y);

    if ((isTopPoint1 || isTopPoint2) && this.player.speedY < 0) {
      let row = Math.floor(topPoints[0].y / TILESIZE);
      let tileTop = (row + 1) * TILESIZE;
      let collider = this.player.collider;
      this.player.y = tileTop - collider.offsetY;
      this.player.speedY = 0;
    }
  }

  drawBackground() {
    this.ctx.drawImage(this.sky, 0, 0, 800, 448);
    this.ctx.drawImage(this.sky, 800, 0, 800, 448);
    let offset = (this.camera.posx / 5) % 800;
    this.ctx.drawImage(this.trees, -offset, 0, 800, 448);
    this.ctx.drawImage(this.trees, -offset + 800, 0, 800, 448);
    this.ctx.drawImage(this.trees, -offset + 1600, 0, 800, 448);
  }

  drawDarkness() {
    let x = this.player.x - this.camera.posx + this.player.width / 2;
    let y = this.player.y + this.player.height / 2;
    this.darkCtx.clearRect(0, 0, this.darkCanvas.width, this.darkCanvas.height);
    this.darkCtx.fillStyle = "rgba(0, 0, 0, 0.9)";
    this.darkCtx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.darkCtx.globalCompositeOperation = "destination-out";
    let lightPosition = this.getLightPosition(x, y);
    if (this.pointer.isPressed) {
      this.drawLight(x, y, this.minLightRadiusPlayer);
      this.drawLight(lightPosition.x, lightPosition.y, this.maxLightRadiusPointer);
    } else {
      this.drawLight(x, y, this.maxLightRadiusPlayer);
      this.drawLight(lightPosition.x, lightPosition.y, this.minLightRadiusPointer);
    }

    this.darkCtx.globalCompositeOperation = "source-over"; // wieder normal malen

    this.ctx.drawImage(this.darkCanvas, 0, 0);
  }

  drawLight(x, y, radius) {
    const gradient = this.darkCtx.createRadialGradient(x, y, radius * 0.4, x, y, radius);
    gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    this.darkCtx.fillStyle = gradient;
    this.darkCtx.beginPath();
    this.darkCtx.arc(x, y, radius, 0, Math.PI * 2);
    this.darkCtx.fill();
  }

  createSecondCanvas() {
    this.darkCanvas = document.createElement("canvas");
    this.darkCanvas.width = this.canvas.width;
    this.darkCanvas.height = this.canvas.height;
    this.darkCtx = this.darkCanvas.getContext("2d");
  }

  getPointerX() {
    let rect = this.canvas.getBoundingClientRect();
    return ((this.pointer.x - rect.left) / rect.width) * this.canvas.width;
  }

  getPointerY() {
    let rect = this.canvas.getBoundingClientRect();
    return ((this.pointer.y - rect.top) / rect.height) * this.canvas.height;
  }

  getLightPosition(playerX, playerY) {
    let pointerX = this.getPointerX();
    let pointerY = this.getPointerY();
    let distance = this.getDistance(playerX, playerY, pointerX, pointerY);

    if (this.maxLightDistance > distance) {
      return { x: pointerX, y: pointerY };
    }

    let factor = this.maxLightDistance / distance;
    let wayX = pointerX - playerX;
    let wayY = pointerY - playerY;
    return { x: wayX * factor + playerX, y: wayY * factor + playerY };
  }

  getDistance(x1, y1, x2, y2) {
    let distanceX = Math.abs(x1 - x2);
    let distanceY = Math.abs(y1 - y2);
    let distance = Math.hypot(distanceX, distanceY);
    return distance;
  }
}
