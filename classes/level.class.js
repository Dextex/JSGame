export class Level {
  map = [];
  mapWidth = 10;
  mapHeight = 10;

  constructor(mapWidth, mapHeight) {
    this.mapWidth = mapWidth;
    this.mapHeight = mapHeight;
    this.initMap();
    console.log(this.map);
  }

  initMap() {
    let value = 1;
    for (let y = 0; y < this.mapHeight; y++) {
      let tempArray = [];
      for (let x = 0; x < this.mapWidth; x++) {
        tempArray.push(value);
      }
      this.map.push(tempArray);
    }
  }
}
