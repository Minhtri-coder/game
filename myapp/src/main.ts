import Phaser from 'phaser';

class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#0b2545');
    this.add
      .text(400, 300, 'Hello Phaser!', { fontSize: '32px', color: '#ffffff' })
      .setOrigin(0.5);
  }
}

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'app',
  backgroundColor: '#1e1e2e',
  scene: [BootScene],
};

new Phaser.Game(config);