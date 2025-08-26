import * as THREE from 'three';

function createSky() {
  const loader = new THREE.TextureLoader();
  const texture = loader.load(
    // The path to your single skybox image
    '/textures/skybox/BlueSkySkybox.png',
  );

  // This is the crucial part!
  // We tell Three.js to map this 2D texture as a 360-degree panorama.
  texture.mapping = THREE.EquirectangularReflectionMapping;

  return texture;
}

export { createSky };
