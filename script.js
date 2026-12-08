const canvas = document.getElementById('fluid-canvas');

// Fluid simulation initialize karein
WebGLFluid(canvas, {
  IMMEDIATE: true,          // Page load hote hi automatic splash dikhega
  TRIGGER: 'hover',         // Mouse move ('hover') ya 'click' par fluid chalega
  SIM_RESOLUTION: 128,      // Simulation quality
  DYE_RESOLUTION: 1024,     // Color detail resolution
  DENSITY_DISSIPATION: 0.97,// Smoke kitni der me gayab hoga
  VELOCITY_DISSIPATION: 0.98,
  PRESSURE: 0.8,
  PRESSURE_ITERATIONS: 20,
  CURL: 30,                 // Fluid me swirl/ghoomav kitna hoga
  SPLAT_RADIUS: 0.25,       // Mouse trail ki motai
  SPLAT_FORCE: 6000,        // Mouse move ki speed ka asar
  SHADING: true,            // 3D depth look ke liye
  COLORFUL: true,           // Automatic multi-color glow
  COLOR_UPDATE_SPEED: 10,
  PAUSED: false,
  BACK_COLOR: { r: 0, g: 0, b: 0 }, // Pure black background
  TRANSPARENT: false,
  BLOOM: true,              // Neon glow effect (screenshot jaisa)
  BLOOM_ITERATIONS: 8,
  BLOOM_RESOLUTION: 256,
  BLOOM_INTENSITY: 0.8,     // Glow ki chamak
  BLOOM_THRESHOLD: 0.6,
  BLOOM_SOFT_KNEE: 0.7,
  SUNRAYS: true,
  SUNRAYS_RESOLUTION: 196,
  SUNRAYS_WEIGHT: 1.0
});