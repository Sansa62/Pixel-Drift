// effects.js - Menangani efek visual seperti asap dan skid marks
import { CONFIG } from './config.js';

export class EffectsManager {
  constructor(scene) {
    this.scene = scene;
    this.skidMarks = [];
    this.smokeParticles = [];
  }

  createSkidMark(position) {
    const geometry = new THREE.PlaneGeometry(0.15, 0.6);
    const material = new THREE.MeshBasicMaterial({ 
      color: CONFIG.COLORS.SKID_MARK, 
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });
    const mark = new THREE.Mesh(geometry, material);
    mark.rotation.x = -Math.PI / 2;
    mark.position.copy(position);
    this.scene.add(mark);
    this.skidMarks.push(mark);
    
    if (this.skidMarks.length > CONFIG.MAX_SKID_MARKS) {
      const old = this.skidMarks.shift();
      this.scene.remove(old);
    }
  }

  createSmokeParticle(position) {
    const geometry = new THREE.SphereGeometry(0.15, 6, 6);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
    });
    const particle = new THREE.Mesh(geometry, material);
    particle.position.copy(position);
    particle.position.y += 0.1;
    this.scene.add(particle);
    this.smokeParticles.push({ mesh: particle, life: 1.0 });
  }

  updateSmokeParticles() {
    for (let i = this.smokeParticles.length - 1; i >= 0; i--) {
      const p = this.smokeParticles[i];
      p.mesh.position.y += 0.02;
      p.mesh.scale.multiplyScalar(1.02); // Asap mengembang
      p.mesh.material.opacity -= 0.03;
      p.life -= 0.03;

      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.smokeParticles.splice(i, 1);
      }
    }
  }

  // Method untuk membuat efek drift
  createDriftEffect(car, angle, isDrifting, speed) {
    if (isDrifting && Math.abs(speed) > 0.1) {
      const leftWheel = new THREE.Vector3(-0.6, 0.1, 1.2)
        .applyAxisAngle(new THREE.Vector3(0,1,0), angle)
        .add(car.position);
      const rightWheel = new THREE.Vector3(0.6, 0.1, 1.2)
        .applyAxisAngle(new THREE.Vector3(0,1,0), angle)
        .add(car.position);
      
      if (Math.random() < CONFIG.SMOKE_PARTICLE_CHANCE) {
        this.createSmokeParticle(leftWheel);
        this.createSmokeParticle(rightWheel);
      }

      this.createSkidMark(new THREE.Vector3(-0.6, 0, 1.2)
        .applyAxisAngle(new THREE.Vector3(0,1,0), angle)
        .add(car.position));
      this.createSkidMark(new THREE.Vector3(0.6, 0, 1.2)
        .applyAxisAngle(new THREE.Vector3(0,1,0), angle)
        .add(car.position));
    }
  }
}