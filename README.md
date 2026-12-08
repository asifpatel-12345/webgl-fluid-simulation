# 🌊 WebGL Fluid Simulation

An interactive, real-time WebGL fluid and smoke simulation built with HTML, CSS, and JavaScript. Moving or dragging the cursor across the dark canvas generates vibrant, glowing neon fluid trails with dynamic curl, bloom shaders, and sunray lighting effects.

---

## ✨ Features

- **Real-Time Cursor Tracking:** Smooth fluid and smoke trails follow mouse movement (`hover`) and touch interactions.
- **Neon Bloom & Sunray Shaders:** High-contrast glowing particle dissipation on a pure `#000000` dark-mode canvas.
- **Customizable Physics:** Easily adjust curl/swirl intensity, splat radius, density dissipation, and bloom brightness in `script.js`.
- **Lightweight & Dependency-Free Setup:** Uses a single CDN import with modular `index.html`, `style.css`, and `script.js` files.

---

## 📁 Project Structure

```text
webgl-fluid-simulation/
├── index.html      # Canvas markup and WebGL fluid CDN import
├── style.css       # Fullscreen dark-mode layout and text overlay styling
├── script.js       # Fluid physics, bloom, and cursor configuration
└── README.md       # Project documentation