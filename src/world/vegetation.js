import * as THREE from 'three';
import { refs } from '../state.js';
import { getTerrainHeight, getRandomForestPosition, getRandomBeachPosition } from './terrain.js';

export function createVegetation() {
    const treeCount  = 70;
    const bushCount  = 60;
    const palmCount  = 110;
    const fernCount  = 80;
    const flowerCount    = 60;
    const bambooCount    = 15;
    const leafPlantCount = 40;

    // ---- Factory functions ----

    function createTree() {
        const group = new THREE.Group();
        const trunkH = 3.5 + Math.random() * 1.5;

        const trunkGeo = new THREE.CylinderGeometry(0.18, 0.32, trunkH, 7);
        const trunkMat = new THREE.MeshLambertMaterial({ color: 0x6B4226 });
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = trunkH / 2;
        trunk.castShadow = true;
        group.add(trunk);

        const canopyColors = [0x2D8A4E, 0x3DA05C, 0x236B3A, 0x4AB86A, 0x1D6B40];
        const offsets = [
            [0, 0, 0], [-0.6, -0.4, 0.2], [0.5, -0.3, -0.2],
            [0.2, 0.5, 0.4], [-0.3, 0.4, -0.5]
        ];
        for (let c = 0; c < 5; c++) {
            const r = 1.0 + Math.random() * 0.6;
            const canGeo = new THREE.SphereGeometry(r, 8, 6);
            const canMat = new THREE.MeshLambertMaterial({ color: canopyColors[c], flatShading: true });
            const canopy = new THREE.Mesh(canGeo, canMat);
            canopy.position.set(offsets[c][0], trunkH + offsets[c][1], offsets[c][2]);
            canopy.castShadow = true;
            group.add(canopy);
        }
        return group;
    }

    function createPalm() {
        const group = new THREE.Group();
        const lean = (Math.random() - 0.5) * 0.35;
        const leanDir = Math.random() * Math.PI * 2;
        const trunkH = 4.5 + Math.random() * 2;

        const trunkGeo = new THREE.CylinderGeometry(0.14, 0.28, trunkH, 7);
        const trunkMat = new THREE.MeshLambertMaterial({ color: 0xA07850 });
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = trunkH / 2;
        trunk.rotation.z = lean * Math.cos(leanDir);
        trunk.rotation.x = lean * Math.sin(leanDir);
        trunk.castShadow = true;
        group.add(trunk);

        const topX = Math.sin(lean * Math.cos(leanDir)) * trunkH;
        const topZ = Math.sin(lean * Math.sin(leanDir)) * trunkH;

        for (let i = 0; i < 7; i++) {
            const angle = (i / 7) * Math.PI * 2;
            const frondGeo = new THREE.ConeGeometry(0.28, 2.8, 4);
            const frondMat = new THREE.MeshLambertMaterial({ color: 0x3DAA3D, flatShading: true });
            const frond = new THREE.Mesh(frondGeo, frondMat);
            frond.position.set(topX + Math.cos(angle) * 0.4, trunkH, topZ + Math.sin(angle) * 0.4);
            frond.rotation.z = Math.cos(angle) * 0.9;
            frond.rotation.x = Math.sin(angle) * 0.9;
            group.add(frond);
        }

        for (let i = 0; i < 4; i++) {
            const cGeo = new THREE.SphereGeometry(0.13, 5, 4);
            const cMat = new THREE.MeshLambertMaterial({ color: 0x5C4033 });
            const coconut = new THREE.Mesh(cGeo, cMat);
            coconut.position.set(
                topX + (Math.random() - 0.5) * 0.4,
                trunkH - 0.3,
                topZ + (Math.random() - 0.5) * 0.4
            );
            group.add(coconut);
        }
        return group;
    }

    function createBush() {
        const group = new THREE.Group();
        const bushColors = [0x4A9A3A, 0x3D8B2D, 0x5AAA45, 0x2E7D32, 0x66BB6A];
        const stemMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.06, 0.3, 5),
            new THREE.MeshLambertMaterial({ color: 0x5D4037 })
        );
        stemMesh.position.y = 0.15;
        group.add(stemMesh);
        for (let i = 0; i < 5; i++) {
            const geo = new THREE.SphereGeometry(0.3 + Math.random() * 0.25, 6, 5);
            const mat = new THREE.MeshLambertMaterial({ color: bushColors[i], flatShading: true });
            const sphere = new THREE.Mesh(geo, mat);
            sphere.position.set(
                (Math.random() - 0.5) * 0.5,
                0.2 + Math.random() * 0.25,
                (Math.random() - 0.5) * 0.5
            );
            sphere.castShadow = true;
            group.add(sphere);
        }
        return group;
    }

    function createFern() {
        const group = new THREE.Group();
        const frondMat = new THREE.MeshLambertMaterial({ color: 0x3DAA3D, flatShading: true });
        const stemMat  = new THREE.MeshLambertMaterial({ color: 0x2D6E2D });
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.6, 4), stemMat);
            stem.position.set(Math.cos(angle) * 0.2, 0.15, Math.sin(angle) * 0.2);
            stem.rotation.z = Math.cos(angle) * 0.5;
            stem.rotation.x = Math.sin(angle) * 0.5;
            group.add(stem);
            const frond = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9, 4), frondMat);
            frond.position.set(Math.cos(angle) * 0.38, 0.32, Math.sin(angle) * 0.38);
            frond.rotation.z = Math.cos(angle) * 0.8;
            frond.rotation.x = Math.sin(angle) * 0.8;
            group.add(frond);
        }
        return group;
    }

    function createTropicalFlower() {
        const group = new THREE.Group();
        const petalColors = [0xFF4500, 0xFF6347, 0xFFD700, 0xFF69B4, 0xFF8C00];
        const color = petalColors[Math.floor(Math.random() * petalColors.length)];

        const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.03, 0.04, 0.7, 5),
            new THREE.MeshLambertMaterial({ color: 0x3A7A3A })
        );
        stem.position.y = 0.35;
        group.add(stem);

        const petalMat = new THREE.MeshLambertMaterial({ color, flatShading: true });
        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2;
            const petal = new THREE.Mesh(new THREE.SphereGeometry(0.12, 5, 4), petalMat);
            petal.scale.set(1, 0.5, 1);
            petal.position.set(Math.cos(angle) * 0.15, 0.72, Math.sin(angle) * 0.15);
            group.add(petal);
        }

        const stamen = new THREE.Mesh(
            new THREE.SphereGeometry(0.08, 6, 4),
            new THREE.MeshLambertMaterial({ color: 0xFFFF00 })
        );
        stamen.position.y = 0.75;
        group.add(stamen);
        return group;
    }

    function createBamboo() {
        const group = new THREE.Group();
        const bambooMat = new THREE.MeshLambertMaterial({ color: 0x6B8E23 });
        const nodeMat   = new THREE.MeshLambertMaterial({ color: 0x556B2F });
        const leafMat   = new THREE.MeshLambertMaterial({ color: 0x3DAA3D, flatShading: true });
        const count = 2 + Math.floor(Math.random() * 2);
        for (let s = 0; s < count; s++) {
            const h  = 3.5 + Math.random() * 2.5;
            const ox = (Math.random() - 0.5) * 0.6;
            const oz = (Math.random() - 0.5) * 0.6;
            const segCount = Math.floor(h / 0.8);
            for (let seg = 0; seg < segCount; seg++) {
                const segMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.75, 6), bambooMat);
                segMesh.position.set(ox, seg * 0.8 + 0.375, oz);
                group.add(segMesh);
                const node = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 6), nodeMat);
                node.position.set(ox, seg * 0.8 + 0.75, oz);
                group.add(node);
            }
            for (let l = 0; l < 3; l++) {
                const la = (l / 3) * Math.PI * 2 + Math.random() * 0.5;
                const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.8, 4), leafMat);
                leaf.position.set(ox + Math.cos(la) * 0.4, h - 0.4 + l * 0.15, oz + Math.sin(la) * 0.4);
                leaf.rotation.z = Math.cos(la) * 0.9;
                leaf.rotation.x = Math.sin(la) * 0.9;
                group.add(leaf);
            }
        }
        return group;
    }

    function createExoticLeafPlant() {
        const group = new THREE.Group();
        const leafMat = new THREE.MeshLambertMaterial({ color: 0x1E8449, flatShading: true });
        const stemMat = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
        const leafCount = 5 + Math.floor(Math.random() * 3);
        for (let i = 0; i < leafCount; i++) {
            const angle = (i / leafCount) * Math.PI * 2;
            const stemH = 0.8 + Math.random() * 0.6;
            const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, stemH, 5), stemMat);
            stemMesh.position.set(Math.cos(angle) * 0.1, stemH / 2, Math.sin(angle) * 0.1);
            stemMesh.rotation.z = Math.cos(angle) * 0.5;
            stemMesh.rotation.x = Math.sin(angle) * 0.5;
            group.add(stemMesh);
            const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.45 + Math.random() * 0.2, 6, 4), leafMat);
            leaf.scale.set(1.4, 0.15, 0.7);
            leaf.position.set(Math.cos(angle) * stemH * 0.6, stemH + 0.1, Math.sin(angle) * stemH * 0.6);
            leaf.rotation.y = angle;
            group.add(leaf);
        }
        return group;
    }

    // ---- Placement helpers ----

    function place(obj, pos, yOffset = 0) {
        obj.position.copy(pos);
        obj.position.y = (getTerrainHeight(pos.x, pos.z) || 0) + yOffset;
        refs.scene.add(obj);
    }

    // ---- Placement loops ----

    for (let i = 0; i < treeCount; i++) {
        const pos = getRandomForestPosition();
        if (pos) {
            const tree = createTree();
            place(tree, pos);
            tree.scale.setScalar(0.8 + Math.random() * 0.5);
        }
    }

    for (let i = 0; i < palmCount; i++) {
        const pos = i < 40 ? getRandomBeachPosition() : getRandomForestPosition();
        if (pos) {
            const palm = createPalm();
            place(palm, pos);
            palm.rotation.y = Math.random() * Math.PI * 2;
            palm.scale.setScalar(0.8 + Math.random() * 0.4);
        }
    }

    for (let i = 0; i < bushCount; i++) {
        const pos = getRandomForestPosition();
        if (pos) {
            const bush = createBush();
            place(bush, pos, 0.1);
            bush.scale.setScalar(0.6 + Math.random() * 0.6);
        }
    }

    for (let i = 0; i < fernCount; i++) {
        const pos = getRandomForestPosition();
        if (pos) {
            const fern = createFern();
            place(fern, pos);
            fern.rotation.y = Math.random() * Math.PI * 2;
            fern.scale.setScalar(0.7 + Math.random() * 0.6);
        }
    }

    for (let i = 0; i < flowerCount; i++) {
        const pos = i < 30 ? getRandomForestPosition() : getRandomBeachPosition();
        if (pos) {
            const flower = createTropicalFlower();
            place(flower, pos);
            flower.rotation.y = Math.random() * Math.PI * 2;
            flower.scale.setScalar(0.8 + Math.random() * 0.5);
        }
    }

    for (let i = 0; i < bambooCount; i++) {
        const pos = getRandomForestPosition();
        if (pos) {
            const bamboo = createBamboo();
            place(bamboo, pos);
            bamboo.rotation.y = Math.random() * Math.PI * 2;
        }
    }

    for (let i = 0; i < leafPlantCount; i++) {
        const pos = getRandomForestPosition();
        if (pos) {
            const lp = createExoticLeafPlant();
            place(lp, pos);
            lp.rotation.y = Math.random() * Math.PI * 2;
            lp.scale.setScalar(0.8 + Math.random() * 0.5);
        }
    }
}
