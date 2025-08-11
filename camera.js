// camera.js - Menangani kontrol kamera
import { CONFIG } from './config.js';

export class CameraController {
  constructor(camera) {
    this.camera = camera;
    this.cameraAngleX = Math.PI;
    this.cameraAngleY = 0.5;
    this.cameraDistance = CONFIG.CAMERA_DISTANCE;
    this.isManualCamera = false;
    this.lastMouseMove = performance.now();
    
    this.setupMouseControls();
  }

  setupMouseControls() {
    document.addEventListener('mousemove', (e) => {
      if (e.buttons === 1) { // Left click
        this.isManualCamera = true;
        this.lastMouseMove = performance.now();
        this.cameraAngleX -= e.movementX * 0.005;
        this.cameraAngleY = THREE.MathUtils.clamp(
          this.cameraAngleY + e.movementY * 0.005,
          CONFIG.MIN_CAMERA_Y,
          CONFIG.MAX_CAMERA_Y
        );
      }
    });
  }

  update(car, carAngle) {
    const currentTime = performance.now();
    
    const cameraOffset = new THREE.Vector3(
      Math.sin(this.cameraAngleX) * Math.cos(this.cameraAngleY),
      Math.sin(this.cameraAngleY),
      Math.cos(this.cameraAngleX) * Math.cos(this.cameraAngleY)
    ).multiplyScalar(this.cameraDistance);

    if (!this.isManualCamera || currentTime - this.lastMouseMove > CONFIG.CAMERA_TIMEOUT) {
      this.isManualCamera = false;
      
      this.cameraAngleX = THREE.MathUtils.lerp(
        this.cameraAngleX,
        carAngle + Math.PI,
        CONFIG.CAMERA_LERP_SPEED
      );
      this.cameraAngleY = THREE.MathUtils.lerp(this.cameraAngleY, 0.5, CONFIG.CAMERA_LERP_SPEED);
    }

    this.camera.position.copy(car.position).add(cameraOffset);
    this.camera.lookAt(car.position);
  }
}
