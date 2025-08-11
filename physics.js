// physics.js - Menangani fisika mobil
import { CONFIG } from './config.js';

export class CarPhysics {
  constructor() {
    this.speed = 0;
    this.angle = 0;
    this.slideAngle = 0;
  }

  update(controls, gameState, currentTime) {
    const isDrifting = controls.isDrifting();
    const isDoubleDrift = gameState.checkDoubleDrift(isDrifting, currentTime);
    
    // Konstanta kontrol
    const friction = isDrifting ? CONFIG.DRIFT_FRICTION : CONFIG.FRICTION;
    const driftFactor = isDrifting ? 1.5 : 1.0;
    let turnRate = CONFIG.TURN_RATE;
    
    if (isDrifting) {
      turnRate = isDoubleDrift ? CONFIG.DOUBLE_DRIFT_TURN_RATE : CONFIG.DRIFT_TURN_RATE;
    }

    // Kontrol input
    if (controls.isPressed('w')) {
      this.speed = Math.min(this.speed + CONFIG.ACCELERATION, CONFIG.MAX_SPEED);
    }
    if (controls.isPressed('s')) {
      this.speed = Math.max(this.speed - CONFIG.ACCELERATION, -0.2);
    }
    if (!controls.isPressed('w') && !controls.isPressed('s')) {
      this.speed *= friction;
    }

    if (controls.isPressed('a')) this.angle += turnRate;
    if (controls.isPressed('d')) this.angle -= turnRate;

    // Drift physics
    if (isDrifting && Math.abs(this.speed) > 0.1) {
      if (controls.isPressed('a')) this.slideAngle += 0.08;
      if (controls.isPressed('d')) this.slideAngle -= 0.08;
      this.slideAngle = THREE.MathUtils.clamp(this.slideAngle, -Math.PI/3, Math.PI/3);
      this.speed *= 0.99;
    } else {
      this.slideAngle *= 0.95;
    }

    return {
      speed: this.speed,
      angle: this.angle,
      slideAngle: this.slideAngle,
      isDrifting,
      isDoubleDrift,
      driftFactor
    };
  }

  getMovementVector() {
    const actualAngle = this.angle + this.slideAngle;
    return {
      x: Math.sin(actualAngle) * this.speed,
      z: Math.cos(actualAngle) * this.speed
    };
  }

  checkBoundaries(car) {
    const boundaryLimit = CONFIG.BOUNDARY_LIMIT;
    
    if (Math.abs(car.position.x) > boundaryLimit - 1) {
      car.position.x = THREE.MathUtils.clamp(car.position.x, -boundaryLimit + 1, boundaryLimit - 1);
      this.speed *= -0.4;
    }
    if (Math.abs(car.position.z) > boundaryLimit - 1) {
      car.position.z = THREE.MathUtils.clamp(car.position.z, -boundaryLimit + 1, boundaryLimit - 1);
      this.speed *= -0.4;
    }
  }
}