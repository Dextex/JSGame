import { GameObject } from "./gameObject.class.js";
import { TILESIZE, TILESET, TILES } from "../js/tiles.js";
import { Cloud } from "./cloud.class.js";

export class Level extends GameObject {
  map = [
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 22, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 18, 2, 19, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 22, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 18, 2, 19, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 17, 2, 2, 19, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 24,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 18, 2, 19, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 6, 6, 6, 6, 6, 5, 5, 6, 7, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 15, 14, 15, 14, 15, 15, 14,
      15, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 17, 2, 19, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 17, 2, 19, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 17, 2, 19, 0, 0, 0, 0, 0, 17, 2, 19, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 24, 4, 6, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 6, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    [
      0, 20, 0, 0, 0, 21, 0, 23, 4, 5, 1, 10, 12, 0, 26, 0, 0, 0, 0, 22, 0, 0, 0, 20, 0, 25, 22, 0,
      0, 0, 22, 0, 0, 21, 22, 0, 0, 0, 17, 18, 19, 0, 0, 22, 4, 5, 9, 1, 12, 27, 0, 22, 0, 0, 25, 0,
      0, 0, 0, 0, 22, 0, 21, 0, 0, 26, 0, 4, 7, 0, 27, 0, 0, 0, 20, 0, 0, 0, 0, 25, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
    ],
    [
      6, 6, 6, 5, 5, 6, 6, 5, 1, 11, 1, 9, 1, 6, 6, 6, 5, 5, 5, 7, 0, 0, 4, 5, 5, 5, 7, 0, 0, 0, 4,
      6, 6, 5, 7, 0, 0, 0, 0, 0, 0, 0, 0, 4, 11, 9, 10, 10, 10, 6, 6, 6, 6, 5, 6, 5, 6, 5, 5, 5, 6,
      6, 5, 6, 5, 5, 5, 1, 11, 5, 6, 5, 5, 6, 5, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 6, 5, 6, 5,
    ],
    [
      10, 1, 11, 1, 9, 10, 1, 9, 1, 10, 10, 10, 1, 11, 1, 10, 9, 10, 1, 12, 0, 0, 8, 9, 1, 10, 12,
      0, 0, 0, 8, 9, 1, 1, 12, 0, 0, 0, 0, 0, 0, 0, 0, 8, 10, 10, 1, 11, 10, 10, 10, 10, 9, 1, 10,
      11, 9, 1, 9, 10, 9, 9, 10, 10, 1, 10, 9, 1, 1, 10, 10, 10, 11, 10, 1, 10, 1, 9, 9, 10, 11, 9,
      1, 9, 1, 10, 9, 9, 9, 10,
    ],
  ];
  mapWidth = 10;
  mapHeight = 10;
  levelWidth;
  tileset;
  clouds;

  constructor(mapWidth, mapHeight) {
    super();
    this.mapWidth = mapWidth;
    this.mapHeight = mapHeight;
    this.levelWidth = this.getLevelWidth();
    this.clouds = this.createdClouds(this.levelWidth);
    this.tileset = new Image();
    this.tileset.src = TILESET;
  }

  createdClouds(levelWidth) {
    let clouds = [];
    clouds.push(new Cloud(80, 40, 12, levelWidth));
    clouds.push(new Cloud(450, 90, 20, levelWidth));
    clouds.push(new Cloud(820, 25, 15, levelWidth));
    clouds.push(new Cloud(1250, 110, 24, levelWidth));
    clouds.push(new Cloud(1650, 60, 10, levelWidth));
    return clouds;
  }
  initMap() {
    for (let y = 0; y < this.mapHeight; y++) {
      let tempArray = [];
      for (let x = 0; x < this.mapWidth; x++) {
        if (y == this.mapHeight - 1) {
          tempArray.push(2);
        } else {
          tempArray.push(0);
        }
      }
      this.map.push(tempArray);
    }
  }

  getLevelWidth() {
    return this.mapWidth * TILESIZE;
  }

  getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  isSolid(xPos, yPos) {
    let x = Math.floor(xPos / TILESIZE);
    let y = Math.floor(yPos / TILESIZE);

    if (y >= this.mapHeight || y < 0) {
      return false;
    }
    if (x >= this.mapWidth || x < 0) {
      return true;
    }
    let tileIndex = this.map[y][x];
    if (tileIndex) {
      let tile = TILES[tileIndex];
      return tile.solid;
    } else {
      return false;
    }
  }

  update(dt) {
    this.clouds.forEach((cloud) => {
      cloud.update(dt);
    });
  }

  draw(ctx) {
    this.clouds.forEach((cloud) => {
      cloud.draw(ctx);
    });
    for (let y = 0; y < this.mapHeight; y++) {
      for (let x = 0; x < this.mapWidth; x++) {
        let tile = TILES[this.map[y][x]];
        if (tile.solid == true) {
          this.drawTile(ctx, this.tileset, tile, x, y, 0, 32);
          if (y != 0) {
            let tileAbove = TILES[this.map[y - 1][x]];
            if (tileAbove.solid == false && tile.name == "dirt") {
              let tile = TILES[3];
              this.drawTile(ctx, this.tileset, tile, x, y, 16, 16);
            }
          }
        } else if (tile.name != "noting") {
          this.drawTile(ctx, this.tileset, tile, x, y, 0, 32);
        }
      }
    }
  }

  drawTile(ctx, tileset, tile, x, y, sourceOffsetY, height) {
    ctx.drawImage(
      tileset,
      tile.x * TILESIZE,
      tile.y * TILESIZE + sourceOffsetY,
      TILESIZE,
      height,
      x * TILESIZE,
      y * TILESIZE,
      TILESIZE,
      height,
    );
  }
}
