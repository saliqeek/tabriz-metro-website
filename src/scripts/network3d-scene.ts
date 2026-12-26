/**
 * V9 Three.js scene for Line 1.
 * Tabriz visual language: brick-vault arches, girih ground, turquoise rail,
 * antique-gold hub and route, porcelain train. Interactions: drag to orbit,
 * hover/click stations, camera focus, route highlight and animated train.
 */
import type * as ThreeNS from 'three';

type THREE = typeof ThreeNS;

interface StationInfo {
  id: string;
  index: number;
  nameFa: string;
  nameEn: string;
  isHub: boolean;
}

export interface SceneOptions {
  THREE: THREE;
  canvas: HTMLCanvasElement;
  stage: HTMLElement;
  stationData: StationInfo[];
  lang: 'fa' | 'en';
  mobile: boolean;
  reduce: boolean;
  initialRoute: string[];
  initialSelected: number;
  onSelect: (index: number) => void;
}

export interface TrainPlacement {
  /** Fraction 0..1 along the line, from the timetable. */
  u: number;
  /** 1 = towards Noor, -1 = towards Eyl Goli. */
  dir: 1 | -1;
}

export interface SceneApi {
  setRoute: (ids: string[]) => void;
  /** Places the trains that the timetable says are on the line right now. */
  setTrains: (list: TrainPlacement[]) => void;
  select: (index: number) => void;
  resetView: () => void;
  renderOnce: () => void;
  dispose: () => void;
}

