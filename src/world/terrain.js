import * as THREE from 'three';
import { refs, CONFIG } from '../state.js';

export function createTerrain() {
    const { islandSize, terrainResolution, maxHeight } = CONFIG.world;

    const geometry = new THREE.PlaneGeometry(
        islandSize,
        islandSize,
        terrainResolution,
        terrainResolution
    );

    const vertices = geometry.attributes.position.array;

    for (let i = 0; i < vertices.length; i += 3) {
        const x = vertices[i];
        const z = vertices[i + 1];

        const dist = Math.sqrt(x * x + z * z);
        const normalizedDist = dist / (islandSize / 2);

        let height = 0;
        height += smoothNoise(x * 0.04, z * 0.04) * maxHeight * 0.6;
        height += smoothNoise(x * 0.09, z * 0.09) * maxHeight * 0.25;
        height = Math.max(0, height);

        const beachEnd = 0.72;
        const beachStart = 0.48;
        if (normalizedDist > beachEnd) {
            height = -2 - (normalizedDist - beachEnd) * 8;
        } else if (normalizedDist > beachStart) {
            const t = (normalizedDist - beachStart) / (beachEnd - beachStart);
            const smooth = t * t * (3 - 2 * t);
            height = height * (1 - smooth) + Math.min(height, 0.6) * smooth;
        }

        const hillInfluence = Math.max(0, 1 - normalizedDist * 2.2);
        height += hillInfluence * hillInfluence * 2.5;
        height = Math.min(height, maxHeight);

        vertices[i + 2] = height;
    }

    geometry.computeVertexNormals();

    const colors = new Float32Array(vertices.length);
    for (let i = 0; i < vertices.length; i += 3) {
        const height = vertices[i + 2];

        let color;
        if (height < 0.7) {
            color = new THREE.Color(CONFIG.colors.sand);
        } else if (height < 2.0) {
            color = new THREE.Color(CONFIG.colors.grass);
        } else if (height < 3.5) {
            color = new THREE.Color(CONFIG.colors.forest);
            color.lerp(new THREE.Color(CONFIG.colors.grass), (height - 2.0) / 1.5);
        } else {
            color = new THREE.Color(CONFIG.colors.forest);
        }

        const variation = noise(vertices[i] * 0.3, vertices[i + 1] * 0.3) * 0.1;
        color.r += variation;
        color.g += variation;
        color.b += variation;

        colors[i]     = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }

    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.MeshLambertMaterial({
        vertexColors: true,
        flatShading: true
    });

    refs.terrain = new THREE.Mesh(geometry, material);
    refs.terrain.rotation.x = -Math.PI / 2;
    refs.terrain.receiveShadow = true;
    refs.scene.add(refs.terrain);
}

// Simple hash-based noise
export function noise(x, y) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return (n - Math.floor(n)) * 2 - 1;
}

// Smooth value noise via bilinear interpolation
export function smoothNoise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    return (
        noise(ix,     iy)     * (1 - ux) * (1 - uy) +
        noise(ix + 1, iy)     * ux       * (1 - uy) +
        noise(ix,     iy + 1) * (1 - ux) * uy +
        noise(ix + 1, iy + 1) * ux       * uy
    );
}

export function getTerrainHeight(x, z) {
    if (!refs.terrain) return 0;
    const raycaster = new THREE.Raycaster(
        new THREE.Vector3(x, 50, z),
        new THREE.Vector3(0, -1, 0)
    );
    const intersects = raycaster.intersectObject(refs.terrain);
    return intersects.length > 0 ? intersects[0].point.y : 0;
}

export function getRandomIslandPosition() {
    const { islandSize } = CONFIG.world;
    let attempts = 0;
    while (attempts < 50) {
        const x = (Math.random() - 0.5) * islandSize * 0.8;
        const z = (Math.random() - 0.5) * islandSize * 0.8;
        const dist = Math.sqrt(x * x + z * z);
        const height = getTerrainHeight(x, z);
        if (dist < islandSize * 0.4 && height > 0.8) {
            return new THREE.Vector3(x, height, z);
        }
        attempts++;
    }
    return null;
}

export function getRandomForestPosition() {
    const { islandSize } = CONFIG.world;
    let attempts = 0;
    while (attempts < 50) {
        const x = (Math.random() - 0.5) * islandSize * 0.8;
        const z = (Math.random() - 0.5) * islandSize * 0.8;
        const dist = Math.sqrt(x * x + z * z);
        const height = getTerrainHeight(x, z);
        if (dist > 35 && dist < islandSize * 0.4 && height > 0.8) {
            return new THREE.Vector3(x, height, z);
        }
        attempts++;
    }
    return null;
}

export function getRandomBeachPosition() {
    const { islandSize } = CONFIG.world;
    let attempts = 0;
    while (attempts < 50) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 30 + Math.random() * 5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = getTerrainHeight(x, z);
        if (height < 2) {
            return new THREE.Vector3(x, height, z);
        }
        attempts++;
    }
    return null;
}
