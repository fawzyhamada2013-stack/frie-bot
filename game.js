import * as THREE from "three";

import { createWeapon, shoot } from "./weapons.js";
import { createBots, updateBots } from "./bots.js";

let scene;
let camera;
let renderer;

let player;

let health = 100;
let ammo = 30;
let kills = 0;

let gameStarted = false;

const keys = {};

init();

function init() {

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    document.body.appendChild(
        renderer.domElement
    );

    const light = new THREE.DirectionalLight(
        0xffffff,
        2
    );

    light.position.set(
        10,
        20,
        10
    );

    scene.add(light);

    const ambient = new THREE.AmbientLight(
        0xffffff,
        1
    );

    scene.add(ambient);

    createGround();

    createPlayer();

    createWeapon(scene, player);

    createBots(scene);

    camera.position.set(
        0,
        5,
        10
    );

    setupEvents();

    animate();
}

function createGround() {

    const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(500, 500),
        new THREE.MeshStandardMaterial({
            color: 0x4caf50
        })
    );

    ground.rotation.x = -Math.PI / 2;

    scene.add(ground);
}

function createPlayer() {

    player = new THREE.Mesh(
        new THREE.CapsuleGeometry(
            1,
            2,
            8,
            16
        ),
        new THREE.MeshStandardMaterial({
            color: 0x0066ff
        })
    );

    player.position.y = 2;

    scene.add(player);
}

function setupEvents() {

    const startBtn =
        document.getElementById("startBtn");

    startBtn.addEventListener(
        "click",
        () => {

            gameStarted = true;

            document
                .getElementById("menu")
                .style.display = "none";
        }
    );

    window.addEventListener(
        "keydown",
        e => {

            keys[
                e.key.toLowerCase()
            ] = true;
        }
    );

    window.addEventListener(
        "keyup",
        e => {

            keys[
                e.key.toLowerCase()
            ] = false;
        }
    );

    window.addEventListener(
        "click",
        () => {

            if (!gameStarted) return;

            if (ammo <= 0) return;

            ammo--;

            updateHUD();

            shoot(scene, player);
        }
    );

    window.addEventListener(
        "resize",
        onResize
    );
}

function updatePlayer() {

    const speed = 0.2;

    if (keys["w"]) {
        player.position.z -= speed;
    }

    if (keys["s"]) {
        player.position.z += speed;
    }

    if (keys["a"]) {
        player.position.x -= speed;
    }

    if (keys["d"]) {
        player.position.x += speed;
    }

    camera.position.x =
        player.position.x;

    camera.position.z =
        player.position.z + 10;

    camera.lookAt(
        player.position
    );
}

function updateHUD() {

    document.getElementById(
        "health"
    ).textContent = health;

    document.getElementById(
        "ammo"
    ).textContent = ammo;

    document.getElementById(
        "kills"
    ).textContent = kills;
}

export function addKill() {

    kills++;

    updateHUD();

    if (kills >= 10) {

        document
            .getElementById(
                "winScreen"
            )
            .classList.remove(
                "hidden"
            );
    }
}

export function damagePlayer(
    amount
) {

    health -= amount;

    if (health < 0) {
        health = 0;
    }

    updateHUD();

    if (health <= 0) {

        document
            .getElementById(
                "loseScreen"
            )
            .classList.remove(
                "hidden"
            );
    }
}

function animate() {

    requestAnimationFrame(
        animate
    );

    if (gameStarted) {

        updatePlayer();

        updateBots(
            player,
            damagePlayer
        );
    }

    renderer.render(
        scene,
        camera
    );
}

function onResize() {

    camera.aspect =
        window.innerWidth /
        window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
}

updateHUD();