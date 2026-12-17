import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { CitizenAnimalType } from '../../three/PlanetScene';
import type {
  StoryBackdropTheme,
  StoryCameraShot,
  StoryEndingCategory,
  StoryMood,
} from '../../data/storyTypes';

interface Story3DStageProps {
  theme: StoryBackdropTheme;
  species: CitizenAnimalType | 'narrator';
  heroSpecies: CitizenAnimalType;
  mood: StoryMood;
  cameraShot?: StoryCameraShot;
  endingCategory?: StoryEndingCategory | null;
  fallbackArtworkUrl: string;
}

function buildFairytaleAnimal3D(species: CitizenAnimalType): THREE.Group {
  const root = new THREE.Group();

  const palette: Record<
    CitizenAnimalType,
    { body: number; belly: number; accent: number; coat: number }
  > = {
    rabbit: { body: 0xf8fafc, belly: 0xffe4e6, accent: 0xf472b6, coat: 0x059669 },
    dog: { body: 0xf59e0b, belly: 0xfffbeb, accent: 0x1e293b, coat: 0x1e3a8a },
    cat: { body: 0xfb923c, belly: 0xfff7ed, accent: 0xef4444, coat: 0x0284c7 },
    bear: { body: 0x92400e, belly: 0xfef3c7, accent: 0x7c3aed, coat: 0x6d28d9 },
    mouse: { body: 0xe2e8f0, belly: 0xfbcfe8, accent: 0xf43f5e, coat: 0xe11d48 },
    bird: { body: 0x38bdf8, belly: 0xf0f9ff, accent: 0xfbbf24, coat: 0x0369a1 },
  };
  const colors = palette[species];

  const furMat = new THREE.MeshStandardMaterial({
    color: colors.body,
    roughness: 0.58,
    metalness: 0.04,
  });
  const bellyMat = new THREE.MeshStandardMaterial({
    color: colors.belly,
    roughness: 0.65,
    metalness: 0.02,
  });
  const coatMat = new THREE.MeshStandardMaterial({
    color: colors.coat,
    roughness: 0.45,
    metalness: 0.12,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.25,
    metalness: 0.78,
    emissive: 0x78350f,
    emissiveIntensity: 0.25,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.18,
    metalness: 0.2,
  });
  const gleamMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  // Torso / Cloak
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.54, 0.92, 24), coatMat);
  torso.position.y = 0.52;
  torso.castShadow = true;
  root.add(torso);

  // Inner chest / apron highlight
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), bellyMat);
  chest.scale.set(0.85, 1.05, 0.65);
  chest.position.set(0, 0.56, 0.22);
  root.add(chest);

  // Collar / Scarf ring
  const scarf = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.09, 12, 24),
    new THREE.MeshStandardMaterial({ color: colors.accent, roughness: 0.5 })
  );
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.94;
  root.add(scarf);

  // Pendant / Badge
  const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldMat);
  badge.position.set(0, 0.84, 0.38);
  root.add(badge);

  // Head Group (animated independently for tilt/nod)
  const headGroup = new THREE.Group();
  headGroup.name = 'headGroup';
  headGroup.position.set(0, 1.32, 0.02);
  root.add(headGroup);

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 24), furMat);
  headMesh.scale.set(1.06, 0.96, 1.0);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Snout / Muzzle
  if (species === 'bird') {
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 12), goldMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, -0.04, 0.48);
    headGroup.add(beak);
  } else {
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 16), bellyMat);
    muzzle.scale.set(1.15, 0.82, 0.88);
    muzzle.position.set(0, -0.1, 0.36);
    headGroup.add(muzzle);

    const nose = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshStandardMaterial({
        color: species === 'dog' || species === 'bear' ? 0x1e293b : 0xfb7185,
        roughness: 0.25,
      })
    );
    nose.position.set(0, -0.04, 0.53);
    headGroup.add(nose);
  }

  // Expressive Eyes with specular gleam
  [-0.17, 0.17].forEach(ex => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), eyeMat);
    eye.position.set(ex, 0.08, 0.4);
    headGroup.add(eye);

    const gleam = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), gleamMat);
    gleam.position.set(ex - 0.02, 0.1, 0.455);
    headGroup.add(gleam);
  });

  // Species Ears / Wings / Accessories
  if (species === 'rabbit') {
    [-0.2, 0.2].forEach((ex, i) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.44, 8, 14), furMat);
      ear.position.set(ex, 0.62, -0.04);
      ear.rotation.z = i === 0 ? 0.18 : -0.18;
      headGroup.add(ear);
    });
  } else if (species === 'dog' || species === 'cat') {
    [-0.26, 0.26].forEach((ex, i) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 12), furMat);
      ear.position.set(ex, 0.44, 0.02);
      ear.rotation.z = i === 0 ? 0.28 : -0.28;
      headGroup.add(ear);
    });
    if (species === 'dog') {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.16, 18), coatMat);
      cap.position.set(0, 0.44, 0.04);
      headGroup.add(cap);
    } else {
      // Cat goggles
      [-0.17, 0.17].forEach(gx => {
        const goggle = new THREE.Mesh(
          new THREE.TorusGeometry(0.1, 0.03, 10, 18),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.2 })
        );
        goggle.position.set(gx, 0.32, 0.28);
        goggle.rotation.x = -0.35;
        headGroup.add(goggle);
      });
    }
  } else if (species === 'bear' || species === 'mouse') {
    const r = species === 'mouse' ? 0.24 : 0.16;
    [-0.36, 0.36].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 16), furMat);
      ear.scale.set(1, 1, 0.45);
      ear.position.set(ex, 0.36, -0.04);
      headGroup.add(ear);
    });
  } else if (species === 'bird') {
    [-0.54, 0.54].forEach((wx, i) => {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), coatMat);
      wing.scale.set(0.55, 1.3, 0.8);
      wing.position.set(wx, 0.62, 0);
      wing.rotation.z = i === 0 ? 0.42 : -0.42;
      wing.name = i === 0 ? 'wingLeft' : 'wingRight';
      root.add(wing);
    });
  }

  // Arms / Paws
  if (species !== 'bird') {
    [-0.44, 0.44].forEach((ax, i) => {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.28, 6, 12), furMat);
      arm.position.set(ax, 0.65, 0.12);
      arm.rotation.z = i === 0 ? 0.45 : -0.45;
      arm.name = i === 0 ? 'armLeft' : 'armRight';
      root.add(arm);
    });
  }

  return root;
}

