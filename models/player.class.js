class Player {
  constructor(name) {
    if (!!Player.instance) {
      return Player.instance;
    }
    Player.instance = this;
    this.name = name;
    return this;
  }

  print() {
    console.log(this.name);
  }
}
