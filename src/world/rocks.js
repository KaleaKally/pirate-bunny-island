import * as THREE from 'three';
import { refs } from '../state.js';
import { getTerrainHeight, getRandomForestPosition } from './terrain.js';

export function createRocks() {
    const rockCount = 20;

    for (let i = 0; i < rockCount; i++) {
        const pos = getRandomForestPosition();
        if (pos) {
            const size = 0.5 + Math.random() * 1;
            const geo = new THREE.DodecahedronGeometry(size, 0);
            const mat = new THREE.MeshLambertMaterial({ color: 0x808080, flatShading: true });
            const rock = new THREE.Mesh(geo, mat);
            rock.position.copy(pos);
            rock.position.y = getTerrainHeight(pos.x, pos.z) || 0;
            rock.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );
            rock.scale.y = 0.5 + Math.random() * 0.5;
            rock.castShadow = true;
            refs.scene.add(rock);
        }
    }
}