export function createNetworkScene(options: SceneOptions): SceneApi {
  const { THREE, canvas, stage, stationData, mobile, reduce, onSelect } = options;
  const N = stationData.length;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'default' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.35 : 1.85));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x061119, 30, 96);

  const camera = new THREE.PerspectiveCamera(mobile ? 42 : 38, 1, 0.1, 130);

  /* ----- lights: cool sky, warm key, copper rim, turquoise and gold accents ----- */
  scene.add(new THREE.HemisphereLight(0xcdeff2, 0x061119, 1.0));
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.65);
  keyLight.position.set(7, 12, 9);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xc57642, 0.85);
  rimLight.position.set(-9, 4, -7);
  scene.add(rimLight);
  const tealLight = new THREE.PointLight(0x56d5cd, 20, 20, 2);
  tealLight.position.set(-4.5, 4.5, 2.5);
  scene.add(tealLight);

  /* ----- station world positions: gentle S-curve along the real west-east line ----- */
  const SPACING = 1.18;
  const positions = stationData.map(
    (_s, i) => new THREE.Vector3((i - (N - 1) / 2) * SPACING, 0, Math.sin(i * 0.62) * 1.25),
  );

  /* ----- girih ground: original eight-point star + cross pattern ----- */
  function makeGirihTexture(): ThreeNS.CanvasTexture {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 256;
    const ctx = tile.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 256);
      ctx.lineWidth = 2;
      const star = (cx: number, cy: number, points: number, outer: number, inner: number) => {
        ctx.beginPath();
        for (let i = 0; i < points * 2; i++) {
          const r = i % 2 === 0 ? outer : inner;
          const a = (Math.PI * i) / points - Math.PI / 2;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      };
      ctx.strokeStyle = 'rgba(230, 166, 79, 0.55)';
      star(128, 128, 8, 88, 54);
      star(128, 128, 8, 46, 28);
      ctx.strokeStyle = 'rgba(86, 213, 205, 0.42)';
      ctx.strokeRect(10, 10, 236, 236);
      ctx.beginPath();
      ctx.moveTo(128, 10);
      ctx.lineTo(128, 246);
      ctx.moveTo(10, 128);
      ctx.lineTo(246, 128);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(tile);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(11, 11);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const girih = makeGirihTexture();
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(64, 64),
    new THREE.MeshBasicMaterial({ map: girih, transparent: true, opacity: 0.42, depthWrite: false }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.03;
  scene.add(ground);

  /* ----- stone plinth with a copper edge: a calm stage for the 18 stations ----- */
  const lineWidth = (N - 1) * SPACING;
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(lineWidth + 3.0, 0.16, 6.4),
    new THREE.MeshStandardMaterial({ color: 0x0b202b, roughness: 0.72, metalness: 0.28 }),
  );
  plinth.position.y = -0.12;
  scene.add(plinth);
  const plinthEdge = new THREE.Mesh(
    new THREE.BoxGeometry(lineWidth + 3.25, 0.035, 6.65),
    new THREE.MeshStandardMaterial({ color: 0x9a512c, roughness: 0.45, metalness: 0.55, emissive: 0x3a1b0c, emissiveIntensity: 0.55 }),
  );
  plinthEdge.position.y = -0.02;
  scene.add(plinthEdge);

  /* ----- brick-vault arcade behind the line (Tabriz bazaar / Blue Mosque motif) ----- */
  const archMat = new THREE.MeshStandardMaterial({
    color: 0x9a512c,
    roughness: 0.55,
    metalness: 0.25,
    emissive: 0x2a1208,
    emissiveIntensity: 0.65,
  });
  const archGlowMat = new THREE.MeshStandardMaterial({
    color: 0x56d5cd,
    roughness: 0.4,
    metalness: 0.2,
    emissive: 0x0e6f72,
    emissiveIntensity: 0.75,
  });
  function makeArch(cx: number, z: number, scale: number, material: ThreeNS.Material) {
    const raw: [number, number][] = [
      [-1.55, 0], [-1.55, 2.0], [-1.3, 2.85], [-0.65, 3.6], [0, 4.05],
      [0.65, 3.6], [1.3, 2.85], [1.55, 2.0], [1.55, 0],
    ];
    const pts = raw.map(([x, y]) => new THREE.Vector3(cx + x * scale, y * scale, z));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
    const geo = new THREE.TubeGeometry(curve, mobile ? 36 : 56, 0.06 * scale, 6, false);
    return new THREE.Mesh(geo, material);
  }
  const archZ = -3.8;
  for (const cx of [-8.4, -4.2, 0, 4.2, 8.4]) {
    scene.add(makeArch(cx, archZ, 1, archMat));
  }
  scene.add(makeArch(0, archZ + 0.25, 0.72, archGlowMat));

  /* ----- rail: turquoise tube with a soft additive glow ----- */
  const curvePoints = positions.map((p) => new THREE.Vector3(p.x, 0.12, p.z));
  const curve = new THREE.CatmullRomCurve3(curvePoints, false, 'catmullrom', 0.5);
  const rail = new THREE.Mesh(
    new THREE.TubeGeometry(curve, mobile ? 140 : 240, 0.05, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x56d5cd, emissive: 0x0e6f72, emissiveIntensity: 1.15, roughness: 0.3, metalness: 0.35 }),
  );
  scene.add(rail);
  const railGlow = new THREE.Mesh(
    new THREE.TubeGeometry(curve, mobile ? 80 : 140, 0.17, 6, false),
    new THREE.MeshBasicMaterial({ color: 0x56d5cd, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  scene.add(railGlow);

  /* ----- stations: stone base, glowing ring, porcelain core, octahedron cap ----- */
  const baseGeo = new THREE.CylinderGeometry(0.22, 0.28, 0.08, 20);
  const ringGeo = new THREE.TorusGeometry(0.2, 0.045, 10, 32);
  const coreGeo = new THREE.CylinderGeometry(0.045, 0.065, 0.42, 10);
  const capGeo = new THREE.OctahedronGeometry(0.105, 0);
  const hubRingGeo = new THREE.TorusGeometry(0.34, 0.028, 8, 40);
  const beamGeo = new THREE.CylinderGeometry(0.018, 0.03, 1.25, 8);
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x122b38, roughness: 0.6, metalness: 0.42 });
  interface StationObj {
    group: ThreeNS.Group;
    ring: ThreeNS.Mesh;
    core: ThreeNS.Mesh;
    cap: ThreeNS.Mesh;
    beam: ThreeNS.Mesh;
    ringMat: ThreeNS.MeshStandardMaterial;
    coreMat: ThreeNS.MeshStandardMaterial;
    capMat: ThreeNS.MeshStandardMaterial;
    baseColor: number;
    baseEmissive: number;
  }
  const stations3d: StationObj[] = [];
  const raycastTargets: ThreeNS.Object3D[] = [];
  stationData.forEach((s, i) => {
    const group = new THREE.Group();
    group.position.copy(positions[i]!);
    const isHub = s.isHub;
    const baseColor = isHub ? 0xf0b55f : 0x6fe6de;
    const baseEmissive = isHub ? 0x8a5410 : 0x147d7d;
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 0.02;
    const ringMat = new THREE.MeshStandardMaterial({ color: baseColor, emissive: baseEmissive, emissiveIntensity: 1.1, roughness: 0.32, metalness: 0.35 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.16;
    const coreMat = new THREE.MeshStandardMaterial({ color: 0xe9e1d3, emissive: baseEmissive, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.15, transparent: true, opacity: 0.86 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.y = 0.4;
    const capMat = new THREE.MeshStandardMaterial({ color: baseColor, emissive: baseEmissive, emissiveIntensity: 1.2, roughness: 0.3, metalness: 0.3 });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 0.66;
    group.add(base, ring, core, cap);
    if (isHub) {
      const hubRing = new THREE.Mesh(
        hubRingGeo,
        new THREE.MeshStandardMaterial({ color: 0xe6a64f, emissive: 0xb3640a, emissiveIntensity: 1.0, roughness: 0.35, metalness: 0.4 }),
      );
      hubRing.rotation.x = -Math.PI / 2;
      hubRing.position.y = 0.05;
      group.add(hubRing);
    }
    const beam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: 0xffe0a8, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    beam.position.y = 1.32;
    beam.visible = false;
    group.add(beam);
    for (const m of [base, ring, core, cap]) {
      m.userData.stationIndex = i;
      raycastTargets.push(m);
    }
    scene.add(group);
    stations3d.push({ group, ring, core, cap, beam, ringMat, coreMat, capMat, baseColor, baseEmissive });
  });

  const hubIdx = stationData.findIndex((s) => s.isHub);
  const hubPos = positions[hubIdx >= 0 ? hubIdx : 0]!;
  const hubLight = new THREE.PointLight(0xe6a64f, 20, 10, 2);
  hubLight.position.set(hubPos.x, 1.5, hubPos.z);
  scene.add(hubLight);

  /* ----- route overlay: a glowing gold tube along the selected path ----- */
  const routeMat = new THREE.MeshStandardMaterial({ color: 0xf0b55f, emissive: 0xc57642, emissiveIntensity: 1.35, roughness: 0.25, metalness: 0.3 });
  let routeMesh: ThreeNS.Mesh | null = null;
  function updateRouteTube(ids: string[]) {
    if (routeMesh) {
      scene.remove(routeMesh);
      routeMesh.geometry.dispose();
      routeMesh = null;
    }
    if (!ids || ids.length < 2) return;
    const pts: ThreeNS.Vector3[] = [];
    for (const id of ids) {
      const idx = stationData.findIndex((s) => s.id === id);
      if (idx >= 0) {
        const p = positions[idx]!;
        pts.push(new THREE.Vector3(p.x, 0.2, p.z));
      }
    }
    if (pts.length < 2) return;
    const routeCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    routeMesh = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, Math.max(28, pts.length * 14), 0.078, 8, false), routeMat);
    scene.add(routeMesh);
  }

  /* ----- trains: 3-car consists whose place comes from the timetable -----
     The controller works out which trains the published schedule puts on the
     line at this moment, and feeds their position here. The scene only draws.
     Turquoise glass and stripe = towards Noor; amber = towards Eyl Goli. */
  const CAR_GAP_U = 1.13 / ((N - 1) * SPACING);
  const MAX_TRAINS = mobile ? 4 : 8;
  const trainBodyMat = new THREE.MeshStandardMaterial({ color: 0xf3eee4, roughness: 0.32, metalness: 0.35 });
  const trainRoofMat = new THREE.MeshStandardMaterial({ color: 0x0b2b35, roughness: 0.4, metalness: 0.35, emissive: 0x062028, emissiveIntensity: 0.4 });
  const trainDarkMat = new THREE.MeshStandardMaterial({ color: 0x08141c, roughness: 0.8 });
  const trainLampMat = new THREE.MeshBasicMaterial({ color: 0xffd28a });
  type Accent = { glass: number; glassEm: number; stripe: number; stripeEm: number };
  function accentFor(dir: 1 | -1): Accent {
    return dir === 1
      ? { glass: 0x0b2633, glassEm: 0x1d8f92, stripe: 0x56d5cd, stripeEm: 0x0e6f72 }
      : { glass: 0x2a1c0c, glassEm: 0xb3640a, stripe: 0xe6a64f, stripeEm: 0x8a5410 };
  }
  interface TrainView {
    cars: ThreeNS.Group[];
    glassMats: ThreeNS.MeshStandardMaterial[];
    stripeMats: ThreeNS.MeshStandardMaterial[];
    uShown: number;
    uTarget: number;
    dir: 1 | -1;
    live: boolean;
  }
  const trainViews: (TrainView | undefined)[] = [];
  function buildCar(
    isFront: boolean,
    accent: Accent,
    glassMats: ThreeNS.MeshStandardMaterial[],
    stripeMats: ThreeNS.MeshStandardMaterial[],
    withHeadLight: boolean,
  ): ThreeNS.Group {
    const car = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.4, 1.05), trainBodyMat);
    body.position.y = 0.42;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.86), trainRoofMat);
    roof.position.y = 0.7;
    const glassMat = new THREE.MeshStandardMaterial({ color: accent.glass, emissive: accent.glassEm, emissiveIntensity: 0.85, roughness: 0.2, metalness: 0.5 });
    glassMats.push(glassMat);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.13, 0.78), glassMat);
    glass.position.y = 0.5;
    const stripeMat = new THREE.MeshStandardMaterial({ color: accent.stripe, emissive: accent.stripeEm, emissiveIntensity: 0.7, roughness: 0.35, metalness: 0.45 });
    stripeMats.push(stripeMat);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.455, 0.045, 1.06), stripeMat);
    stripe.position.y = 0.25;
    car.add(body, roof, glass, stripe);
    for (const side of [-1, 1]) {
      for (const z of [-0.32, 0.32]) {
        const wheel = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.24), trainDarkMat);
        wheel.position.set(side * 0.23, 0.14, z);
        car.add(wheel);
      }
    }
    if (isFront) {
      for (const x of [-0.13, 0.13]) {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), trainLampMat);
        lamp.position.set(x, 0.35, 0.54);
        car.add(lamp);
      }
      if (withHeadLight) {
        const headLight = new THREE.PointLight(0xffd28a, 4, 5, 2);
        headLight.position.set(0, 0.42, 0.62);
        car.add(headLight);
      }
    }
    return car;
  }
  function spawnTrain(dir: 1 | -1, withHeadLight: boolean): TrainView {
    const accent = accentFor(dir);
    const glassMats: ThreeNS.MeshStandardMaterial[] = [];
    const stripeMats: ThreeNS.MeshStandardMaterial[] = [];
    const cars = [
      buildCar(true, accent, glassMats, stripeMats, withHeadLight),
      buildCar(false, accent, glassMats, stripeMats, false),
      buildCar(false, accent, glassMats, stripeMats, false),
    ];
    for (const car of cars) {
      car.visible = false;
      scene.add(car);
    }
    return { cars, glassMats, stripeMats, uShown: 0, uTarget: 0, dir, live: false };
  }
  function paintTrain(v: TrainView, dir: 1 | -1) {
    if (v.dir === dir) return;
    v.dir = dir;
    const a = accentFor(dir);
    for (const m of v.glassMats) {
      m.color.setHex(a.glass);
      m.emissive.setHex(a.glassEm);
    }
    for (const m of v.stripeMats) {
      m.color.setHex(a.stripe);
      m.emissive.setHex(a.stripeEm);
    }
  }
  function placeCars(cars: ThreeNS.Group[], u: number, dir: 1 | -1) {
    cars.forEach((car, idx) => {
      const uu = Math.max(0, Math.min(1, u - dir * idx * CAR_GAP_U));
      curve.getPoint(uu, tmpP);
      curve.getTangent(uu, tmpT);
      car.position.copy(tmpP);
      car.lookAt(tmpP.x + tmpT.x * dir, tmpP.y + tmpT.y * 0.2, tmpP.z + tmpT.z * dir);
    });
  }
  function stepTrains(dt: number) {
    for (const v of trainViews) {
      if (!v) continue;
      if (!v.live) {
        for (const car of v.cars) car.visible = false;
        continue;
      }
      if (reduce) v.uShown = v.uTarget;
      else v.uShown += (v.uTarget - v.uShown) * Math.min(1, dt * 1.4);
      placeCars(v.cars, v.uShown, v.dir);
      for (const car of v.cars) car.visible = true;
    }
  }

  /* ----- floating dust: turquoise and gold motes above the plinth ----- */
  const particleCount = mobile ? 44 : 88;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    particlePos[i * 3] = (Math.random() - 0.5) * 24;
    particlePos[i * 3 + 1] = Math.random() * 5.6 + 0.5;
    particlePos[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0x9df4ee, size: 0.055, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* ----- state ----- */
  const markerButtons = Array.from(stage.querySelectorAll<HTMLButtonElement>('.n3d__marker'));
  let routeSet = new Set<string>(options.initialRoute);
  let selectedIndex = Math.max(0, Math.min(N - 1, options.initialSelected));
  let hoveredIndex = -1;
  const tmpP = new THREE.Vector3();
  const tmpT = new THREE.Vector3();
  const lookAtPoint = new THREE.Vector3(0, 0.72, 0);
  let width = 1;
  let height = 1;
  let baseRadius = 30;
  let baseEl = 0.3;
  let focusX = 0;
  let focusTargetX = 0;
  let focusZoom = 1;
  let focusZoomTarget = 1;
  let yaw = 0;
  let yawTarget = 0;
  let pitch = 0;
  let pitchTarget = 0;
  let clock = 0;

  /* On narrow screens the line fills the width from far away, so the vaults
     and stations look small. Tilt the camera to a diagonal, closer view and
     fit the whole plinth + arcade into the frame. */
  const mobileYaw = mobile ? -0.62 : 0;

  function fitMobileRadius(az: number, el: number): number {
    const halfX = lineWidth / 2 + 1.7;
    const corners: ThreeNS.Vector3[] = [];
    for (const x of [-halfX, halfX]) {
      for (const y of [-0.25, 4.15]) {
        for (const z of [-4.3, 3.4]) corners.push(new THREE.Vector3(x, y, z));
      }
    }
    const dir = new THREE.Vector3(
      Math.cos(el) * Math.sin(az),
      Math.sin(el),
      Math.cos(el) * Math.cos(az),
    );
    const fits = (d: number) => {
      camera.position.copy(lookAtPoint).addScaledVector(dir, d);
      camera.lookAt(lookAtPoint);
      camera.updateMatrixWorld();
      return corners.every((p) => {
        tmpP.copy(p).project(camera);
        return Math.abs(tmpP.x) <= 0.92 && Math.abs(tmpP.y) <= 0.84 && tmpP.z > -1 && tmpP.z < 1;
      });
    };
    let lo = 6;
    let hi = 70;
    for (let i = 0; i < 26; i++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) hi = mid;
      else lo = mid;
    }
    return hi;
  }

  function layout() {
    width = Math.max(1, stage.clientWidth);
    height = Math.max(1, stage.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (mobile) {
      baseEl = 0.54;
      baseRadius = fitMobileRadius(mobileYaw, baseEl);
    } else {
      const halfSpan = lineWidth / 2 + 1.15;
      const hTan = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect;
      const zFit = (halfSpan / hTan) * 0.9;
      const baseY = zFit * 0.5;
      baseEl = Math.atan2(baseY - lookAtPoint.y, zFit);
      baseRadius = Math.sqrt(zFit * zFit + (baseY - lookAtPoint.y) ** 2);
    }
    render();
  }

  function applyHighlight() {
    stationData.forEach((s, i) => {
      const obj = stations3d[i]!;
      const isSelected = i === selectedIndex;
      const onRoute = routeSet.has(s.id);
      const isHovered = i === hoveredIndex;
      let color = obj.baseColor;
      let emissive = obj.baseEmissive;
      let scale = 1;
      let ringIntensity = 1.1;
      if (isSelected) {
        color = 0xffffff;
        emissive = 0xffe2b1;
        scale = 1.34;
        ringIntensity = 1.65;
      } else if (onRoute) {
        color = 0xf0b55f;
        emissive = 0xb3640a;
        scale = 1.12;
        ringIntensity = 1.4;
      } else if (isHovered) {
        color = 0xbff7f2;
        emissive = 0x5ee0d8;
        scale = 1.1;
        ringIntensity = 1.5;
      }
      obj.ringMat.color.setHex(color);
      obj.ringMat.emissive.setHex(emissive);
      obj.ringMat.emissiveIntensity = ringIntensity;
      obj.capMat.color.setHex(color);
      obj.capMat.emissive.setHex(emissive);
      obj.coreMat.emissive.setHex(isSelected ? 0xffd28a : onRoute ? 0x7a4a0a : isHovered ? 0x1b8f8f : 0x147d7d);
      obj.coreMat.emissiveIntensity = isSelected ? 0.8 : 0.35;
      obj.beam.visible = isSelected;
      obj.group.scale.setScalar(scale);
    });
    markerButtons.forEach((b, i) => {
      b.classList.toggle('is-route', routeSet.has(stationData[i]!.id));
      b.classList.toggle('is-selected', i === selectedIndex);
    });
  }

  function updateMarkers() {
    const rect = stage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    stationData.forEach((_s, i) => {
      tmpP.copy(positions[i]!);
      tmpP.y = 0.95;
      tmpP.project(camera);
      const btn = markerButtons[i];
      if (!btn) return;
      const visible = tmpP.z < 1 && tmpP.z > -1;
      if (!visible) {
        btn.style.visibility = 'hidden';
        return;
      }
      btn.style.visibility = 'visible';
      const pad = mobile ? 12 : 24;
      const x = Math.min(rect.width - pad, Math.max(pad, (tmpP.x * 0.5 + 0.5) * rect.width));
      const y = Math.min(rect.height - pad, Math.max(pad + (mobile ? 14 : 18), (-tmpP.y * 0.5 + 0.5) * rect.height));
      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    });
  }

  function render() {
    const idleYaw = reduce ? 0 : Math.sin(clock * 0.16) * 0.035;
    const az = mobileYaw + yaw + idleYaw;
    const el = Math.max(0.12, Math.min(1.05, baseEl + pitch));
    const radius = baseRadius / focusZoom;
    lookAtPoint.set(focusX, 0.72, 0);
    const cosEl = Math.cos(el);
    camera.position.set(
      lookAtPoint.x + radius * cosEl * Math.sin(az),
      lookAtPoint.y + radius * Math.sin(el),
      lookAtPoint.z + radius * cosEl * Math.cos(az),
    );
    camera.lookAt(lookAtPoint);
    /* The skyline layer behind the canvas parallaxes with the camera. */
    stage.style.setProperty('--n3d-yaw', (yaw + idleYaw).toFixed(4));
    updateMarkers();
    renderer.render(scene, camera);
  }

  /* ----- loop ----- */
  let raf = 0;
  let last = 0;
  let inView = false;

  function frame(now: number) {
    raf = 0;
    if (!inView || document.hidden) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += dt;
    yaw += (yawTarget - yaw) * 0.12;
    pitch += (pitchTarget - pitch) * 0.12;
    focusX += (focusTargetX - focusX) * 0.075;
    focusZoom += (focusZoomTarget - focusZoom) * 0.075;
    stepTrains(dt);
    particles.rotation.y = clock * 0.018;
    routeMat.emissiveIntensity = 1.15 + Math.sin(clock * 2.4) * 0.28;
    render();
    raf = window.requestAnimationFrame(frame);
  }

  function ensureLoop() {
    if (reduce || raf) return;
    if (inView && !document.hidden) {
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
  }

  const ro = new ResizeObserver(() => layout());
  ro.observe(stage);

  /* ----- pointer: hover highlight, click select, drag to orbit ----- */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let dragging = false;
  let activePointer: number | null = null;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let moved = false;

  function pick(clientX: number, clientY: number): number {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(raycastTargets, false)[0];
    const idx = hit?.object.userData.stationIndex;
    return typeof idx === 'number' ? idx : -1;
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragging = true;
    activePointer = event.pointerId;
    moved = false;
    downX = lastX = event.clientX;
    downY = lastY = event.clientY;
    try { canvas.setPointerCapture(event.pointerId); } catch { /* ignore */ }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (dragging && event.pointerId === activePointer) {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (Math.abs(event.clientX - downX) > 5 || Math.abs(event.clientY - downY) > 5) moved = true;
      yawTarget = Math.max(-0.7, Math.min(0.7, yawTarget - dx * 0.006));
      pitchTarget = Math.max(-0.2, Math.min(0.24, pitchTarget + dy * 0.0035));
      if (reduce) { yaw = yawTarget; pitch = pitchTarget; render(); }
      return;
    }
    if (event.pointerType === 'mouse') {
      const idx = pick(event.clientX, event.clientY);
      if (idx !== hoveredIndex) {
        hoveredIndex = idx;
        canvas.style.cursor = idx >= 0 ? 'pointer' : '';
        applyHighlight();
        if (reduce) render();
      }
    }
  });

  function endDrag(event: PointerEvent) {
    if (!dragging || event.pointerId !== activePointer) return;
    dragging = false;
    activePointer = null;
    try { canvas.releasePointerCapture(event.pointerId); } catch { /* ignore */ }
    if (!moved) {
      const idx = pick(event.clientX, event.clientY);
      if (idx >= 0) onSelect(idx);
    }
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => {
    if (hoveredIndex !== -1) {
      hoveredIndex = -1;
      canvas.style.cursor = '';
      applyHighlight();
      if (reduce) render();
    }
  });

  /* ----- pause off-screen and in hidden tabs; reduced motion stays still ----- */
  if (!reduce) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView) ensureLoop();
        },
        { threshold: 0.02 },
      );
      io.observe(stage);
    } else {
      inView = true;
      ensureLoop();
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) ensureLoop();
    });
  }

  const api: SceneApi = {
    setRoute(ids: string[]) {
      routeSet = new Set(ids);
      updateRouteTube(ids);
      applyHighlight();
      if (reduce) render();
    },
    setTrains(list) {
      for (const v of trainViews) if (v) v.live = false;
      list.slice(0, MAX_TRAINS).forEach((t, i) => {
        let v = trainViews[i];
        const fresh = !v;
        if (!v) {
          v = spawnTrain(t.dir, i === 0);
          trainViews[i] = v;
        }
        const wasLive = v.live;
        paintTrain(v, t.dir);
        v.live = true;
        v.uTarget = Math.max(0, Math.min(1, t.u));
        if (fresh || !wasLive) v.uShown = v.uTarget;
      });
      stepTrains(0);
      if (reduce) render();
    },
    select(index: number) {
      selectedIndex = Math.max(0, Math.min(N - 1, index));
      const p = positions[selectedIndex]!;
      focusTargetX = p.x * (mobile ? 0.34 : 0.22);
      focusZoomTarget = mobile ? 1.16 : 1.06;
      applyHighlight();
      if (reduce) {
        focusX = focusTargetX;
        focusZoom = focusZoomTarget;
        render();
      }
    },
    resetView() {
      selectedIndex = hubIdx >= 0 ? hubIdx : 0;
      focusTargetX = 0;
      focusZoomTarget = 1;
      yawTarget = 0;
      pitchTarget = 0;
      hoveredIndex = -1;
      applyHighlight();
      if (reduce) {
        focusX = 0;
        focusZoom = 1;
        yaw = 0;
        pitch = 0;
        render();
      }
    },
    renderOnce() {
      if (reduce) render();
    },
    dispose() {
      if (raf) window.cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      scene.traverse((obj) => {
        const mesh = obj as ThreeNS.Mesh;
        mesh.geometry?.dispose?.();
        const mat = mesh.material as ThreeNS.Material | ThreeNS.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose?.();
      });
      girih.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    },
  };

  updateRouteTube(Array.from(routeSet));
  applyHighlight();
  layout();
  return api;
}