function buildDioramaProps(theme: StoryBackdropTheme): {
  group: THREE.Group;
  animatedParts: THREE.Object3D[];
} {
  const group = new THREE.Group();
  const animatedParts: THREE.Object3D[] = [];

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
  const warmTimberMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.75,
    roughness: 0.25,
    emissive: 0x92400e,
    emissiveIntensity: 0.28,
  });
  const glowWindowMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.15,
    roughness: 0.2,
  });

  // Circular stage pedestal
  const stageBase = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.45, 48), stoneMat);
  stageBase.position.y = -0.22;
  stageBase.receiveShadow = true;
  group.add(stageBase);

  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(4.15, 0.06, 12, 64), goldMat);
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.y = 0.02;
  group.add(rimRing);

  if (theme === 'clockwork_street') {
    // Snow White timber cottage + glowing Magic Mirror
    const cottage = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.7, 1.8), warmTimberMat);
    cottage.position.set(-2.2, 0.85, -1.8);
    cottage.rotation.y = 0.35;
    group.add(cottage);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(1.75, 1.25, 4),
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.8 })
    );
    roof.position.set(-2.2, 2.25, -1.8);
    roof.rotation.y = Math.PI / 4 + 0.35;
    group.add(roof);

    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), glowWindowMat);
    win.position.set(-1.55, 0.95, -1.02);
    win.rotation.y = 0.35;
    group.add(win);

    // Ornate Magic Mirror on right
    const mirrorGroup = new THREE.Group();
    mirrorGroup.position.set(2.05, 1.45, -1.1);
    mirrorGroup.rotation.y = -0.45;
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.11, 14, 36), goldMat);
    frame.scale.set(0.78, 1.15, 1);
    mirrorGroup.add(frame);
    const glass = new THREE.Mesh(
      new THREE.CircleGeometry(0.76, 32),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x059669,
        emissiveIntensity: 0.85,
        metalness: 0.9,
        roughness: 0.1,
      })
    );
    glass.scale.set(0.78, 1.15, 1);
    mirrorGroup.add(glass);
    group.add(mirrorGroup);
    animatedParts.push(mirrorGroup);

    // Pines
    [
      [-3.4, -0.4, 1.0],
      [3.3, -2.1, 1.25],
      [0.2, -3.3, 1.15],
    ].forEach(([px, pz, s]) => {
      const tree = new THREE.Mesh(
        new THREE.ConeGeometry(0.62 * s, 2.2 * s, 10),
        new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.85 })
      );
      tree.position.set(px, 1.1 * s, pz);
      group.add(tree);
    });
  } else if (theme === 'royal_parade') {
    // Cinderella Marble Steps + Crystal Carriage Wheel + Glass Slipper Pedestal
    for (let i = 0; i < 4; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(5.5, 0.22, 1.1 - i * 0.18),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
      );
      step.position.set(0, 0.11 + i * 0.2, -2.2 - i * 0.28);
      group.add(step);
    }
    const archLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 3.4, 16), stoneMat);
    archLeft.position.set(-2.3, 1.7, -2.4);
    const archRight = archLeft.clone();
    archRight.position.x = 2.3;
    group.add(archLeft, archRight);

    // Crystal Carriage Silhouette on right
    const carriage = new THREE.Group();
    carriage.position.set(2.15, 1.15, -1.2);
    carriage.rotation.y = -0.4;
    const cabin = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.75, 1),
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.45,
        wireframe: true,
      })
    );
    carriage.add(cabin);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 10, 24), goldMat);
    wheel.position.set(0, -0.62, 0.4);
    carriage.add(wheel);
    group.add(carriage);
    animatedParts.push(carriage);

    // Floating Glass Slipper Gem on left pedestal
    const slipperGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.9,
        roughness: 0.1,
      })
    );
    slipperGem.position.set(-1.75, 1.15, -0.9);
    group.add(slipperGem);
    animatedParts.push(slipperGem);
  } else if (theme === 'starlight_rail') {
    // Bremen Tavern + Warm Streetlamps
    const tavern = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.0, 2.0), warmTimberMat);
    tavern.position.set(-2.0, 1.0, -2.0);
    tavern.rotation.y = 0.3;
    group.add(tavern);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.65), glowWindowMat);
    win.position.set(-1.7, 1.05, -0.95);
    win.rotation.y = 0.3;
    group.add(win);

    // Streetlamp
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.6, 12), stoneMat);
    post.position.set(1.85, 1.3, -1.2);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), glowWindowMat);
    lantern.position.set(1.85, 2.65, -1.2);
    group.add(post, lantern);
    animatedParts.push(lantern);
  } else if (theme === 'london_tearoom') {
    // Hansel & Gretel Gingerbread Cottage
    const house = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 1.85, 2.0),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72 })
    );
    house.position.set(1.8, 0.92, -1.9);
    house.rotation.y = -0.35;
    group.add(house);
    const icingRoof = new THREE.Mesh(
      new THREE.ConeGeometry(2.0, 1.4, 4),
      new THREE.MeshStandardMaterial({ color: 0xfef2f2, roughness: 0.55 })
    );
    icingRoof.position.set(1.8, 2.5, -1.9);
    icingRoof.rotation.y = Math.PI / 4 - 0.35;
    group.add(icingRoof);
    const candyDoor = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.05, 0.12), glowWindowMat);
    candyDoor.position.set(1.45, 0.65, -0.95);
    candyDoor.rotation.y = -0.35;
    group.add(candyDoor);
  } else if (theme === 'bellflower_garden') {
    // Little Mermaid Moonlit Ocean Cove & Lighthouse
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(4.0, 48),
      new THREE.MeshStandardMaterial({
        color: 0x0369a1,
        emissive: 0x0c4a6e,
        emissiveIntensity: 0.45,
        metalness: 0.6,
        roughness: 0.18,
      })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.03;
    group.add(water);

    // Stone Pier platform under hero
    const pier = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.28, 3.2), stoneMat);
    pier.position.set(0, 0.14, 0.6);
    group.add(pier);

    // Distant Lighthouse
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.45, 3.0, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
    );
    tower.position.set(-2.35, 1.5, -2.1);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), glowWindowMat);
    beacon.position.set(-2.35, 3.1, -2.1);
    group.add(tower, beacon);
    animatedParts.push(beacon);

    // Floating Pearl Shell
    const pearl = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 20, 20),
      new THREE.MeshStandardMaterial({
        color: 0xfdf2f8,
        emissive: 0xf472b6,
        emissiveIntensity: 0.6,
        roughness: 0.15,
      })
    );
    pearl.position.set(1.85, 0.65, -1.25);
    group.add(pearl);
    animatedParts.push(pearl);
  } else {
    // Rapunzel Ivy Clocktower
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.92, 4.4, 16), stoneMat);
    spire.position.set(1.9, 2.2, -2.1);
    group.add(spire);
    const spireRoof = new THREE.Mesh(
      new THREE.ConeGeometry(1.05, 1.5, 16),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 })
    );
    spireRoof.position.set(1.9, 5.1, -2.1);
    group.add(spireRoof);

    const clockDial = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), glowWindowMat);
    clockDial.position.set(1.5, 3.4, -1.32);
    clockDial.rotation.y = -0.35;
    group.add(clockDial);

    // Golden cascade braid ribbon
    const braid = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 2.8, 12), goldMat);
    braid.position.set(1.3, 1.65, -1.25);
    group.add(braid);
    animatedParts.push(braid);
  }

  return { group, animatedParts };
}

