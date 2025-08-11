// controls.js - Menangani input kontrol
export class Controls {
  constructor() {
    this.keys = {};
    this.setupEventListeners();
  }

  setupEventListeners() {
    document.addEventListener('keydown', e => this.keys[e.key.toLowerCase()] = true);
    document.addEventListener('keyup', e => this.keys[e.key.toLowerCase()] = false);

    // Event listeners untuk mouse
    document.addEventListener('mousedown', (e) => {
      if (e.button === 2) this.keys['Mouse2'] = true;
    });

    document.addEventListener('mouseup', (e) => {
      if (e.button === 2) this.keys['Mouse2'] = false;
    });

    document.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  isPressed(key) {
    return this.keys[key];
  }

  isDrifting() {
    return this.keys[' '] || this.keys['Mouse2'];
  }
}