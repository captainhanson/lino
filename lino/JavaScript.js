import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.querySelector('.webgl');
const scene = new THREE.Scene();
const sizes = { width: window.innerWidth, height: window.innerHeight };

const camera = new THREE.PerspectiveCamera(35, sizes.width / sizes.height, 0.1, 100);
camera.position.set(0, 0, 5); // Position camera to view the vinyl (adjust if model is too small/large)
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true }); // Alpha for transparent background
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Lighting: Essential for the model's textures to show properly
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

// Load the vinyl model
let vinyl; // Reference for rotation
const loader = new GLTFLoader();
loader.load('vinyl.glb', (gltf) => {
  vinyl = gltf.scene;
  vinyl.scale.set(1, 1, 1); // Scale if needed (e.g., 2,2,2 to make bigger)
  vinyl.position.set(0, 0, 0); // Center in scene
  scene.add(vinyl);
});

// Optional: Add mouse controls to orbit/rotate the view manually
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom = false; // Disable if you don't want zoom

// Resize handler
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  renderer.setSize(sizes.width, sizes.height);
});

// Scroll tracking
let scrollY = window.scrollY;
window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
});

// Animation loop
const clock = new THREE.Clock();
const animate = () => {
  requestAnimationFrame(animate);
  if (vinyl) {
    // Spin tied to scroll: Rotates only when/as you scroll
    vinyl.rotation.y = scrollY * 0.001; // Adjust 0.001 for speed (higher = faster spin)
    // Optional: Add subtle tilt: vinyl.rotation.x = scrollY * 0.0005;
  }
  controls.update();
  renderer.render(scene, camera);
};
animate();