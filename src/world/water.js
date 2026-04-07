import * as THREE from 'three';
import { refs, CONFIG } from '../state.js';

export function createWater() {
    const waterGeometry = new THREE.PlaneGeometry(500, 500, 32, 32);

    const waterMaterial = new THREE.MeshPhongMaterial({
        color: CONFIG.colors.water,
        transparent: true,
        opacity: 0.7,
        shininess: 100,
        specular: 0xffffff,
        flatShading: true
    });

    refs.water = new THREE.Mesh(waterGeometry, waterMaterial);
    refs.water.rotation.x = -Math.PI / 2;
    refs.water.position.y = 0.5;
    refs.scene.add(refs.water);
}
