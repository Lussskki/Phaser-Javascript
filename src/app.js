import Phaser from "phaser";

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: "#1e1e1e",
  physics: {
    default: "arcade",
    arcade: { gravity: { y: 0 }, debug: false }
  },
  scene: { preload, create, update }
};

new Phaser.Game(config);

let player;
let cursors;
const speed = 200;

function preload() {
  this.load.spritesheet("player", "/assets/bird1.png", {
    frameWidth: 118,
    frameHeight: 138
  });
}

function create() {
  this.anims.create({
    key: "fly",
    frames: this.anims.generateFrameNumbers("player", { start: 0, end: 7 }),
    frameRate: 10,
    repeat: -1
  });

  player = this.physics.add.sprite(400, 300, "player");
  player.setScale(2);
  player.setCollideWorldBounds(true);
  player.play("fly");

  cursors = this.input.keyboard.createCursorKeys();
}

function update() {
  // Reset velocity every frame
  player.setVelocity(0);

  if (cursors.left.isDown) player.setVelocityX(-speed);
  else if (cursors.right.isDown) player.setVelocityX(speed);

  if (cursors.up.isDown) player.setVelocityY(-speed);
  else if (cursors.down.isDown) player.setVelocityY(speed);
}