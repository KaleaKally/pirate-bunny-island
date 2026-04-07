import * as THREE from 'three';
import { refs, gameState, CONFIG } from '../state.js';
import { getTerrainHeight } from '../world/terrain.js';
import { showMessage, showPrompt, showWinScreen } from '../ui.js';

function createTreasure() {
    const group = new THREE.Group();

    const woodMat = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
    const goldMat = new THREE.MeshLambertMaterial({ color: CONFIG.colors.gold });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), woodMat);
    body.position.y = 0.4;
    body.castShadow = true;
    group.add(body);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.3, 0.8), woodMat);
    lid.position.y = 0.9;
    lid.castShadow = true;
    group.add(lid);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 0.9), goldMat);
    trim.position.y = 0.85;
    group.add(trim);

    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 0.1), goldMat);
    lock.position.set(0, 0.7, 0.4);
    group.add(lock);

    group.userData = { isTreasure: true, collected: false, sparkleTime: 0 };
    return group;
}

function createShip() {
    const group = new THREE.Group();

    const hullShape = new THREE.Shape();
    hullShape.moveTo(-4, 0);
    hullShape.lineTo(-3, -1);
    hullShape.lineTo(3, -1);
    hullShape.lineTo(4, 0);
    hullShape.lineTo(4, 1.5);
    hullShape.lineTo(-4, 1.5);
    hullShape.closePath();

    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
        depth: 2,
        bevelEnabled: true,
        bevelThickness: 0.2,
        bevelSize: 0.1
    });
    const hull = new THREE.Mesh(hullGeo, new THREE.MeshLambertMaterial({ color: 0x654321 }));
    hull.rotation.x = -Math.PI / 2;
    hull.position.y = -0.5;
    hull.castShadow = true;
    group.add(hull);

    const deck = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.2, 1.8),
        new THREE.MeshLambertMaterial({ color: 0x8B5A2B })
    );
    deck.position.y = 1.2;
    deck.castShadow = true;
    group.add(deck);

    const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.15, 6, 8),
        new THREE.MeshLambertMaterial({ color: 0x4A3728 })
    );
    mast.position.set(0, 4, 0);
    mast.castShadow = true;
    group.add(mast);

    const sail = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 3, 2),
        new THREE.MeshLambertMaterial({ color: 0xF5F5DC })
    );
    sail.position.set(0, 4.5, 0);
    sail.castShadow = true;
    group.add(sail);

    const flag = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.8, 0.6),
        new THREE.MeshLambertMaterial({ color: 0x1a1a1a })
    );
    flag.position.set(0, 7.5, 0);
    group.add(flag);

    const flagSkull = new THREE.Mesh(
        new THREE.CircleGeometry(0.15, 8),
        new THREE.MeshBasicMaterial({ color: 0xFFFFFF })
    );
    flagSkull.position.set(0, 7.5, 0.03);
    group.add(flagSkull);

    group.userData = { isShip: true, found: false };
    return group;
}

export function placeTreasureAndShip() {
    const treasurePos = new THREE.Vector3(35, 0, 25);
    treasurePos.y = getTerrainHeight(treasurePos.x, treasurePos.z) || 0;
    gameState.treasure = createTreasure();
    gameState.treasure.position.copy(treasurePos);
    gameState.treasure.position.y += 0.5;
    refs.scene.add(gameState.treasure);

    const shipPos = new THREE.Vector3(-60, 0, -40);
    shipPos.y = getTerrainHeight(shipPos.x, shipPos.z) || 0;
    gameState.ship = createShip();
    gameState.ship.position.copy(shipPos);
    gameState.ship.position.y += 0.5;
    gameState.ship.rotation.y = Math.PI * 0.3;
    refs.scene.add(gameState.ship);
}

export function updateTreasureAndShip(delta, time) {
    if (!gameState.treasure || gameState.treasure.userData.collected) return;

    gameState.treasure.rotation.y += delta * 0.5;
    gameState.treasure.scale.setScalar(1 + Math.sin(time * 5) * 0.1);

    if (gameState.player && !gameState.inCombat) {
        const dist = gameState.player.position.distanceTo(gameState.treasure.position);
        if (dist < 3) collectTreasure();
    }
}

function collectTreasure() {
    if (!gameState.treasure || gameState.treasure.userData.collected) return;
    gameState.treasure.userData.collected = true;
    refs.scene.remove(gameState.treasure);
    gameState.coins += 100;
    showMessage('You found the treasure! 💰 +100 coins');
    checkWinCondition();
}

export function checkShipInteraction() {
    if (!gameState.player || !gameState.ship || gameState.ship.userData.found) return;

    const dist = gameState.player.position.distanceTo(gameState.ship.position);
    if (dist < 5) {
        showPrompt('Press E to sail to next island');
        document.addEventListener('keydown', function onKey(e) {
            if (e.code === 'KeyE') {
                gameState.ship.userData.found = true;
                checkWinCondition();
                document.removeEventListener('keydown', onKey);
            }
        }, { once: true });
    }
}

function checkWinCondition() {
    if (gameState.treasure?.userData.collected && gameState.ship?.userData.found) {
        setTimeout(showWinScreen, 1000);
    }
}
