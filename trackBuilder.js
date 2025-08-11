// trackBuilder.js - Menangani pembuatan track dan environment
import { CONFIG } from './config.js';

// Sirkuit bentuk kompleks dari path
export function createCurvedTrack() {
  const SCALE = CONFIG.TRACK_SCALE;
  const pathPoints = [
   [0, 0], [30, 0], [60, 0],
   
   // Double chicane
   [70, 10], [65, 20], [70, 30],
   [65, 35], [70, 40], [65, 45],
   
   // Hairpin ekstrim
   [75, 50], [70, 55], [60, 58], [50, 55],
   [45, 50], [48, 45], [50, 40],
   
   // S-bend kompleks
   [40, 40], [30, 45], [20, 40], [10, 45],
   [0, 40], [-10, 45], [-20, 40],
   
   // Loop besar dengan banking
   [0, 60], [-20, 70], [-40, 75],
   [-60, 70], [-75, 50], [-80, 30],
   [-75, 10], [-70, 0],
   
   // Snake section
   [-60, -10], [-50, -15], [-60, -20],
   [-50, -25], [-60, -30], [-50, -35],
   [-60, -40], [-50, -45],
   
   // Technical maze
   [-30, -50], [-10, -55], [10, -50],
   [20, -45], [15, -40], [20, -35],
   [15, -30], [20, -25], [15, -20],
   
   // Sprint finish dengan mini chicane
   [10, -15], [5, -10], [0, -5],
   [-5, -2], [0, 0]// loop
  ].map(([x, z]) => [x * SCALE, z * SCALE]);

   const trackGroup = new THREE.Group();
  const trackWidth = CONFIG.TRACK_WIDTH;
  const colors = CONFIG.COLORS;

  pathPoints.forEach(([cx, cz], i) => {
    if (i < pathPoints.length - 1) {
      const [nx, nz] = pathPoints[i + 1];
      const dx = nx - cx;
      const dz = nz - cz;
      const length = Math.sqrt(dx * dx + dz * dz);

      // Buat aspal berbentuk persegi panjang di antara dua titik path
      const asphaltGeom = new THREE.BoxGeometry(trackWidth, 0.18, length);
      const asphalt = new THREE.Mesh(
        asphaltGeom,
        new THREE.MeshStandardMaterial({ 
          color: colors.TRACK_ASPHALT,
          roughness: 0.9,
          metalness: 0.1
        })
      );
      asphalt.position.set((cx + nx) / 2, -0.19, (cz + nz) / 2);

      // Rotasi aspal agar mengikuti arah path
      asphalt.rotation.y = Math.atan2(dx, dz);

      trackGroup.add(asphalt);

      // Tambahkan marka jalan
      const lineWidth = 0.1;
      const lineHeight = 0.01;
      const lineLength = length * 0.96;
      const lineMaterial = new THREE.MeshStandardMaterial({ color: colors.TRACK_LINE });

      // Kiri
      const leftLine = new THREE.Mesh(
        new THREE.BoxGeometry(lineWidth, lineHeight, lineLength),
        lineMaterial
      );
      leftLine.position.set((cx + nx) / 2, -0.18 + 0.01, (cz + nz) / 2);
      leftLine.rotation.y = Math.atan2(dx, dz);
      leftLine.position.x += Math.cos(leftLine.rotation.y) * (-trackWidth / 2 + lineWidth / 2);
      leftLine.position.z += Math.sin(leftLine.rotation.y) * (-trackWidth / 2 + lineWidth / 2);
      trackGroup.add(leftLine);

      // Kanan
      const rightLine = new THREE.Mesh(
        new THREE.BoxGeometry(lineWidth, lineHeight, lineLength),
        lineMaterial
      );
      rightLine.position.set((cx + nx) / 2, -0.18 + 0.01, (cz + nz) / 2);
      rightLine.rotation.y = Math.atan2(dx, dz);
      rightLine.position.x += Math.cos(rightLine.rotation.y) * (trackWidth / 2 - lineWidth / 2);
      rightLine.position.z += Math.sin(rightLine.rotation.y) * (trackWidth / 2 - lineWidth / 2);
      trackGroup.add(rightLine);

      // Tengah (putus-putus hanya setiap 2 tile)
      if (i % 2 === 0) {
        const centerLine = new THREE.Mesh(
          new THREE.BoxGeometry(lineWidth, lineHeight, length * 0.5),
          lineMaterial
        );
        centerLine.position.set((cx + nx) / 2, -0.18 + 0.015, (cz + nz) / 2);
        centerLine.rotation.y = Math.atan2(dx, dz);
        trackGroup.add(centerLine);
      }
    }
  });
  
  return trackGroup;
}

export function createMapBoundaries(size = 200) {
  const boundaries = new THREE.Group();
  const wallHeight = 2;
  const wallThickness = 1;
  const wallMaterial = new THREE.MeshStandardMaterial({ 
    color: CONFIG.COLORS.WALL,
    roughness: 0.8,
    metalness: 0.2
  });

  // Dinding depan dan belakang
  for (let x = -size; x <= size; x += 2) {
    const front = new THREE.Mesh(new THREE.BoxGeometry(2, wallHeight, wallThickness), wallMaterial);
    front.position.set(x, wallHeight / 2, -size - wallThickness / 2);
    boundaries.add(front);

    const back = new THREE.Mesh(new THREE.BoxGeometry(2, wallHeight, wallThickness), wallMaterial);
    back.position.set(x, wallHeight / 2, size + wallThickness / 2);
    boundaries.add(back);
  }

  // Dinding kiri dan kanan
  for (let z = -size; z <= size; z += 2) {
    const left = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, 2), wallMaterial);
    left.position.set(-size - wallThickness / 2, wallHeight / 2, z);
    boundaries.add(left);

    const right = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, 2), wallMaterial);
    right.position.set(size + wallThickness / 2, wallHeight / 2, z);
    boundaries.add(right);
  }
  
  return boundaries;
}