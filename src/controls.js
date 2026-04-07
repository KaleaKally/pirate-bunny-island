import * as THREE from 'three';
import { refs, gameState, CONFIG } from './state.js';
import { getTerrainHeight } from './world/terrain.js';

const keys = {
    forward:  false,
    backward: false,
    left:     false,
    right:    false
};

export const playerState = {
    speed: 8,
    velocity: new THREE.Vector3(),
    targetRotation: Math.PI
};

export function setupControls() {
    document.addEventListener('keydown', (e) => {
        switch (e.code) {
            case 'KeyW': case 'ArrowUp':    keys.forward  = true;  break;
            case 'KeyS': case 'ArrowDown':  keys.backward = true;  break;
            case 'KeyA': case 'ArrowLeft':  keys.left     = true;  break;
            case 'KeyD': case 'ArrowRight': keys.right    = true;  break;
        }
    });

    document.addEventListener('keyup', (e) => {
        switch (e.code) {
            case 'KeyW': case 'ArrowUp':    keys.forward  = false; break;
            case 'KeyS': case 'ArrowDown':  keys.backward = false; break;
            case 'KeyA': case 'ArrowLeft':  keys.left     = false; break;
            case 'KeyD': case 'ArrowRight': keys.right    = false; break;
        }
    });
}

export function updatePlayer(delta) {
    if (!gameState.player || gameState.inCombat) return;

    const speed = gameState.isRiding ? playerState.speed * 2 : playerState.speed;
    const moveDirection = new THREE.Vector3();

    if (keys.forward)  moveDirection.z -= 1;
    if (keys.backward) moveDirection.z += 1;
    if (keys.left)     moveDirection.x -= 1;
    if (keys.right)    moveDirection.x += 1;

    if (moveDirection.length() > 0) {
        moveDirection.normalize();

        const cameraDirection = new THREE.Vector3();
        refs.camera.getWorldDirection(cameraDirection);
        cameraDirection.y = 0;
        cameraDirection.normalize();

        const cameraRight = new THREE.Vector3();
        cameraRight.crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0)).normalize();

        const finalDirection = new THREE.Vector3();
        finalDirection.addScaledVector(cameraDirection, -moveDirection.z);
        finalDirection.addScaledVector(cameraRight, moveDirection.x);
        finalDirection.normalize();

        const boundary = CONFIG.world.islandSize * 0.45;

        if (gameState.isRiding && gameState.mountedOstrich) {
            const ostrich = gameState.mountedOstrich;
            const newPos = ostrich.position.clone();
            newPos.addScaledVector(finalDirection, speed * delta);
            const d = Math.sqrt(newPos.x * newPos.x + newPos.z * newPos.z);
            if (d < boundary) {
                newPos.y = getTerrainHeight(newPos.x, newPos.z);
                ostrich.position.copy(newPos);
            }
            ostrich.rotation.y = Math.atan2(finalDirection.x, finalDirection.z);
        } else {
            const newPos = gameState.player.position.clone();
            newPos.addScaledVector(finalDirection, speed * delta);
            const d = Math.sqrt(newPos.x * newPos.x + newPos.z * newPos.z);
            if (d < boundary) {
                newPos.y = getTerrainHeight(newPos.x, newPos.z) + 0.3;
                gameState.player.position.copy(newPos);
            }
            playerState.targetRotation = Math.atan2(finalDirection.x, finalDirection.z);
        }
    }

    if (!gameState.isRiding) {
        const diff = playerState.targetRotation - gameState.player.rotation.y;
        gameState.player.rotation.y += diff * 10 * delta;
    }

    const followTarget = new THREE.Vector3();
    if (gameState.isRiding && gameState.mountedOstrich) {
        gameState.mountedOstrich.getWorldPosition(followTarget);
        followTarget.y += 2;
    } else {
        gameState.player.getWorldPosition(followTarget);
    }

    const cameraOffset = new THREE.Vector3(0, 12, 18);
    refs.camera.position.lerp(followTarget.clone().add(cameraOffset), 8 * delta);
    refs.camera.lookAt(followTarget.clone().add(new THREE.Vector3(0, 2, 0)));
}
