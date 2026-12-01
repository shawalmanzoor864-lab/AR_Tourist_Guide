import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { CharacterRig } from './lahoreFortScene';
import { ProceduralTexturePack } from './proceduralTextures';

export interface ParisBuildResult {
  root: THREE.Group;
  characterRig: CharacterRig;
  towerLight: THREE.PointLight;
  clickableTargets: THREE.Object3D[];
}

/** Default 3D assets for the Paris module (served from /public/models) */
export const PARIS_BUILDER_MODEL_URL = `${import.meta.env.BASE_URL}models/paris-builder.glb`;
export const PARIS_TOWER_MODEL_URL = `${import.meta.env.BASE_URL}models/paris-eiffel-tower.glb`;

/** The tower is tall and narrow, so it is sized by height (scene units), not by footprint */
const TOWER_HEIGHT = 7.4;
/** Where the tower's bottom-center sits (same spot as the other pages' backdrop buildings) */
const TOWER_POSITION: [number, number, number] = [0, 0, -4.4];

function addClickBox(
  parent: THREE.Object3D,
  landmarkId: string,
  size: [number, number, number],
  offset: [number, number, number],
  clickableTargets: THREE.Object3D[],
) {
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(size[0], size[1], size[2]),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  box.position.set(offset[0], offset[1], offset[2]);
  box.layers.enable(1);
  box.userData.landmarkId = landmarkId;
  parent.add(box);
  clickableTargets.push(box);
  return box;
}

/**
 * Builds an empty character rig (the builder GLB is loaded into customModelContainer by Viewport3D).
 * A simple placeholder figure shows only if the GLB fails to load.
 */
function createParisBuilderRig(contactShadowTex: THREE.Texture): CharacterRig {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const customModelContainer = new THREE.Group();
  root.add(customModelContainer);

  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 1.4),
    new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.02;
  root.add(shadowPlane);

  const coatMat = new THREE.MeshStandardMaterial({ color: 0x2f3a4d, roughness: 0.8 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe0b896, roughness: 0.6 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.3, 16), coatMat);
  body.position.y = 0.75;
  body.castShadow = true;
  bodyGroup.add(body);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.6, 0);
  bodyGroup.add(headGroup);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 16), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  const jawGroup = new THREE.Group();
  jawGroup.position.set(0, -0.08, 0.05);
  headGroup.add(jawGroup);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.3, 1.3, 0);
  bodyGroup.add(leftArm);
  const rightArm = new THREE.Group();
  rightArm.position.set(0.3, 1.3, 0);
  bodyGroup.add(rightArm);

  return {
    root,
    bodyGroup,
    headGroup,
    jawGroup,
    rightArm,
    leftArm,
    customModelContainer,
    hasCustomModel: false,
  };
}

/** Simple stepped lattice-style tower, used only if the tower GLB fails to load */
function createFallbackTower(): THREE.Group {
  const g = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: 0x5a4a3c, roughness: 0.6, metalness: 0.5 });
  const tiers: Array<[number, number, number, number]> = [
    // [bottom radius, top radius, height, y]
    [1.7, 0.9, 2.6, 1.3],
    [0.9, 0.35, 2.6, 3.9],
    [0.35, 0.05, 2.2, 6.3],
  ];
  tiers.forEach(([rb, rt, h, y]) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 4, 1, true), iron);
    m.rotation.y = Math.PI / 4;
    m.position.y = y;
    m.castShadow = true;
    g.add(m);
  });
  return g;
}

export function buildParisScene(textures: ProceduralTexturePack, isArBackdrop: boolean): ParisBuildResult {
  const root = new THREE.Group();
  const clickableTargets: THREE.Object3D[] = [];

  // Champ de Mars plaza: pale Parisian stone
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(8.6, 9.0, 0.28, 48),
    new THREE.MeshStandardMaterial({
      map: textures.courtyardStone,
      color: 0xd9d2c6,
      roughness: 0.9,
      metalness: 0,
      transparent: isArBackdrop,
      opacity: isArBackdrop ? 0.82 : 1,
    }),
  );
  plaza.position.y = -0.14;
  plaza.receiveShadow = true;
  root.add(plaza);

  // EIFFEL TOWER (GLB) BEHIND THE BUILDER. Procedural tower is only a fallback if the GLB fails.
  const towerRoot = new THREE.Group();
  towerRoot.position.set(TOWER_POSITION[0], TOWER_POSITION[1], TOWER_POSITION[2]);
  root.add(towerRoot);

  const fallbackTower = createFallbackTower();
  fallbackTower.visible = false;
  towerRoot.add(fallbackTower);

  // Warm glow at the base of the tower (stronger in the twilight preset)
  const towerLight = new THREE.PointLight(0xffc27a, 2.4, 10, 1.8);
  towerLight.position.set(0, 1.4, 2.6);
  towerRoot.add(towerLight);

  const towerBox = addClickBox(towerRoot, 'eiffel-tower', [3.4, TOWER_HEIGHT, 3.4], [0, TOWER_HEIGHT / 2, 0], clickableTargets);
  const latticeBox = addClickBox(towerRoot, 'eiffel-lattice', [3.4, 2.2, 3.4], [0, 1.1, 0], clickableTargets);

  new GLTFLoader().load(
    PARIS_TOWER_MODEL_URL,
    (gltf) => {
      const model = gltf.scene;
      model.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      // Normalize: height = TOWER_HEIGHT, centered on x/z, bottom on y = 0
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const k = TOWER_HEIGHT / Math.max(size.y, 0.001);
      model.scale.setScalar(k);
      const b2 = new THREE.Box3().setFromObject(model);
      const c2 = b2.getCenter(new THREE.Vector3());
      model.position.set(-c2.x, -b2.min.y, -c2.z);
      towerRoot.add(model);

      // Fit the invisible click targets to the real model bounds
      const fit = new THREE.Box3().setFromObject(model);
      const fs = fit.getSize(new THREE.Vector3());
      towerBox.geometry.dispose();
      towerBox.geometry = new THREE.BoxGeometry(fs.x, fs.y, fs.z);
      towerBox.position.set(0, fs.y / 2, 0);
      const baseH = fs.y * 0.3;
      latticeBox.geometry.dispose();
      latticeBox.geometry = new THREE.BoxGeometry(fs.x, baseH, fs.z);
      latticeBox.position.set(0, baseH / 2, 0);
      towerLight.position.set(0, 1.4, fit.max.z + 1.2);
    },
    undefined,
    () => {
      fallbackTower.visible = true;
    },
  );

  // THE BUILDER STANDING IN FRONT OF THE TOWER
  const characterRig = createParisBuilderRig(textures.contactShadow);
  characterRig.root.position.set(0, 0, 0.8);
  addClickBox(characterRig.root, 'eiffel-builder', [1.1, 1.9, 1.0], [0, 0.95, 0], clickableTargets);
  root.add(characterRig.root);

  return { root, characterRig, towerLight, clickableTargets };
}
