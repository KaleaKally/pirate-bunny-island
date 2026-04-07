import * as THREE from 'three';
import { refs, gameState, CONFIG } from '../state.js';
import { getTerrainHeight, getRandomIslandPosition } from '../world/terrain.js';
import { showPrompt, hidePrompt, showMessage, hideMessage } from '../ui.js';

function createOstrich() {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.8, 8, 6), bodyMat);
    body.scale.set(1, 0.8, 1.3);
    body.position.y = 1.5;
    body.castShadow = true;
    group.add(body);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 2, 6), bodyMat);
    neck.position.set(0, 2.5, 0.5);
    neck.rotation.x = 0.3;
    group.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 6, 4), bodyMat);
    head.position.set(0, 3.4, 0.7);
    group.add(head);

    const beak = new THREE.Mesh(
        new THREE.ConeGeometry(0.1, 0.3, 4),
        new THREE.MeshLambertMaterial({ color: 0xFFA500 })
    );
    beak.position.set(0, 3.4, 1);
    beak.rotation.x = Math.PI / 2;
    group.add(beak);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const leftEye  = new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 4), eyeMat);
    leftEye.position.set(-0.15, 3.5, 0.85);
    group.add(leftEye);
    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 4), eyeMat);
    rightEye.position.set(0.15, 3.5, 0.85);
    group.add(rightEye);

    const legMat = new THREE.MeshLambertMaterial({ color: 0xFFA500 });
    const legGeo = new THREE.CylinderGeometry(0.08, 0.06, 1.5, 4);
    const leftLeg  = new THREE.Mesh(legGeo, legMat);
    leftLeg.position.set(-0.3, 0.5, 0.3);
    group.add(leftLeg);
    const rightLeg = new THREE.Mesh(legGeo, legMat);
    rightLeg.position.set(0.3, 0.5, 0.3);
    group.add(rightLeg);

    const featherMat = new THREE.MeshLambertMaterial({ color: 0x333333 });
    for (let i = 0; i < 3; i++) {
        const feather = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 4), featherMat);
        feather.position.set((i - 1) * 0.15, 1.8, -0.8);
        feather.rotation.x = 0.5;
        group.add(feather);
    }

    return group;
}

export function createOstriches() {
    const ostrichCount = 4;
    for (let i = 0; i < ostrichCount; i++) {
        const pos = getRandomIslandPosition();
        if (pos) {
            const ostrich = createOstrich();
            ostrich.position.copy(pos);
            ostrich.position.y = getTerrainHeight(pos.x, pos.z) || 0;
            ostrich.userData = {
                isOstrich: true,
                wanderAngle: Math.random() * Math.PI * 2,
                wanderTimer: 0
            };
            refs.scene.add(ostrich);
            gameState.ostriches.push(ostrich);
        }
    }
}

export function updateOstriches(delta, time) {
    gameState.ostriches.forEach(ostrich => {
        if (!ostrich.userData.isOstrich) return;
        if (gameState.mountedOstrich === ostrich) return;

        ostrich.userData.wanderTimer += delta;

        if (ostrich.userData.wanderTimer > 3) {
            ostrich.userData.wanderAngle += (Math.random() - 0.5) * Math.PI;
            ostrich.userData.wanderTimer = 0;
        }

        const moveSpeed = 4;
        const newPos = ostrich.position.clone();
        newPos.x += Math.sin(ostrich.userData.wanderAngle) * moveSpeed * delta;
        newPos.z += Math.cos(ostrich.userData.wanderAngle) * moveSpeed * delta;

        const boundary = CONFIG.world.islandSize * 0.4;
        const dist = Math.sqrt(newPos.x * newPos.x + newPos.z * newPos.z);
        if (dist < boundary) {
            const terrainHeight = getTerrainHeight(newPos.x, newPos.z);
            if (terrainHeight > 0.5) {
                newPos.y = terrainHeight;
                ostrich.position.copy(newPos);
                ostrich.rotation.y = ostrich.userData.wanderAngle;
            }
        }

        // Animate legs (children indices 6 and 7 are the legs)
        ostrich.children[6].rotation.x =  Math.sin(time * 10) * 0.3;
        ostrich.children[7].rotation.x = -Math.sin(time * 10) * 0.3;
    });
}

export function checkOstrichInteraction() {
    if (!gameState.player || gameState.isRiding) return;

    for (const ostrich of gameState.ostriches) {
        const dist = gameState.player.position.distanceTo(ostrich.position);
        if (dist < 3) {
            showPrompt('Press E to ride ostrich');
            document.addEventListener('keydown', function onKey(e) {
                if (e.code === 'KeyE') {
                    mountOstrich(ostrich);
                    document.removeEventListener('keydown', onKey);
                }
            }, { once: true });
            return;
        }
    }

    hidePrompt();
}

function mountOstrich(ostrich) {
    gameState.isRiding = true;
    gameState.mountedOstrich = ostrich;
    ostrich.userData.isBeingRidden = true;

    refs.scene.remove(gameState.player);
    ostrich.add(gameState.player);
    gameState.player.position.set(0, 1.9, -0.6);
    gameState.player.rotation.set(0, 0, 0);

    showMessage('Riding ostrich! Press E to dismount');

    document.addEventListener('keydown', function onKey(e) {
        if (e.code === 'KeyE') {
            dismountOstrich();
            document.removeEventListener('keydown', onKey);
        }
    }, { once: true });
}

function dismountOstrich() {
    if (!gameState.mountedOstrich) return;

    const worldPos = new THREE.Vector3();
    gameState.mountedOstrich.getWorldPosition(worldPos);

    gameState.mountedOstrich.remove(gameState.player);
    refs.scene.add(gameState.player);

    worldPos.x += 2;
    worldPos.y = getTerrainHeight(worldPos.x, worldPos.z) + 0.3;
    gameState.player.position.copy(worldPos);
    gameState.player.rotation.set(0, 0, 0);

    gameState.mountedOstrich.userData.isBeingRidden = false;
    gameState.isRiding = false;
    gameState.mountedOstrich = null;

    hideMessage();
}
