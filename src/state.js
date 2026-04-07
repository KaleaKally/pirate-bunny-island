export const CONFIG = {
    colors: {
        sand: 0xE8D4A8,
        ocean: 0x5B9AA0,
        grass: 0x7BA05B,
        forest: 0x4A6B3A,
        sky: 0xFFE4C9,
        bunny: 0xF5F5F5,
        pirateRed: 0x8B2323,
        gold: 0xD4AF37,
        water: 0x4A90A4,
        fog: 0xFFF8E7
    },
    world: {
        islandSize: 200,
        terrainResolution: 64,
        maxHeight: 5,
        beachWidth: 15
    }
};

export const gameState = {
    isPlaying: false,
    isPaused: false,
    player: null,
    ostriches: [],
    monsters: [],
    treasure: null,
    ship: null,
    coins: 0,
    currentWeapon: { tier: 1, name: 'Machete', damageBonus: 0 },
    isRiding: false,
    mountedOstrich: null,
    inCombat: false,
    currentEnemy: null
};

// Mutable container for Three.js globals shared across modules.
// Modules assign into this object (refs.scene = ...) rather than
// reassigning imported bindings, which ES modules don't allow.
export const refs = {
    scene: null,
    camera: null,
    renderer: null,
    clock: null,
    composer: null,
    terrain: null,
    water: null,
    sky: null
};
