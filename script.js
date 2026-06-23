import { GLTFLoader } from "https://unpkg.com/three@0.166.1/examples/jsm/loaders/GLTFLoader.js";

let player;
let mixer;
let actions = {};

export function createPlayer(scene) {

    const loader = new GLTFLoader();

    loader.load("models/player.glb", (gltf) => {

        player = gltf.scene;
        player.scale.set(1, 1, 1);
        player.position.y = 0;

        scene.add(player);

        // 🎬 الأنيميشن
        mixer = new THREE.AnimationMixer(player);

        gltf.animations.forEach((clip) => {

            actions[clip.name] = mixer.clipAction(clip);
        });

        // تشغيل idle افتراضي
        if (actions["Idle"]) {
            actions["Idle"].play();
        }
    });
}

export function updatePlayerAnimation(type) {

    if (!mixer) return;

    Object.values(actions).forEach(a => a.stop());

    if (actions[type]) {
        actions[type].play();
    }
}

export function updatePlayerMixer(delta) {

    if (mixer) mixer.update(delta);
}