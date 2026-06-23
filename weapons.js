import * as THREE from "three";

let bullets = [];

export function createWeapon(scene, player) {
    // مجرد نقطة سلاح بسيطة أمام اللاعب
    const weapon = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.2, 1),
        new THREE.MeshStandardMaterial({ color: 0x333333 })
    );

    weapon.position.set(0, 1.5, 1);

    player.add(weapon);
}

export function shoot(scene, player) {

    const bullet = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffff00 })
    );

    bullet.position.copy(player.position);
    bullet.position.y += 1.2;

    // اتجاه الطلقة للأمام
    bullet.userData.velocity = new THREE.Vector3(0, 0, -1);

    scene.add(bullet);
    bullets.push(bullet);
}

// تحديث الطلقات (مهم يتم استدعاؤه من اللعبة لاحقًا)
export function updateBullets(scene, bots, onKill) {

    bullets.forEach((b, index) => {

        b.position.add(
            b.userData.velocity.clone().multiplyScalar(0.5)
        );

        // حذف الطلقة لو خرجت
        if (b.position.length() > 200) {
            scene.remove(b);
            bullets.splice(index, 1);
            return;
        }

        // فحص التصادم مع الأعداء
        bots.forEach((bot, bIndex) => {

            const dist = b.position.distanceTo(bot.position);

            if (dist < 1.5) {

                scene.remove(bot);
                bots.splice(bIndex, 1);

                scene.remove(b);
                bullets.splice(index, 1);

                onKill();
            }
        });
    });
}