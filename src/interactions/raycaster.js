import * as THREE from 'three';


export function initRaycaster(camera,trees){
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
   

function onMouseClick(event){
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const intersects = raycaster.intersectObjects(trees);
    if ( intersects.length > 0){
        const treeGroup = intersects[0].object.parent;
        treeGroup.children[1].material.color.set(0x00ff00);
    }
  }
  window.addEventListener('click', onMouseClick);
}   

