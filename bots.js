import { GLTFLoader } from "https://unpkg.com/three@0.166.1/examples/jsm/loaders/GLTFLoader.js";

let bots = [];

export function createBots(scene) {

    const loader = new GLTFLoader();

    for (let i = 0; i < 8; i++) {

        loader.load("models/bot.glb", (gltf) => {

            const bot = gltf.scene;

            bot.scale.set(1, 1, 1);

            bot.position.set(
                (Math.random() - 0.5) * 60,
                0,
                (Math.random() - 0.5) * 60
            );

            bot.userData = {
                speed: 0.03 + Math.random() * 0.02,
                hp: 100
            };

            scene.add(bot);
            bots.push(bot);
        });
    }
}

export function updateBots(player, damagePlayer) {

    bots.forEach(bot => {

        const dir = new THREE.Vector3();

        dir.subVectors(player.position, bot.position);
        dir.y = 0;
        dir.normalize();

        bot.position.add(dir.multiplyScalar(bot.userData.speed));

        bot.lookAt(player.position);

        const dist = bot.position.distanceTo(player.position);

        // 💥 هجوم
        if (dist < 2) {
            damagePlayer(3);
        }
    });
}

export function getBots() {
    return bots;
}