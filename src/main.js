import { refs, gameState } from './state.js';
import { initThree } from './renderer.js';
import { createTerrain, getTerrainHeight } from './world/terrain.js';
import { createWater } from './world/water.js';
import { createSky } from './world/sky.js';
import { createVegetation } from './world/vegetation.js';
import { createRocks } from './world/rocks.js';
import { createPlayer } from './entities/player.js';
import { createOstriches, updateOstriches, checkOstrichInteraction } from './entities/ostriches.js';
import { placeTreasureAndShip, updateTreasureAndShip, checkShipInteraction } from './entities/treasure.js';
import { setupControls, updatePlayer } from './controls.js';
import { createUIElements } from './ui.js';

function initScene() {
    createTerrain();
    createWater();
    createSky();
    createVegetation();
    createRocks();

    gameState.player = createPlayer();
    const startHeight = getTerrainHeight(0, 75);
    gameState.player.position.set(0, startHeight + 0.3, 75);
    gameState.player.rotation.y = Math.PI;

    setupControls();
    createOstriches();
    placeTreasureAndShip();
}

let frameCount = 0;
let lastTime = 0;

function animate() {
    requestAnimationFrame(animate);

    const delta = refs.clock.getDelta();
    const time  = refs.clock.getElapsedTime();

    if (refs.water) {
        refs.water.position.y = 0.5 + Math.sin(time * 0.5) * 0.1;
    }

    updatePlayer(delta);

    if (gameState.isPlaying) {
        updateOstriches(delta, time);
        updateTreasureAndShip(delta, time);

        if (!gameState.isRiding && !gameState.inCombat) {
            checkOstrichInteraction();
            checkShipInteraction();
        }
    }

    frameCount++;
    if (time - lastTime >= 1) {
        document.getElementById('fps').textContent = frameCount;
        frameCount = 0;
        lastTime = time;
    }

    if (refs.composer.userData.paperPass) {
        refs.composer.userData.paperPass.uniforms.time.value = time;
    }

    refs.composer.render();
}

function startGame() {
    initThree();
    initScene();
    createUIElements();
    gameState.isPlaying = true;
    animate();
}

startGame();
