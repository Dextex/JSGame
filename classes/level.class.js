import { TILES } from "../js/tiles.js";
import { GameObject } from "./gameObject.class.js";

export class Level extends GameObject {
  map = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 2, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ];
  mapWidth = 10;
  mapHeight = 10;
  tileSize = 64;
  levelWidth;

  constructor(mapWidth, mapHeight) {
    super();
    this.mapWidth = mapWidth;
    this.mapHeight = mapHeight;
    //this.initMap();
    this.levelWidth = this.getLevelWidth();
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
    return this.mapWidth * this.tileSize;
  }

  getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  draw(ctx) {
    for (let y = 0; y < this.mapHeight; y++) {
      for (let x = 0; x < this.mapWidth; x++) {
        let tile = TILES[this.map[y][x]];
        if (tile) {
          ctx.fillStyle = tile.color;
          ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
        }
      }
    }
  }
}
