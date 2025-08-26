import * as THREE from 'three';
import { createGround } from './world/ground';
import { createSky } from './world/sky';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createTree } from './world/tree';
import { initRaycaster } from './interactions/raycaster';
import { fogColor, near, far } from './interactions/createFog';

const scene = new THREE.Scene();
const ground = createGround();
const trees = [];

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const skyTexture = createSky();
scene.background = skyTexture
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.setY(10);
camera.position.setZ(30);
scene.fog = new THREE.Fog(fogColor, near, far)

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', resize);
const controls = new OrbitControls(camera, renderer.domElement)


for (let i = 0; i < 50; i++) {
  const tree = createTree();
  tree.position.x = (Math.random() - 0.5) * 40;
  tree.position.z = (Math.random() - 0.5) * 40;
  tree.position.y = 0.5;

  scene.add(tree)
  trees.push(tree)
}

initRaycaster(camera,trees)


renderer.render(scene, camera);

scene.add(ground)

const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(5, 5, 5);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(pointLight, ambientLight);

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();
