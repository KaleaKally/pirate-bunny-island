import * as THREE from 'three';
import { refs, CONFIG } from '../state.js';

export function createPlayer() {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshLambertMaterial({
        color: CONFIG.colors.bunny,
        emissive: 0x222222,
        emissiveIntensity: 0.1
    });
    const furMat = new THREE.MeshLambertMaterial({
        color: 0xFFE4E1,
        emissive: 0x222222,
        emissiveIntensity: 0.1
    });
    const outlineMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a, side: THREE.BackSide });

    // Body
    const bodyGeo = new THREE.SphereGeometry(1, 12, 8);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.scale.set(1, 0.85, 1.2);
    body.position.y = 1.2;
    body.castShadow = true;
    group.add(body);

    const bodyOutline = new THREE.Mesh(bodyGeo, outlineMat);
    bodyOutline.scale.set(1.08, 0.93, 1.29);
    bodyOutline.position.y = 1.2;
    group.add(bodyOutline);

    // Fur tufts
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.15, 6, 4), furMat);
        tuft.position.set(Math.cos(angle) * 0.8, 1.2 + Math.random() * 0.3, Math.sin(angle) * 0.9);
        group.add(tuft);
    }

    // Head
    const headGeo = new THREE.SphereGeometry(0.75, 12, 8);
    const head = new THREE.Mesh(headGeo, bodyMat);
    head.position.y = 2.3;
    head.castShadow = true;
    group.add(head);

    const headOutline = new THREE.Mesh(headGeo, outlineMat);
    headOutline.scale.setScalar(1.08);
    headOutline.position.y = 2.3;
    group.add(headOutline);

    // Cheeks
    const cheekGeo = new THREE.SphereGeometry(0.25, 6, 4);
    const leftCheek = new THREE.Mesh(cheekGeo, furMat);
    leftCheek.position.set(-0.5, 2.1, 0.4);
    group.add(leftCheek);
    const rightCheek = new THREE.Mesh(cheekGeo, furMat);
    rightCheek.position.set(0.5, 2.1, 0.4);
    group.add(rightCheek);

    // Ears
    const earGeo = new THREE.CapsuleGeometry(0.12, 0.8, 4, 8);
    const earMat = new THREE.MeshLambertMaterial({ color: 0xFFD1DC });
    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-0.35, 3.2, 0);
    leftEar.rotation.z = 0.3;
    group.add(leftEar);
    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.position.set(0.35, 3.2, 0);
    rightEar.rotation.z = -0.3;
    group.add(rightEar);

    // Inner ears
    const innerEarGeo = new THREE.CapsuleGeometry(0.06, 0.6, 4, 6);
    const innerEarMat = new THREE.MeshLambertMaterial({ color: 0xFFB6C1 });
    const leftInnerEar = new THREE.Mesh(innerEarGeo, innerEarMat);
    leftInnerEar.position.set(-0.35, 3.2, 0.08);
    leftInnerEar.rotation.z = 0.3;
    group.add(leftInnerEar);
    const rightInnerEar = new THREE.Mesh(innerEarGeo, innerEarMat);
    rightInnerEar.position.set(0.35, 3.2, 0.08);
    rightInnerEar.rotation.z = -0.3;
    group.add(rightInnerEar);

    // Eyes
    const eyeGeo = new THREE.SphereGeometry(0.12, 8, 6);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.3, 2.4, 0.6);
    group.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.3, 2.4, 0.6);
    group.add(rightEye);

    // Eye shine
    const shineGeo = new THREE.SphereGeometry(0.04, 4, 4);
    const shineMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    const leftShine = new THREE.Mesh(shineGeo, shineMat);
    leftShine.position.set(-0.25, 2.45, 0.7);
    group.add(leftShine);
    const rightShine = new THREE.Mesh(shineGeo, shineMat);
    rightShine.position.set(0.35, 2.45, 0.7);
    group.add(rightShine);

    // Nose
    const nose = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 6, 4),
        new THREE.MeshLambertMaterial({ color: 0xFFB6C1 })
    );
    nose.position.set(0, 2.2, 0.7);
    group.add(nose);

    // Pirate hat
    const hatMat = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.1, 16), hatMat);
    hatBrim.position.set(0, 2.7, -0.2);
    group.add(hatBrim);
    const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.6, 12), hatMat);
    hatTop.position.set(0, 3, -0.2);
    group.add(hatTop);

    // Skull on hat
    const skull = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 8, 6),
        new THREE.MeshLambertMaterial({ color: 0xF5F5F5 })
    );
    skull.position.set(0, 3.15, -0.2);
    group.add(skull);

    // Eyepatch
    const eyepatchMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
    const eyepatch = new THREE.Mesh(new THREE.CircleGeometry(0.18, 8), eyepatchMat);
    eyepatch.position.set(0.3, 2.4, 0.68);
    group.add(eyepatch);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.4), eyepatchMat);
    strap.position.set(0, 2.4, 0);
    group.add(strap);

    // Coat
    const coatMat     = new THREE.MeshLambertMaterial({ color: 0x8B0000 });
    const coatTrimMat = new THREE.MeshLambertMaterial({ color: 0xD4AF37 });

    const coatFrontL = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.1, 0.18), coatMat);
    coatFrontL.position.set(-0.25, 1.2, 0.9);
    group.add(coatFrontL);
    const coatFrontR = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.1, 0.18), coatMat);
    coatFrontR.position.set(0.25, 1.2, 0.9);
    group.add(coatFrontR);
    const coatBack = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 0.18), coatMat);
    coatBack.position.set(0, 1.2, -0.9);
    group.add(coatBack);
    const coatTailL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.12), coatMat);
    coatTailL.position.set(-0.3, 0.55, -0.85);
    group.add(coatTailL);
    const coatTailR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.12), coatMat);
    coatTailR.position.set(0.3, 0.55, -0.85);
    group.add(coatTailR);
    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.2), coatTrimMat);
    trimL.position.set(-0.52, 1.2, 0.88);
    group.add(trimL);
    const trimR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.2), coatTrimMat);
    trimR.position.set(0.52, 1.2, 0.88);
    group.add(trimR);
    const sleeveGeo = new THREE.CylinderGeometry(0.18, 0.15, 0.7, 8);
    const sleeveL = new THREE.Mesh(sleeveGeo, coatMat);
    sleeveL.position.set(-0.85, 1.4, 0.2);
    sleeveL.rotation.z = 0.4;
    group.add(sleeveL);
    const sleeveR = new THREE.Mesh(sleeveGeo, coatMat);
    sleeveR.position.set(0.85, 1.4, 0.2);
    sleeveR.rotation.z = -0.4;
    group.add(sleeveR);
    const cuffGeo = new THREE.CylinderGeometry(0.20, 0.20, 0.1, 8);
    const cuffL = new THREE.Mesh(cuffGeo, coatTrimMat);
    cuffL.position.set(-1.05, 1.1, 0.35);
    cuffL.rotation.z = 0.4;
    group.add(cuffL);
    const cuffR = new THREE.Mesh(cuffGeo, coatTrimMat);
    cuffR.position.set(1.05, 1.1, 0.35);
    cuffR.rotation.z = -0.4;
    group.add(cuffR);

    // Belt
    const beltMat      = new THREE.MeshLambertMaterial({ color: 0x2C1810 });
    const buckleGoldMat = new THREE.MeshLambertMaterial({ color: 0xD4AF37 });
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.18, 12), beltMat);
    belt.position.y = 0.75;
    group.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.08), buckleGoldMat);
    buckle.position.set(0, 0.75, 1.1);
    group.add(buckle);
    const buckleInner = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.1), beltMat);
    buckleInner.position.set(0, 0.75, 1.14);
    group.add(buckleInner);

    // Bandana
    const bandanaMat = new THREE.MeshLambertMaterial({ color: 0xCC3300 });
    const bandana = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.22, 14), bandanaMat);
    bandana.position.set(0, 2.62, -0.1);
    group.add(bandana);
    const bandanaKnot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 4), bandanaMat);
    bandanaKnot.position.set(-0.72, 2.62, -0.3);
    group.add(bandanaKnot);
    const bandanaTail1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.35), bandanaMat);
    bandanaTail1.position.set(-0.8, 2.52, -0.45);
    bandanaTail1.rotation.z = 0.3;
    group.add(bandanaTail1);
    const bandanaTail2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.35), bandanaMat);
    bandanaTail2.position.set(-0.75, 2.48, -0.58);
    bandanaTail2.rotation.z = -0.2;
    group.add(bandanaTail2);

    // Gold sash
    const sash = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 1.4, 0.12),
        new THREE.MeshLambertMaterial({ color: 0xFFD700 })
    );
    sash.position.set(0.1, 1.35, 0.95);
    sash.rotation.z = 0.5;
    group.add(sash);

    // Cutlass
    const cutlassHandleMat = new THREE.MeshLambertMaterial({ color: 0x5C3317 });
    const cutlassGuardMat  = new THREE.MeshLambertMaterial({ color: 0xD4AF37 });
    const cutlassBladeMat  = new THREE.MeshLambertMaterial({ color: 0xC8C8C8 });

    const cutlassHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.5, 7), cutlassHandleMat);
    cutlassHandle.position.set(0.95, 0.95, 0.25);
    cutlassHandle.rotation.z = -Math.PI / 5;
    group.add(cutlassHandle);
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), cutlassGuardMat);
    pommel.position.set(0.78, 0.72, 0.25);
    group.add(pommel);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.07), cutlassGuardMat);
    guard.position.set(1.0, 1.12, 0.25);
    group.add(guard);
    const bladeBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.7, 0.14), cutlassBladeMat);
    bladeBase.position.set(1.05, 1.55, 0.25);
    bladeBase.rotation.z = -Math.PI / 5;
    group.add(bladeBase);
    const bladeTip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.08), cutlassBladeMat);
    bladeTip.position.set(1.17, 2.0, 0.25);
    bladeTip.rotation.z = -Math.PI / 5;
    group.add(bladeTip);
    const bladeEdge = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 1.1, 0.03),
        new THREE.MeshLambertMaterial({ color: 0xF0F0F0 })
    );
    bladeEdge.position.set(1.1, 1.72, 0.18);
    bladeEdge.rotation.z = -Math.PI / 5;
    group.add(bladeEdge);

    // Tail
    const tailPuff = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), furMat);
    tailPuff.position.set(0, 1.2, -1.1);
    group.add(tailPuff);

    // Boots
    const bootMat      = new THREE.MeshLambertMaterial({ color: 0x1C1008 });
    const bootTrimMat  = new THREE.MeshLambertMaterial({ color: 0x4A3728 });
    const bootShaftGeo = new THREE.CylinderGeometry(0.19, 0.22, 0.55, 7);
    const bootTopGeo   = new THREE.CylinderGeometry(0.21, 0.21, 0.07, 7);
    const toeGeo       = new THREE.SphereGeometry(0.22, 6, 4);

    const bootDefs = [
        { pos: [-0.4, 0.35,  0.5], toePos: [-0.4, 0.15,  0.65], toeFwd: true  },
        { pos: [ 0.4, 0.35,  0.5], toePos: [ 0.4, 0.15,  0.65], toeFwd: true  },
        { pos: [-0.4, 0.35, -0.5], toePos: [-0.4, 0.15, -0.35], toeFwd: false },
        { pos: [ 0.4, 0.35, -0.5], toePos: [ 0.4, 0.15, -0.35], toeFwd: false }
    ];
    for (const d of bootDefs) {
        const shaft = new THREE.Mesh(bootShaftGeo, bootMat);
        shaft.position.set(...d.pos);
        shaft.castShadow = true;
        group.add(shaft);
        const toe = new THREE.Mesh(toeGeo, bootMat);
        toe.scale.set(1.2, 0.55, 1.6);
        toe.position.set(...d.toePos);
        group.add(toe);
        const top = new THREE.Mesh(bootTopGeo, bootTrimMat);
        top.position.set(d.pos[0], d.pos[1] + 0.28, d.pos[2]);
        group.add(top);
    }

    group.position.set(0, 3, 0);
    refs.scene.add(group);
    return group;
}
