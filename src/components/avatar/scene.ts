import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createAvatar } from "./createAvatar";

/** Cena com luzes de estúdio: luz principal quente na frente e contornos em ciano, como no resto do site. */
export function createScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = environment;
  scene.environmentIntensity = 0.45;

  const key = new THREE.DirectionalLight("#fff3e6", 2.1);
  key.position.set(3.2, 3.6, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -4;
  key.shadow.camera.right = key.shadow.camera.top = 4;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 6;
  const rimLeft = new THREE.DirectionalLight("#22d3ee", 3.6);
  rimLeft.position.set(-5, 2.5, -4);
  const rimRight = new THREE.DirectionalLight("#7dd8ff", 1.6);
  rimRight.position.set(5, 3, -5);
  scene.add(key, rimLeft, rimRight, new THREE.HemisphereLight("#cfe9ff", "#20242c", 0.5));

  const avatar = createAvatar();
  scene.add(avatar.group);

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);

  return {
    avatar,
    resize(width: number, height: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Em telas estreitas, afasta a câmera para os ombros caberem.
      camera.position.set(0, -0.3, 9.8 / Math.min(1, camera.aspect * 1.05));
      camera.lookAt(0, -0.68, 0);
      camera.updateProjectionMatrix();
    },
    render: () => renderer.render(scene, camera),
    dispose() {
      avatar.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}
