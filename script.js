let ctx;

function init() {
  test();
}

function test() {
  let canvas = document.getElementById("gameField");
  ctx = canvas.getContext("2d");
  let img = new Image();
  img.src = "../img/2_character_pepe/2_walk/W-21.png";
  img.onload = function () {
    ctx.drawImage(img, 20, 20, 50, 105);
  };
}
