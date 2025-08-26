import * as THREE from 'three';

export function createGround(){
    const groundGeometry = new THREE.PlaneGeometry(50,50,10,10)
const groundMaterial = new THREE.MeshStandardMaterial({color:0x00ff00, flatShading:true})
const groundMesh = new THREE.Mesh(groundGeometry,groundMaterial)
groundMesh.rotation.x = -Math.PI/2

const position = groundGeometry.attributes.position;
const vertex = new THREE.Vector3();

for (let i=0; i< position.count; i++){
  vertex.fromBufferAttribute(position,i);
  vertex.z += Math.random();
  position.setXYZ(i,vertex.x,vertex.y,vertex.z)
}

position.needsUpdate = true;

return groundMesh;
}
