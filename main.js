// main.js - File utama
import { CONFIG } from './config.js';
import { loadGLBFile, createEnhancedFallbackCar, createFallbackCar } from './carLoader.js';
import { createCurvedTrack, createMapBoundaries } from './trackBuilder.js';
import { EffectsManager } from './effects.js';
import { Controls } from './controls.js';
import { CameraController } from './camera.js';
import { GameState } from './gameState.js';
import { UIManager } from './ui.js';
import { CarPhysics } from './physics.js';

// Inisialisasi Three.js
const canvas = document.getElementById('game');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

// Inisialisasi sistem game
let car;
const uiManager = new UIManager();
const controls = new Controls();
const gameState = new GameState();
const carPhysics = new CarPhysics();
let cameraController;
let effectsManager;

// Setup lighting
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7.5);
scene.add(light);
const ambient = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambient);

function startGame() {
  // Buat track dan environment
  const track = createCurvedTrack();
  scene.add(track);
  
  const boundaries = createMapBoundaries(300);
  scene.add(boundaries);
  
  // Inisialisasi sistem yang memerlukan scene
  effectsManager = new EffectsManager(scene);
  cameraController = new CameraController(camera);
}

// Mulai loading dengan animasi typing
uiManager.startTypingAnimation(startGame);

console.log('Mencoba load mobil.glb...');

// Load mobil
loadGLBFile('assets/MOBIL 1.glb')
  .then((glbScene) => {
    uiManager.updateLoadingText(' ');
    
    if (glbScene) {
      car = glbScene;
    } else {
      console.warn('⚠ GLB kosong, menggunakan fallback car...');
      car = createEnhancedFallbackCar();
    }

    car.scale.set(1.5, 1.5, 1.5);
    car.position.set(0, 0, 0);
    car.rotation.y = Math.PI;
    scene.add(car);
    window.car = car;

    setTimeout(() => uiManager.hideLoadingScreen(), 500);
  })
  .catch(() => {
    console.log('🚗 Gagal load GLB, menggunakan fallback car...');
    uiManager.updateLoadingText('Using fallback car...');
    
    car = createFallbackCar();
    car.scale.set(1.5, 1.5, 1.5);
    car.position.set(0, 0, 0);
    car.rotation.y = Math.PI;
    scene.add(car);
    window.car = car;

    setTimeout(() => uiManager.hideLoadingScreen(), 1000);
  });

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  if (!car || !effectsManager || !cameraController) {
    renderer.render(scene, camera);
    return;
  }

  const currentTime = performance.now();
  
  // Update fisika mobil
  const physicsData = carPhysics.update(controls, gameState, currentTime);
  const movement = carPhysics.getMovementVector();
  
  // Update score drift
  gameState.updateDriftScore(physicsData.speed, physicsData.isDrifting);
  
  // Buat efek drift
  effectsManager.createDriftEffect(car, physicsData.angle, physicsData.isDrifting, physicsData.speed);
  
  // Update partikel asap
  effectsManager.updateSmokeParticles();
  
  // Update posisi mobil
  car.rotation.y = physicsData.angle;
  car.position.x += movement.x * physicsData.driftFactor;
  car.position.z += movement.z * physicsData.driftFactor;
  
  // Cek batas arena
  carPhysics.checkBoundaries(car);
  
  // Update kamera
  cameraController.update(car, physicsData.angle);

  renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
