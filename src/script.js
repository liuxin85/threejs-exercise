import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import "./style.css";
import gsap from "gsap";
import GUI from "lil-gui";

/**
 * Debug
 */
const gui = new GUI({
  width: 300,
  title: "Nice debug UI",
  closeFolders: true,
});
// gui.close();
// gui.hide();
window.addEventListener("keydown", (event) => {
  if (event.key == "h") gui.show(gui._hidden);
});

/**
 * Base
 */

// Canvs
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Object
 */

const debugObject = { color: "#b654d9" };

const geometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
const material = new THREE.MeshBasicMaterial({
  color: debugObject.color,
  wireframe: true,
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const cubeTweakes = gui.addFolder("Awesome cube");
cubeTweakes.close();

cubeTweakes.add(mesh.position, "y").min(-3).max(3).step(0.01).name("elevation");

cubeTweakes.add(mesh, "visible");

cubeTweakes.add(material, "wireframe");

cubeTweakes.addColor(debugObject, "color").onChange((vlue) => {
  material.color.set(debugObject.color);
});

debugObject.spin = () => {
  gsap.to(mesh.rotation, { duration: 1, y: mesh.rotation.y + Math.PI * 2 });
};
cubeTweakes.add(debugObject, "spin");

debugObject.subdivision = 2;
cubeTweakes
  .add(debugObject, "subdivision")
  .min(1)
  .max(20)
  .step(1)
  .onFinishChange(() => {
    mesh.geometry.dispose();
    mesh.geometry = new THREE.BoxGeometry(
      1,
      1,
      1,
      debugObject.subdivision,
      debugObject.subdivision,
      debugObject.subdivision,
    );
  });

// Sizes
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};
window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update cammea
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renders
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// window.addEventListener("dblclick", () => {
//   console.log("db click");
//   if (!document.fullscreenElement) {
//     canvas.requestFullscreen();
//     console.log("go fullscreen");
//   } else {
//     document.exitFullscreen();
//     console.log("leave fullscreen");
//   }
// });

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.z = 3;
camera.lookAt(mesh.position);
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

// Render
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});

renderer.setSize(sizes.width, sizes.height);

// Timer
const timer = new THREE.Timer();

// Animations
const tick = () => {
  timer.update();
  // elapsed
  const elapsedTime = timer.getElapsed();

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
