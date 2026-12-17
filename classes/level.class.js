import { TILES } from "../js/tiles.js";

export class Level {
  map = [];
  mapWidth = 10;
  mapHeight = 10;

  constructor(mapWidth, mapHeight) {
    this.mapWidth = mapWidth;
    this.mapHeight = mapHeight;
    this.initMap();
  }

  initMap() {
    for (let y = 0; y < this.mapHeight; y++) {
      let tempArray = [];
      for (let x = 0; x < this.mapWidth; x++) {
        tempArray.push(this.getRandomInt(3));
      }
      this.map.push(tempArray);
    }
  }

  getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }
}
