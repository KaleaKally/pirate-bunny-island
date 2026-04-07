import * as THREE from 'three';
import { refs } from '../state.js';

export function createSky() {
    const skyGeometry = new THREE.SphereGeometry(400, 32, 32);

    const skyMaterial = new THREE.ShaderMaterial({
        uniforms: {
            topColor:    { value: new THREE.Color(0x87CEEB) },
            bottomColor: { value: new THREE.Color(0xFFE4C9) },
            offset:      { value: 20 },
            exponent:    { value: 0.6 }
        },
        vertexShader: `
            varying vec3 vWorldPosition;
            void main() {
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 topColor;
            uniform vec3 bottomColor;
            uniform float offset;
            uniform float exponent;
            varying vec3 vWorldPosition;
            void main() {
                float h = normalize(vWorldPosition + offset).y;
                gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
            }
        `,
        side: THREE.BackSide
    });

    refs.sky = new THREE.Mesh(skyGeometry, skyMaterial);
    refs.scene.add(refs.sky);
}
