// config.js - Konfigurasi global aplikasi
export const CONFIG = {
  // Kontrol mobil
  ACCELERATION: 0.03,
  MAX_SPEED: 0.6,
  FRICTION: 0.98,
  DRIFT_FRICTION: 0.5,
  TURN_RATE: 0.03,
  DRIFT_TURN_RATE: 0.040,
  DOUBLE_DRIFT_TURN_RATE: 0.07,
  
  // Kamera
  CAMERA_LERP_SPEED: 0.05,
  CAMERA_DISTANCE: 10,
  MIN_CAMERA_Y: 0.1,
  MAX_CAMERA_Y: Math.PI / 2,
  CAMERA_TIMEOUT: 1000,
  
  // Track
  TRACK_SCALE: 3,
  TRACK_WIDTH: 10,
  
  // Visual
  BOUNDARY_LIMIT: 500,
  MAX_SKID_MARKS: 300,
  SMOKE_PARTICLE_CHANCE: 0.3,
  
  // Loading
  LOADING_TEXT: "Initializing Pixel Drift...",
  TYPING_SPEED: 100,
  
  // Colors
  COLORS: {
    CAR_BODY: 0xff1744,
    CAR_CABIN: 0x1a1a1a,
    CAR_BUMPER: 0x111111,
    WINDSHIELD: 0x4a90e2,
    HEADLIGHT: 0xffffff,
    TAILLIGHT: 0xff0000,
    TRACK_ASPHALT: 0x444444,
    TRACK_LINE: 0xffff00,
    WALL: 0x222222,
    SKID_MARK: 0x111111
  }
};