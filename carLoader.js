// carLoader.js - Menangani loading dan pembuatan mobil
import { CONFIG } from './config.js';

// Load mobil GLB pakai THREE.GLTFLoader global
export async function loadGLBFile(url) {
  return new Promise((resolve, reject) => {
    const loader = new THREE.GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        console.log('✅ GLB berhasil dimuat:', url);
        resolve(gltf.scene); // return objek mobil
      },
      (xhr) => {
        console.log(`📦 Loading mobil: ${ (xhr.loaded / xhr.total * 100).toFixed(1) }%`);
      },
      (error) => {
        console.error('❌ Gagal load GLB:', error);
        reject(error);
      }
    );
  });
}

// Fungsi fallback car (tetap sama seperti versi kamu)
export function createEnhancedFallbackCar() {
  const carGroup = new THREE.Group();
  const colors = CONFIG.COLORS;
  
  // Body utama
  const bodyGeometry = new THREE.BoxGeometry(2, 0.5, 4);
  const bodyMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.CAR_BODY,
    metalness: 0.7,
    roughness: 0.3
  });
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  body.position.y = 0.5;
  carGroup.add(body);
  
  // Front bumper dengan bentuk sporty
  const frontBumperGeometry = new THREE.BoxGeometry(2.3, 0.25, 0.5);
  const frontBumperMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.CAR_BUMPER,
    metalness: 0.8,
    roughness: 0.2
  });
  const frontBumper = new THREE.Mesh(frontBumperGeometry, frontBumperMaterial);
  frontBumper.position.set(0, 0.25, 2.2);
  carGroup.add(frontBumper);
  
  // Rear bumper
  const rearBumperGeometry = new THREE.BoxGeometry(2.3, 0.25, 0.4);
  const rearBumper = new THREE.Mesh(rearBumperGeometry, frontBumperMaterial);
  rearBumper.position.set(0, 0.25, -2.1);
  carGroup.add(rearBumper);
  
  // Cabin/Atap dengan design yang lebih sleek
  const cabinGeometry = new THREE.BoxGeometry(1.4, 0.6, 2.5);
  const cabinMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.CAR_CABIN,
    metalness: 0.9,
    roughness: 0.1
  });
  const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
  cabin.position.set(0, 1.05, -0.3);
  carGroup.add(cabin);
  
  // Windshield depan
  const windshieldGeometry = new THREE.BoxGeometry(1.3, 0.55, 0.05);
  const windshieldMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.WINDSHIELD,
    transparent: true,
    opacity: 0.25,
    metalness: 0,
    roughness: 0
  });
  const windshield = new THREE.Mesh(windshieldGeometry, windshieldMaterial);
  windshield.position.set(0, 1.05, 1);
  windshield.rotation.x = -0.1;
  carGroup.add(windshield);
  
  // Windshield belakang
  const rearWindshield = new THREE.Mesh(windshieldGeometry, windshieldMaterial);
  rearWindshield.position.set(0, 1.05, -1.6);
  rearWindshield.rotation.x = 0.1;
  carGroup.add(rearWindshield);
  
  // Side windows
  const sideWindowGeometry = new THREE.BoxGeometry(0.05, 0.4, 1.8);
  const leftWindow = new THREE.Mesh(sideWindowGeometry, windshieldMaterial);
  leftWindow.position.set(-0.68, 1.05, -0.3);
  carGroup.add(leftWindow);
  
  const rightWindow = new THREE.Mesh(sideWindowGeometry, windshieldMaterial);
  rightWindow.position.set(0.68, 1.05, -0.3);
  carGroup.add(rightWindow);
  
  // Headlights yang lebih realistis
  const headlightGeometry = new THREE.SphereGeometry(0.2, 12, 12);
  const headlightMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.HEADLIGHT,
    emissive: 0x444444,
    metalness: 0.1,
    roughness: 0.1
  });
  
  const leftHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
  leftHeadlight.position.set(-0.8, 0.6, 1.9);
  leftHeadlight.scale.set(0.8, 1, 1.2);
  carGroup.add(leftHeadlight);
  
  const rightHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
  rightHeadlight.position.set(0.8, 0.6, 1.9);
  rightHeadlight.scale.set(0.8, 1, 1.2);
  carGroup.add(rightHeadlight);
  
  // Taillights
  const taillightGeometry = new THREE.BoxGeometry(0.3, 0.15, 0.1);
  const taillightMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.TAILLIGHT,
    emissive: 0x330000,
    metalness: 0.1,
    roughness: 0.2
  });
  
  const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
  leftTaillight.position.set(-0.85, 0.6, -2.05);
  carGroup.add(leftTaillight);
  
  const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
  rightTaillight.position.set(0.85, 0.6, -2.05);
  carGroup.add(rightTaillight);
  
  // Roda dengan detail lebih baik
  const wheelGeometry = new THREE.CylinderGeometry(0.35, 0.35, 0.25, 16);
  const wheelMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x1a1a1a,
    metalness: 0.1,
    roughness: 0.9
  });
  
  // Pelek dengan design sporty
  const rimGeometry = new THREE.CylinderGeometry(0.28, 0.28, 0.2, 16);
  const rimMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xcccccc,
    metalness: 0.9,
    roughness: 0.1
  });
  
  // Spoke pattern untuk pelek
  const spokeGeometry = new THREE.BoxGeometry(0.03, 0.02, 0.45);
  const spokeMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x888888,
    metalness: 0.8,
    roughness: 0.2
  });
  
  const wheelPositions = [
    [-1.15, 0.35, 1.3], [1.15, 0.35, 1.3],
    [-1.15, 0.35, -1.3], [1.15, 0.35, -1.3]
  ];
  
  wheelPositions.forEach((pos, index) => {
    // Ban
    const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel.position.set(...pos);
    wheel.rotation.z = Math.PI / 2;
    carGroup.add(wheel);
    
    // Pelek
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.position.set(...pos);
    rim.rotation.z = Math.PI / 2;
    carGroup.add(rim);
    
    // Spokes (5 spoke design)
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(spokeGeometry, spokeMaterial);
      spoke.position.set(...pos);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = (i * Math.PI * 2) / 5;
      carGroup.add(spoke);
    }
  });
  
  // Rear spoiler yang lebih agresif
  const spoilerGeometry = new THREE.BoxGeometry(1.6, 0.08, 0.4);
  const spoilerMaterial = new THREE.MeshStandardMaterial({ 
    color: colors.CAR_BUMPER,
    metalness: 0.8,
    roughness: 0.2
  });
  const spoiler = new THREE.Mesh(spoilerGeometry, spoilerMaterial);
  spoiler.position.set(0, 1.3, -1.9);
  carGroup.add(spoiler);
  
  // Spoiler supports
  const supportGeometry = new THREE.BoxGeometry(0.05, 0.3, 0.05);
  const leftSupport = new THREE.Mesh(supportGeometry, spoilerMaterial);
  leftSupport.position.set(-0.6, 1.15, -1.9);
  carGroup.add(leftSupport);
  
  const rightSupport = new THREE.Mesh(supportGeometry, spoilerMaterial);
  rightSupport.position.set(0.6, 1.15, -1.9);
  carGroup.add(rightSupport);
  
  // Side mirrors
  const mirrorGeometry = new THREE.BoxGeometry(0.08, 0.06, 0.12);
  const mirrorMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x333333,
    metalness: 0.9,
    roughness: 0.1
  });
  
  const leftMirror = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
  leftMirror.position.set(-1.1, 0.9, 0.8);
  carGroup.add(leftMirror);
  
  const rightMirror = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
  rightMirror.position.set(1.1, 0.9, 0.8);
  carGroup.add(rightMirror);
  
  // Racing stripes
  const stripeGeometry = new THREE.BoxGeometry(0.15, 0.01, 3.8);
  const stripeMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xffffff,
    metalness: 0.1,
    roughness: 0.8
  });
  
  const leftStripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
  leftStripe.position.set(-0.3, 0.76, 0);
  carGroup.add(leftStripe);
  
  const rightStripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
  rightStripe.position.set(0.3, 0.76, 0);
  carGroup.add(rightStripe);
  
  return carGroup;
}

export function createFallbackCar() {
  // Implementasi mobil fallback sederhana jika diperlukan
  return createEnhancedFallbackCar();
}