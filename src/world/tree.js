import * as THREE from 'three';


export function createTree(){
    const tree = new THREE.Group();
    const trunkGeometry = new THREE.CylinderGeometry(0.2,0.2,1);
    const trunkMaterial = new THREE.MeshStandardMaterial({color:0x4d2d2a});
    const trunk  = new THREE.Mesh(trunkGeometry,trunkMaterial);

    tree.add(trunk);
    const leavesGeometry = new THREE.ConeGeometry(0.7,1.6,8);
    const leavesMaterial = new THREE.MeshStandardMaterial({color: 0x2d4c1e});
    const leaves = new THREE.Mesh(leavesGeometry,leavesMaterial);

    leaves.position.y = 1.25
    tree.add(leaves);

    return tree;


}