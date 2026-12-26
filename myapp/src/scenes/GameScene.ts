import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
  };
  private readonly speed = 250; // pixel mỗi giây

  constructor() {
    super('GameScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#0b2545');

    // Vẽ ô nhân vật 48x48 màu vàng ở chính giữa khung game
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;
    this.player = this.add.rectangle(centerX, centerY, 40, 40, 0xfbbf24);

    // Kiểm tra hệ thống bàn phím sẵn sàng (an toàn với strict TypeScript)
    const keyboard = this.input.keyboard;
    if (!keyboard) {
      throw new Error('Keyboard input is not available');
    }

    // Đăng ký 4 phím mũi tên + WASD
    this.cursors = keyboard.createCursorKeys();
    this.wasd = {
      W: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      A: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      S: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      D: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };
  }

  update(_time: number, delta: number) {
    let dx = 0;
    let dy = 0;

    // Cộng/trừ hướng theo phím đang được giữ
    if (this.cursors.left.isDown || this.wasd.A.isDown) dx -= 1;
    if (this.cursors.right.isDown || this.wasd.D.isDown) dx += 1;
    if (this.cursors.up.isDown || this.wasd.W.isDown) dy -= 1;
    if (this.cursors.down.isDown || this.wasd.S.isDown) dy += 1;

    if (dx === 0 && dy === 0) return;

    // Chống nhảy vọt khi đổi tab + đổi ms sang giây
    const dt = Math.min(delta, 50) / 1000;

    // Chuẩn hóa hướng để đi chéo không nhanh hơn đi thẳng
    const dir = new Phaser.Math.Vector2(dx, dy).normalize();
    this.player.x += dir.x * this.speed * dt;
    this.player.y += dir.y * this.speed * dt;

    // Giữ toàn bộ ô nhân vật nằm gọn trong khung
    const halfW = this.player.width / 2;
    const halfH = this.player.height / 2;
    this.player.x = Phaser.Math.Clamp(this.player.x, halfW, this.scale.width - halfW);
    this.player.y = Phaser.Math.Clamp(this.player.y, halfH, this.scale.height - halfH);
  }
}