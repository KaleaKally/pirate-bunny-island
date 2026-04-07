import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { refs, CONFIG } from './state.js';

export function initThree() {
    refs.scene = new THREE.Scene();
    refs.scene.fog = new THREE.FogExp2(CONFIG.colors.fog, 0.015);

    refs.camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    refs.camera.position.set(0, 30, 95);
    refs.camera.lookAt(0, 0, 75);

    refs.renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance'
    });
    refs.renderer.setSize(window.innerWidth, window.innerHeight);
    refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    refs.renderer.shadowMap.enabled = true;
    refs.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    refs.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    refs.renderer.toneMappingExposure = 1.2;

    document.getElementById('game-container').appendChild(refs.renderer.domElement);

    refs.clock = new THREE.Clock();

    setupLighting();
    initComposer();

    window.addEventListener('resize', onWindowResize);
}

function setupLighting() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    refs.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xFFE4C9, 0x7BA05B, 0.6);
    refs.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xFFFAF0, 1.2);
    sun.position.set(50, 80, 30);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 200;
    sun.shadow.camera.left = -100;
    sun.shadow.camera.right = 100;
    sun.shadow.camera.top = 100;
    sun.shadow.camera.bottom = -100;
    sun.shadow.bias = -0.0001;
    refs.scene.add(sun);

    const fill = new THREE.DirectionalLight(0xE8D4A8, 0.3);
    fill.position.set(-30, 20, -30);
    refs.scene.add(fill);
}

function initComposer() {
    refs.composer = new EffectComposer(refs.renderer);
    refs.composer.addPass(new RenderPass(refs.scene, refs.camera));

    const KuwaharaShader = {
        uniforms: {
            tDiffuse: { value: null },
            resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
        },
        vertexShader: `
            varying vec2 vUv;
            void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
        `,
        fragmentShader: `
            uniform sampler2D tDiffuse;
            uniform vec2 resolution;
            varying vec2 vUv;
            const int K = 4;

            void sectorSample(vec2 start, out vec3 avgColor, out float variance) {
                vec3 sum = vec3(0.0); vec3 sumSq = vec3(0.0);
                float n = float(K * K);
                for (int j = 0; j < K; j++) {
                    for (int i = 0; i < K; i++) {
                        vec2 uv = vUv + (start + vec2(float(i), float(j))) / resolution;
                        vec3 c = texture2D(tDiffuse, clamp(uv, vec2(0.0), vec2(1.0))).rgb;
                        sum += c; sumSq += c * c;
                    }
                }
                avgColor = sum / n;
                vec3 v = sumSq / n - avgColor * avgColor;
                variance = dot(v, vec3(0.299, 0.587, 0.114));
            }

            void main() {
                vec3 c0, c1, c2, c3; float v0, v1, v2, v3;
                float k = float(K);
                sectorSample(vec2(-k, -k), c0, v0);
                sectorSample(vec2( 0.0, -k), c1, v1);
                sectorSample(vec2(-k,  0.0), c2, v2);
                sectorSample(vec2( 0.0,  0.0), c3, v3);

                vec3 result = c0; float minV = v0;
                if (v1 < minV) { minV = v1; result = c1; }
                if (v2 < minV) { minV = v2; result = c2; }
                if (v3 < minV) { result = c3; }
                gl_FragColor = vec4(result, 1.0);
            }
        `
    };
    const kuwaharaPass = new ShaderPass(KuwaharaShader);
    refs.composer.addPass(kuwaharaPass);

    const PaperShader = {
        uniforms: { tDiffuse: { value: null }, time: { value: 0.0 } },
        vertexShader: `
            varying vec2 vUv;
            void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
        `,
        fragmentShader: `
            uniform sampler2D tDiffuse;
            uniform float time;
            varying vec2 vUv;

            float hash(vec2 p) {
                p = fract(p * vec2(234.34, 435.345));
                p += dot(p, p + 34.23);
                return fract(p.x * p.y);
            }
            float valueNoise(vec2 p) {
                vec2 i = floor(p); vec2 f = fract(p);
                f = f * f * (3.0 - 2.0 * f);
                return mix(
                    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
                    f.y
                );
            }

            void main() {
                vec4 color = texture2D(tDiffuse, vUv);

                vec2 wobble = vec2(
                    sin(vUv.x * 60.0 + time * 0.3) * 0.0015,
                    cos(vUv.y * 50.0 + time * 0.2) * 0.0015
                );
                vec3 bled = texture2D(tDiffuse, vUv + wobble).rgb;
                vec3 col = mix(color.rgb, bled, 0.12);

                float grain = valueNoise(vUv * 300.0) * 0.07 - 0.035;
                col += grain;

                col = mix(col, col * vec3(1.04, 1.01, 0.96), 0.4);

                float lum = dot(col, vec3(0.299, 0.587, 0.114));
                col = mix(col, vec3(lum), 0.08);

                vec2 uv2 = vUv * (1.0 - vUv.yx);
                float vig = pow(uv2.x * uv2.y * 18.0, 0.3);
                col *= clamp(vig, 0.7, 1.0);

                gl_FragColor = vec4(col, color.a);
            }
        `
    };
    const paperPass = new ShaderPass(PaperShader);
    paperPass.renderToScreen = true;
    refs.composer.addPass(paperPass);

    refs.composer.userData = { paperPass };
}

export function onWindowResize() {
    refs.camera.aspect = window.innerWidth / window.innerHeight;
    refs.camera.updateProjectionMatrix();
    refs.renderer.setSize(window.innerWidth, window.innerHeight);
    if (refs.composer) refs.composer.setSize(window.innerWidth, window.innerHeight);
}
