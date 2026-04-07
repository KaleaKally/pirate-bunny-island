import { gameState } from './state.js';

let promptElement, messageElement;

export function createUIElements() {
    promptElement = document.createElement('div');
    promptElement.id = 'game-prompt';
    promptElement.style.cssText = `
        position: absolute;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0,0,0,0.7);
        color: #D4AF37;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 16px;
        display: none;
        z-index: 100;
    `;
    document.getElementById('game-container').appendChild(promptElement);

    messageElement = document.createElement('div');
    messageElement.id = 'game-message';
    messageElement.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.8);
        color: #fff;
        padding: 20px 40px;
        border-radius: 12px;
        font-size: 18px;
        display: none;
        z-index: 100;
        text-align: center;
    `;
    document.getElementById('game-container').appendChild(messageElement);
}

export function showPrompt(text) {
    promptElement.textContent = text;
    promptElement.style.display = 'block';
}

export function hidePrompt() {
    promptElement.style.display = 'none';
}

export function showMessage(text, duration = 3000) {
    messageElement.textContent = text;
    messageElement.style.display = 'block';
    if (duration > 0) {
        setTimeout(hideMessage, duration);
    }
}

export function hideMessage() {
    messageElement.style.display = 'none';
}

export function showWinScreen() {
    gameState.isPlaying = false;

    const winOverlay = document.createElement('div');
    winOverlay.id = 'win-overlay';
    winOverlay.style.cssText = `
        position: absolute;
        top: 0; left: 0;
        width: 100%; height: 100%;
        background: linear-gradient(135deg, rgba(26,26,46,0.95) 0%, rgba(22,33,62,0.95) 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;
    winOverlay.innerHTML = `
        <h1 style="color: #D4AF37; font-size: 3rem; margin-bottom: 1rem;">🏴‍☠️ YOU WIN!</h1>
        <p style="color: #E8D4A8; font-size: 1.5rem; margin-bottom: 2rem;">You found the treasure and your ship!</p>
        <div style="background: rgba(0,0,0,0.5); padding: 20px; border-radius: 12px; margin-bottom: 2rem;">
            <p style="color: #fff; font-size: 1.2rem;">Coins: ${gameState.coins}</p>
            <p style="color: #fff; font-size: 1.2rem;">Weapon: ${gameState.currentWeapon.name}</p>
        </div>
        <button onclick="location.reload()" style="
            background: #D4AF37;
            border: none;
            padding: 15px 40px;
            font-size: 1.2rem;
            border-radius: 8px;
            cursor: pointer;
            color: #1a1a2e;
            font-weight: bold;
        ">Play Again</button>
    `;
    document.getElementById('game-container').appendChild(winOverlay);
}
