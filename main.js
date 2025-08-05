const THREE = window.MINDAR.IMAGE.THREE;
import {loadGLTF, loadAudio} from "./libs/loader.js";

document.addEventListener('DOMContentLoaded', () => {
    const start = async () => {
        const mindarThree = new window.MINDAR.IMAGE.MindARThree({
            container: document.body,
            imageTargetSrc: './klm.mind',
			maxTrack: 3,
        });

        const {renderer, scene, camera} = mindarThree;
		
		const light = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
		scene.add(light);
		
 		const kangaroo = await  loadGLTF('./kangaroo/scene.gltf');
		kangaroo.scene.scale.set(1.2, 1.2, 1.2);
		
		// calling kangarooAclip and we are loading the audio from our hard disk
		const kangarooAclip = await loadAudio("./sound/kangaroo.mp3");
		const kangarooListener = new THREE.AudioListener();
		const kangarooAudio = new THREE.PositionalAudio(kangarooListener);
		
		const lion = await  loadGLTF('./lion/scene.gltf');
		lion.scene.scale.set(0.015, 0.015, 0.015);
		
		const monkey = await  loadGLTF('./monkey/scene.gltf');
		monkey.scene.scale.set(0.005, 0.005, 0.005);
		monkey.scene.position.set(0, -0.4, 0);
		
		const lionMixer = new THREE.AnimationMixer(lion.scene);
		const lionAction = lionMixer.clipAction(lion.animations[0]);
		lionAction.play();
		
		const lionAclip = await loadAudio("./sound/lion.mp3");
		const lionListener = new THREE.AudioListener();
		const lionAudio = new THREE.PositionalAudio(lionListener);
		
		const monkeyMixer = new THREE.AnimationMixer(monkey.scene);
		const monkeyAction = monkeyMixer.clipAction(monkey.animations[0]);
		monkeyAction.play();
		
		const monkeyAclip = await loadAudio("./sound/monkey.mp3");
		const monkeyListener = new THREE.AudioListener();
		const monkeyAudio = new THREE.PositionalAudio(monkeyListener);
		
		const kangarooAnchor = mindarThree.addAnchor(0);
		kangarooAnchor.group.add(kangaroo.scene);
		camera.add(kangarooListener);
		kangarooAudio.setRefDistance(300);
		kangarooAudio.setBuffer(kangarooAclip);
		kangarooAudio.setLoop(true);
		kangarooAnchor.group.add(kangarooAudio)
		
		kangarooAnchor.onTargetFound = () => {
			kangarooAudio.play();
		}
		
		kangarooAnchor.onTargetLost = () => {
			kangarooAudio.pause(); 
		}
		
		const lionAnchor = mindarThree.addAnchor(1);
		lionAnchor.group.add(lion.scene);
		camera.add(lionListener);
		lionAudio.setRefDistance(300);
		lionAudio.setBuffer(lionAclip);
		lionAudio.setLoop(true);
		lionAnchor.group.add(lionAudio)
		
		lionAnchor.onTargetFound = () => {
			lionAudio.play();
		}
		
		lionAnchor.onTargetLost = () => {
			lionAudio.pause(); 
		}
		
		
		const monkeyAnchor = mindarThree.addAnchor(2);
		monkeyAnchor.group.add(monkey.scene);
		camera.add(monkeyListener);
		monkeyAudio.setRefDistance(300);
		monkeyAudio.setBuffer(monkeyAclip);
		monkeyAudio.setLoop(true);
		monkeyAnchor.group.add(monkeyAudio)
		
		monkeyAnchor.onTargetFound = () => {
			monkeyAudio.play();
		}
		
		monkeyAnchor.onTargetLost = () => {
			monkeyAudio.pause(); 
		}
		
		const clock = new THREE.Clock();
		
        await mindarThree.start();

        renderer.setAnimationLoop(() => {
			const delta = clock.getDelta();
			monkeyMixer.update(delta);
			lionMixer.update(delta);
			lion.scene.rotation.set(0, lion.scene.rotation.y + delta, 0);
			kangaroo.scene.rotation.set(0, kangaroo.scene.rotation.y + delta, 0);
			monkey.scene.rotation.set(0, monkey.scene.rotation.y + delta, 0);
            renderer.render(scene, camera);
        });
    }

    start();
});