export const Story3DStage: React.FC<Story3DStageProps> = ({
  theme,
  species,
  heroSpecies,
  mood,
  cameraShot = 'hero',
  endingCategory = null,
  fallbackArtworkUrl,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const moodRef = useRef<StoryMood>(mood);
  const cameraShotRef = useRef<StoryCameraShot>(cameraShot);
  const endingCatRef = useRef<StoryEndingCategory | null>(endingCategory);
  const [webglReady, setWebglReady] = useState(true);

  moodRef.current = mood;
  cameraShotRef.current = cameraShot;
  endingCatRef.current = endingCategory;

  const activeSpecies = species === 'narrator' ? heroSpecies : species;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth || window.innerWidth, el.clientHeight || window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHexMap: Record<StoryBackdropTheme, number> = {
      clockwork_street: 0x041d17,
      royal_parade: 0x0f102c,
      starlight_rail: 0x081529,
      london_tearoom: 0x1a0e29,
      bellflower_garden: 0x061b30,
      sky_clouds: 0x0c2440,
    };
    const fogColor = endingCatRef.current === 'death' ? 0x22060c : bgHexMap[theme];
    scene.fog = new THREE.FogExp2(fogColor, 0.085);

    const camera = new THREE.PerspectiveCamera(
      44,
      (el.clientWidth || window.innerWidth) / (el.clientHeight || window.innerHeight),
      0.1,
      60
    );
    camera.position.set(0, 2.0, 5.4);

    // Three-point cinematic fairytale lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.1);
    keyLight.position.set(3.5, 6.0, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(
      endingCatRef.current === 'death' ? 0xf43f5e : 0xfbbf24,
      2.6,
      14
    );
    rimLight.position.set(-2.5, 2.8, -2.2);
    scene.add(rimLight);

    // Diorama + 3D Hero Actor
    const { group: dioramaGroup, animatedParts } = buildDioramaProps(theme);
    scene.add(dioramaGroup);

    const actor = buildFairytaleAnimal3D(activeSpecies);
    actor.position.set(0, 0.02, 0.45);
    scene.add(actor);

    // Floating 3D atmospheric motes (fireflies / embers / stardust)
    const particleCount = 70;
    const pGeom = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 9.5;
      pPositions[i * 3 + 1] = Math.random() * 4.6 + 0.2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 7.5;
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.09,
      color:
        endingCatRef.current === 'death'
          ? 0xfb7185
          : endingCatRef.current === 'bad'
          ? 0x93c5fd
          : 0xfde047,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(pGeom, pMat);
    scene.add(particles);

    const handleResize = () => {
      if (!el) return;
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    const targetCamPos = new THREE.Vector3(0, 1.9, 5.2);
    const targetLookAt = new THREE.Vector3(0, 1.05, 0);
    const currentLookAt = new THREE.Vector3(0, 1.05, 0);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const curMood = moodRef.current;
      const shot = cameraShotRef.current;
      const endCat = endingCatRef.current;

      // Dynamic lighting per ending mood
      if (endCat === 'death') {
        rimLight.color.setHex(0xf43f5e);
        keyLight.intensity = 1.1;
        pMat.color.setHex(0xf43f5e);
      } else if (endCat === 'bad') {
        rimLight.color.setHex(0x818cf8);
        keyLight.intensity = 1.45;
        pMat.color.setHex(0xbae6fd);
      } else if (endCat === 'good') {
        rimLight.color.setHex(0xfbbf24);
        keyLight.intensity = 2.45;
        pMat.color.setHex(0xfde047);
      }

      // Camera target based on shot
      if (shot === 'wide') {
        targetCamPos.set(Math.sin(t * 0.18) * 0.7, 2.55, 6.6);
        targetLookAt.set(0, 1.15, -0.5);
      } else if (shot === 'closeup') {
        targetCamPos.set(Math.sin(t * 0.25) * 0.35, 1.55, 3.6);
        targetLookAt.set(0, 1.25, 0.3);
      } else if (shot === 'dramatic') {
        targetCamPos.set(-0.85 + Math.sin(t * 0.35) * 0.25, 1.25, 4.15);
        targetLookAt.set(0.15, 1.15, 0.1);
      } else if (shot === 'ending') {
        targetCamPos.set(Math.sin(t * 0.3) * 1.45, 2.05, 4.8);
        targetLookAt.set(0, 1.1, -0.1);
      } else {
        targetCamPos.set(Math.sin(t * 0.22) * 0.45, 1.82, 4.95);
        targetLookAt.set(0, 1.05, 0.1);
      }

      camera.position.lerp(targetCamPos, 0.045);
      currentLookAt.lerp(targetLookAt, 0.055);
      camera.lookAt(currentLookAt);

      // Character mood animation
      const head = actor.getObjectByName('headGroup');
      if (curMood === 'excited' || curMood === 'proud') {
        actor.position.y = 0.02 + Math.abs(Math.sin(t * 4.2)) * 0.14;
        actor.rotation.y = Math.sin(t * 1.8) * 0.14;
        if (head) head.rotation.z = Math.sin(t * 3.0) * 0.07;
      } else if (curMood === 'surprised') {
        actor.position.y = 0.02 + Math.abs(Math.sin(t * 6.0)) * 0.08;
        if (head) head.rotation.x = -0.12;
      } else if (curMood === 'worried' || curMood === 'tragic') {
        actor.position.y = 0.02;
        actor.rotation.y = Math.sin(t * 1.1) * 0.06;
        if (head) {
          head.rotation.x = 0.18;
          head.rotation.z = Math.sin(t * 5.0) * 0.03;
        }
      } else if (curMood === 'curious') {
        actor.position.y = 0.02 + Math.sin(t * 2.2) * 0.04;
        if (head) {
          head.rotation.z = 0.14 + Math.sin(t * 1.5) * 0.04;
          head.rotation.x = 0;
        }
      } else {
        actor.position.y = 0.02 + Math.sin(t * 2.4) * 0.05;
        actor.rotation.y = Math.sin(t * 0.9) * 0.1;
        if (head) {
          head.rotation.x = Math.sin(t * 1.6) * 0.04;
          head.rotation.z = Math.sin(t * 1.1) * 0.05;
        }
      }

      // Diorama props motion
      animatedParts.forEach((part, idx) => {
        part.position.y += Math.sin(t * 2 + idx) * 0.0018;
        part.rotation.y += 0.003 * (idx % 2 === 0 ? 1 : -1);
      });

      // Particles float gently
      const posAttr = pGeom.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + (endCat === 'death' ? -0.006 : 0.007);
        if (py > 4.8) py = 0.2;
        if (py < 0.1) py = 4.6;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      scene.traverse(obj => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach(m => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    };
  }, [theme, activeSpecies]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-slate-950">
      {/* Subtle blended 3D Fairytale Key Art Layer behind the 3D Stage */}
      <img
        src={fallbackArtworkUrl}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
          webglReady ? 'opacity-28 scale-105 blur-[2px]' : 'opacity-65'
        } ${
          endingCategory === 'death'
            ? 'grayscale-[65%] contrast-125 brightness-50'
            : endingCategory === 'bad'
            ? 'saturate-75 brightness-75 hue-rotate-15'
            : 'brightness-90'
        }`}
      />
      {/* Deep Atmospheric Gradient Overlay */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          endingCategory === 'death'
            ? 'bg-gradient-to-t from-black via-rose-950/60 to-slate-950/80'
            : endingCategory === 'bad'
            ? 'bg-gradient-to-t from-slate-950 via-indigo-950/55 to-slate-950/75'
            : 'bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/65'
        }`}
      />
      {/* Live WebGL 3D Fairytale Stage */}
      {webglReady && <div ref={containerRef} className="absolute inset-0 w-full h-full" />}
    </div>
  );
};
