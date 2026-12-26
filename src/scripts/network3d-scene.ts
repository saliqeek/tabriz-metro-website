/**
 * V9 Three.js scene for Line 1.
 * Tabriz visual language: brick-vault arches, girih ground, turquoise rail,
 * antique-gold hub and route, porcelain train. Interactions: drag to orbit,
 * hover/click stations, camera focus, route highlight and animated train.
 *
 * The railway is modelled as two separate tracks, one per direction, with side
 * platforms, canopies, station name gantries and tunnel portals at both ends.
 * The cars are made of a rounded body, a glazed window band, sliding doors,
 * bogies with turning wheels, roof equipment, a sloped cab front with headlights
 * and a destination board, and red tail lamps.
 *
 * Nothing here invents a position: every frame the scene asks the controller
 * where the published timetable puts each train at this exact minute, and places
 * the cars there directly. There is no sampling, no held history and no
 * interpolation; the glide between two stations and the standing still at a
 * station both come from the timetable's own clock.
 */
import type * as ThreeNS from 'three';
import { preciseNowMinutes } from '@/utils/trains';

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
  /** Every train the published timetable puts on the line at `nowMinutes`. */
  trainAt: (nowMinutes: number) => TrainPlacement[];
}

export interface TrainPlacement {
  /** Stable identity of the trip, so its cars stay the same cars each frame. */
  id: string;
  /** Fraction 0..1 along the line, from the timetable. */
  u: number;
  /** 1 = towards Noor, -1 = towards Eyl Goli. */
  dir: 1 | -1;
  /** True while the timetable has this train standing at a station. */
  atStation: boolean;
}

export interface SceneApi {
  setRoute: (ids: string[]) => void;
  select: (index: number) => void;
  resetView: () => void;
  renderOnce: () => void;
  dispose: () => void;
}

/* Line 1 is modelled at a readable stylised scale: one station spacing is
   SPACING world units. Everything below is in those units. */
const SPACING = 1.18;
/** Half distance between the two direction tracks, from the line centre. */
const TRACK_OFFSET = 0.19;
/** Half distance between the two rails of one track. */
const RAIL_SEP = 0.065;
const RAIL_Y = 0.14;
const RAIL_R = 0.024;
/** Car body: length along the track, width across, height. */
const CAR_LEN = 0.52;
const CAR_W = 0.24;
const CAR_H = 0.3;
const CAR_SILL = 0.24;
const CAR_GAP = 0.055;
/** Platform and gantry placement, measured from the line centre. */
const PLAT_CENTER = 0.51;
const PLAT_LEN = 0.98;
const PLAT_WID = 0.44;
const PLAT_TOP = 0.2;
const CANOPY_Y = 1.42;
const POST_LATERAL = 0.76;
const GANTRY_Y = 2.02;
const LABEL_Y = 2.34;
export function createNetworkScene(options: SceneOptions): SceneApi {
  const { THREE, canvas, stage, stationData, mobile, reduce, onSelect } = options;
  const N = stationData.length;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'default' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.35 : 1.85));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  /* Fog distances follow the framing distance, set in layout(). */
  scene.fog = new THREE.Fog(0x061119, 40, 110);

  const camera = new THREE.PerspectiveCamera(mobile ? 42 : 38, 1, 0.1, 130);

  /* ----- lights: cool sky, warm key, copper rim, turquoise and gold accents ----- */
  scene.add(new THREE.HemisphereLight(0xcdeff2, 0x061119, 1.0));
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.65);
  keyLight.position.set(7, 12, 9);
  scene.add(keyLight);
  /* Kept low: a strong copper rim light turned the whole plinth into one large
     orange slab that pulled the eye away from the line and the trains. */
  const rimLight = new THREE.DirectionalLight(0xc57642, 0.42);
  rimLight.position.set(-9, 4, -7);
  scene.add(rimLight);
  const tealLight = new THREE.PointLight(0x56d5cd, 20, 20, 2);
  tealLight.position.set(-4.5, 4.5, 2.5);
  scene.add(tealLight);

  /* ----- station world positions: gentle S-curve along the real west-east line ----- */
  const positions = stationData.map(
    (_s, i) => new THREE.Vector3((i - (N - 1) / 2) * SPACING, 0, Math.sin(i * 0.62) * 1.25),
  );
  const baseCurve = new THREE.CatmullRomCurve3(
    positions.map((p) => new THREE.Vector3(p.x, RAIL_Y, p.z)),
    false,
    'catmullrom',
    0.5,
  );

  const UP = new THREE.Vector3(0, 1, 0);
  const tmpP = new THREE.Vector3();
  const tmpT = new THREE.Vector3();

  /** Lateral (across the track) unit vector at a curve parameter. */
  function lateralAt(u: number, out: ThreeNS.Vector3): ThreeNS.Vector3 {
    baseCurve.getTangent(u, tmpT).normalize();
    return out.crossVectors(tmpT, UP).normalize();
  }
  /** Laterals at every station, used to place platforms and gantries. */
  const laterals = positions.map((_p, i) => lateralAt(i / (N - 1), new THREE.Vector3()).clone());

  /** The centreline of one direction's track: the line centre pushed sideways. */
  function trackCurve(dir: 1 | -1): ThreeNS.CatmullRomCurve3 {
    const pts: ThreeNS.Vector3[] = [];
    const side = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      baseCurve.getPoint(u, tmpP);
      lateralAt(u, side);
      const off = dir * TRACK_OFFSET;
      pts.push(new THREE.Vector3(tmpP.x + side.x * off, RAIL_Y, tmpP.z + side.z * off));
    }
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
  }
  /** Same curve, shifted sideways again: one of the two rails of a track. */
  function railCurve(dir: 1 | -1, sep: number): ThreeNS.CatmullRomCurve3 {
    const pts: ThreeNS.Vector3[] = [];
    const side = new THREE.Vector3();
    const c = trackCurve(dir);
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      c.getPoint(u, tmpP);
      c.getTangent(u, tmpT).normalize();
      side.crossVectors(tmpT, UP).normalize().multiplyScalar(sep);
      pts.push(new THREE.Vector3(tmpP.x + side.x, tmpP.y, tmpP.z + side.z));
    }
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
  }

  const curves: Record<1 | -1, ThreeNS.CatmullRomCurve3> = {
    1: trackCurve(1),
    [-1]: trackCurve(-1),
  };
  /** Arc length of each track, so a point can be stepped past the line ends. */
  const curveLen: Record<1 | -1, number> = { 1: curves[1].getLength(), [-1]: curves[-1].getLength() };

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
    new THREE.MeshStandardMaterial({ color: 0x6b3a20, roughness: 0.5, metalness: 0.5, emissive: 0x2a1208, emissiveIntensity: 0.2 }),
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

  /* ----- shared railway materials ----- */
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc2ced6, roughness: 0.22, metalness: 0.92 });
  const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x14232c, roughness: 0.85, metalness: 0.1 });
  const bedMat = new THREE.MeshStandardMaterial({ color: 0x0a1a22, roughness: 0.9, metalness: 0.05 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x1b303a, roughness: 0.78, metalness: 0.12 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x0e2530, roughness: 0.5, metalness: 0.35 });
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xe6a64f, emissive: 0x8a5410, emissiveIntensity: 0.6, roughness: 0.5 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0x24414c, roughness: 0.45, metalness: 0.55 });

  /** A flat ribbon that follows a curve: track bed, walkway edges. */
  function ribbon(curve: ThreeNS.CatmullRomCurve3, halfWidth: number, yOff: number, segs: number): ThreeNS.BufferGeometry {
    const pos: number[] = [];
    const nor: number[] = [];
    const idx: number[] = [];
    const side = new THREE.Vector3();
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      curve.getPoint(u, tmpP);
      curve.getTangent(u, tmpT).normalize();
      side.crossVectors(tmpT, UP).normalize().multiplyScalar(halfWidth);
      const y = tmpP.y + yOff;
      pos.push(tmpP.x - side.x, y, tmpP.z - side.z, tmpP.x + side.x, y, tmpP.z + side.z);
      nor.push(0, 1, 0, 0, 1, 0);
      if (i < segs) {
        const a = i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setIndex(idx);
    return g;
  }

  /** Sleepers as one instanced mesh per track. */
  function buildSleepers(curve: ThreeNS.CatmullRomCurve3, count: number): ThreeNS.InstancedMesh {
    const geo = new THREE.BoxGeometry(RAIL_SEP * 2 + 0.07, 0.03, 0.055);
    const mesh = new THREE.InstancedMesh(geo, sleeperMat, count);
    const dummy = new THREE.Object3D();
    const p = new THREE.Vector3();
    const t = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      curve.getPoint(u, p);
      curve.getTangent(u, t).normalize();
      dummy.position.set(p.x, p.y - 0.022, p.z);
      dummy.lookAt(p.x + t.x, p.y - 0.022 + t.y, p.z + t.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  }

  const SLEEPERS = mobile ? 120 : 210;
  const RAIL_SEGS = mobile ? 90 : 160;
  for (const dir of [1, -1] as const) {
    const c = curves[dir];
    scene.add(new THREE.Mesh(ribbon(c, RAIL_SEP + 0.075, -0.03, RAIL_SEGS), bedMat));
    for (const sep of [-RAIL_SEP, RAIL_SEP]) {
      scene.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(railCurve(dir, sep), RAIL_SEGS, RAIL_R, 6, false),
          steelMat,
        ),
      );
    }
    scene.add(buildSleepers(c, SLEEPERS));
  }

  /* The turquoise glow tube that reads as "Line 1" from far away, kept under
     the steel so the route colour still shows on the viaduct. */
  const railGlow = new THREE.Mesh(
    new THREE.TubeGeometry(baseCurve, mobile ? 80 : 140, 0.17, 6, false),
    new THREE.MeshBasicMaterial({ color: 0x56d5cd, transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  railGlow.position.y = -0.06;
  scene.add(railGlow);

  /* ----- stations: side platforms, canopies, and a lit name gantry ----- */
  const dummy = new THREE.Object3D();
  /** One instanced mesh holding both platforms of all 18 stations. */
  function buildSideInstances(
    geo: ThreeNS.BufferGeometry,
    mat: ThreeNS.Material,
    lateral: number,
    y: number,
  ): ThreeNS.InstancedMesh {
    const mesh = new THREE.InstancedMesh(geo, mat, N * 2);
    const t = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      baseCurve.getTangent(u, t).normalize();
      const p = positions[i]!;
      const side = laterals[i]!;
      for (const sign of [-1, 1] as const) {
        const k = i * 2 + (sign < 0 ? 0 : 1);
        dummy.position.set(p.x + side.x * lateral * sign, y, p.z + side.z * lateral * sign);
        dummy.lookAt(p.x + side.x * lateral * sign + t.x, y + t.y, p.z + side.z * lateral * sign + t.z);
        dummy.updateMatrix();
        mesh.setMatrixAt(k, dummy.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  }
  scene.add(buildSideInstances(new THREE.BoxGeometry(PLAT_LEN, PLAT_TOP, PLAT_WID), concreteMat, PLAT_CENTER, PLAT_TOP / 2));
  scene.add(buildSideInstances(new THREE.BoxGeometry(PLAT_LEN, 0.012, 0.055), stripMat, PLAT_CENTER - PLAT_WID / 2 + 0.03, PLAT_TOP + 0.006));
  scene.add(buildSideInstances(new THREE.BoxGeometry(PLAT_LEN + 0.08, 0.055, PLAT_WID + 0.16), canopyMat, PLAT_CENTER, CANOPY_Y));
  scene.add(buildSideInstances(new THREE.CylinderGeometry(0.028, 0.032, CANOPY_Y - PLAT_TOP, 8), postMat, PLAT_CENTER + PLAT_WID / 2 - 0.06, (CANOPY_Y + PLAT_TOP) / 2));
  scene.add(buildSideInstances(new THREE.CylinderGeometry(0.032, 0.036, GANTRY_Y, 8), postMat, POST_LATERAL, GANTRY_Y / 2));

  /* Station name gantry: a crossbeam and a glowing panel over both tracks. */
  const beamGeo = new THREE.BoxGeometry(POST_LATERAL * 2 + 0.1, 0.075, 0.09);
  const panelGeo = new THREE.BoxGeometry(0.46, 0.24, 0.055);
  const ringGeo = new THREE.TorusGeometry(0.19, 0.028, 10, 30);
  const capGeo = new THREE.OctahedronGeometry(0.085, 0);
  const liftGeo = new THREE.CylinderGeometry(0.016, 0.026, 1.15, 8);
  interface StationObj {
    group: ThreeNS.Group;
    panel: ThreeNS.Mesh;
    ring: ThreeNS.Mesh;
    cap: ThreeNS.Mesh;
    beam: ThreeNS.Mesh;
    panelMat: ThreeNS.MeshStandardMaterial;
    ringMat: ThreeNS.MeshStandardMaterial;
    capMat: ThreeNS.MeshStandardMaterial;
    baseColor: number;
    baseEmissive: number;
  }
  const stations3d: StationObj[] = [];
  const raycastTargets: ThreeNS.Object3D[] = [];
  stationData.forEach((s, i) => {
    const group = new THREE.Group();
    const p = positions[i]!;
    group.position.set(p.x, 0, p.z);
    const isHub = s.isHub;
    const baseColor = isHub ? 0xf0b55f : 0x6fe6de;
    const baseEmissive = isHub ? 0x8a5410 : 0x147d7d;
    const crossbeam = new THREE.Mesh(beamGeo, postMat);
    crossbeam.position.y = GANTRY_Y;
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x0a1a22, emissive: baseEmissive, emissiveIntensity: 1.0, roughness: 0.35, metalness: 0.2 });
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.position.y = GANTRY_Y + 0.16;
    const ringMat = new THREE.MeshStandardMaterial({ color: baseColor, emissive: baseEmissive, emissiveIntensity: 1.1, roughness: 0.32, metalness: 0.35 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = GANTRY_Y + 0.16;
    const capMat = new THREE.MeshStandardMaterial({ color: baseColor, emissive: baseEmissive, emissiveIntensity: 1.2, roughness: 0.3, metalness: 0.3 });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = GANTRY_Y + 0.36;
    const beam = new THREE.Mesh(
      liftGeo,
      new THREE.MeshBasicMaterial({ color: 0xffe0a8, transparent: true, opacity: 0.26, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    beam.position.y = GANTRY_Y + 0.95;
    beam.visible = false;
    group.add(crossbeam, panel, ring, cap, beam);
    /* Face the gantry along the line. */
    const t = new THREE.Vector3();
    baseCurve.getTangent(i / (N - 1), t).normalize();
    group.lookAt(p.x + t.x, 0, p.z + t.z);
    for (const m of [panel, ring, cap]) {
      m.userData.stationIndex = i;
      raycastTargets.push(m);
    }
    scene.add(group);
    stations3d.push({ group, panel, ring, cap, beam, panelMat, ringMat, capMat, baseColor, baseEmissive });
  });

  const hubIdx = stationData.findIndex((s) => s.isHub);
  const hubPos = positions[hubIdx >= 0 ? hubIdx : 0]!;
  const hubLight = new THREE.PointLight(0xe6a64f, 20, 10, 2);
  hubLight.position.set(hubPos.x, 1.5, hubPos.z);
  scene.add(hubLight);

  /* ----- tunnel portals at both ends: the line goes underground there ----- */
  function buildPortal(u: number): ThreeNS.Group {
    const g = new THREE.Group();
    const p = new THREE.Vector3();
    const t = new THREE.Vector3();
    baseCurve.getPoint(u, p);
    baseCurve.getTangent(u, t).normalize();
    const mouth = new THREE.Mesh(
      new THREE.CircleGeometry(1.05, 24, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x040d13, roughness: 0.95, side: THREE.DoubleSide }),
    );
    mouth.rotation.z = 0;
    mouth.position.y = 0.02;
    const vault = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.11, 8, 28, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x9a512c, roughness: 0.55, metalness: 0.25, emissive: 0x2a1208, emissiveIntensity: 0.6 }),
    );
    vault.rotation.y = Math.PI / 2;
    vault.position.y = 0.02;
    const lip = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.1, 2.2),
      new THREE.MeshStandardMaterial({ color: 0x24414c, roughness: 0.5, metalness: 0.5 }),
    );
    lip.position.y = 1.0;
    g.add(mouth, vault, lip);
    g.position.set(p.x, 0, p.z);
    g.lookAt(p.x + t.x * (u < 0.5 ? -1 : 1), 0, p.z + t.z * (u < 0.5 ? -1 : 1));
    return g;
  }
  scene.add(buildPortal(0));
  scene.add(buildPortal(1));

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

  /* ----- trains: detailed metro consists on their own track ----- */
  const CAR_GAP_U = (CAR_LEN + CAR_GAP) / ((N - 1) * SPACING);
  const MAX_TRAINS = mobile ? 4 : 8;

  function roundedRect(w: number, h: number, r: number): ThreeNS.Shape {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function extrude(shape: ThreeNS.Shape, depth: number, bevel: number): ThreeNS.BufferGeometry {
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, depth - bevel * 2),
      bevelEnabled: bevel > 0,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: mobile ? 1 : 2,
      curveSegments: mobile ? 4 : 8,
    });
    g.translate(0, 0, -(depth - bevel * 2) / 2 - bevel);
    return g;
  }

  const bodyGeo = extrude(roundedRect(CAR_W, CAR_H, 0.075), CAR_LEN, 0.028);
  const skirtGeo = new THREE.BoxGeometry(CAR_W * 0.9, 0.055, CAR_LEN * 0.94);
  const windowGeo = extrude(roundedRect(CAR_W + 0.008, 0.098, 0.04), CAR_LEN * 0.84, 0.014);
  const stripeGeo = extrude(roundedRect(CAR_W + 0.006, 0.032, 0.014), CAR_LEN * 0.95, 0.008);
  const roofGeo = extrude(roundedRect(CAR_W * 0.82, 0.05, 0.02), CAR_LEN * 0.7, 0.012);
  const acGeo = new THREE.BoxGeometry(CAR_W * 0.6, 0.035, 0.2);
  const doorRecessGeo = new THREE.BoxGeometry(0.012, 0.185, 0.108);
  const doorLeafGeo = new THREE.BoxGeometry(0.014, 0.178, 0.052);
  const bogieGeo = new THREE.BoxGeometry(CAR_W * 0.62, 0.045, 0.13);
  const wheelGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.026, 10);
  wheelGeo.rotateZ(Math.PI / 2);
  const noseGeo = extrude(roundedRect(CAR_W * 0.94, CAR_H * 0.86, 0.09), 0.11, 0.03);
  const screenGeo = extrude(roundedRect(CAR_W * 0.7, 0.1, 0.035), 0.05, 0.012);
  const boardGeo = new THREE.BoxGeometry(CAR_W * 0.56, 0.038, 0.02);
  const lampGeo = new THREE.SphereGeometry(0.028, 10, 8);
  const bellowsGeo = new THREE.BoxGeometry(CAR_W * 0.66, 0.2, 0.05);
  const couplerGeo = new THREE.BoxGeometry(0.05, 0.035, 0.05);

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5f1e8,
    roughness: 0.28,
    metalness: 0.18,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0a1620, roughness: 0.85, metalness: 0.1 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xd7d2c6, roughness: 0.55, metalness: 0.25 });
  const headLampMat = new THREE.MeshBasicMaterial({ color: 0xfff4dc });
  const boardMat = new THREE.MeshBasicMaterial({ color: 0xffc46b });
  /* One material set per direction, reused by every car of that direction. */
  const accentMats: Record<1 | -1, { glass: ThreeNS.MeshStandardMaterial; stripe: ThreeNS.MeshStandardMaterial; door: ThreeNS.MeshStandardMaterial }> = {
    1: {
      glass: new THREE.MeshStandardMaterial({ color: 0x0b2633, emissive: 0x1d8f92, emissiveIntensity: 0.85, roughness: 0.12, metalness: 0.6 }),
      stripe: new THREE.MeshStandardMaterial({ color: 0x56d5cd, emissive: 0x0e6f72, emissiveIntensity: 0.7, roughness: 0.35, metalness: 0.45 }),
      door: new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.34, metalness: 0.22 }),
    },
    [-1]: {
      glass: new THREE.MeshStandardMaterial({ color: 0x2a1c0c, emissive: 0xb3640a, emissiveIntensity: 0.85, roughness: 0.12, metalness: 0.6 }),
      stripe: new THREE.MeshStandardMaterial({ color: 0xe6a64f, emissive: 0x8a5410, emissiveIntensity: 0.7, roughness: 0.35, metalness: 0.45 }),
      door: new THREE.MeshStandardMaterial({ color: 0xe8e3d6, roughness: 0.34, metalness: 0.22 }),
    },
  };

  interface CarParts {
    group: ThreeNS.Group;
    wheels: ThreeNS.Mesh[];
    doors: { leaf: ThreeNS.Mesh; baseZ: number; sign: number }[];
    tails: ThreeNS.Mesh[];
  }
  interface TrainView {
    /** The trip this slot shows, or null when the slot is free. */
    id: string | null;
    cars: CarParts[];
    dir: 1 | -1;
    live: boolean;
    atStation: boolean;
    /** The place the timetable gives this trip for the current minute. */
    u: number;
    doorOpen: number;
    travelled: number;
  }
  /** One slot per train the scene may draw; a slot is built on first use. */
  const trainViews: TrainView[] = [];

  function buildCar(kind: 'front' | 'mid' | 'rear', accent: 1 | -1): CarParts {
    const mats = accentMats[accent];
    const car = new THREE.Group();
    const wheels: ThreeNS.Mesh[] = [];
    const doors: CarParts['doors'] = [];
    const tails: ThreeNS.Mesh[] = [];
    const cy = CAR_SILL + CAR_H / 2;

    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = cy;
    const skirt = new THREE.Mesh(skirtGeo, darkMat);
    skirt.position.y = CAR_SILL + 0.01;
    const windows = new THREE.Mesh(windowGeo, mats.glass);
    windows.position.y = cy + CAR_H * 0.16;
    const stripe = new THREE.Mesh(stripeGeo, mats.stripe);
    stripe.position.y = CAR_SILL + CAR_H * 0.2;
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = CAR_SILL + CAR_H + 0.015;
    car.add(body, skirt, windows, stripe, roof);
    for (const z of [-CAR_LEN * 0.22, CAR_LEN * 0.22]) {
      const ac = new THREE.Mesh(acGeo, roofMat);
      ac.position.set(0, CAR_SILL + CAR_H + 0.05, z);
      car.add(ac);
    }

    /* Bogies and wheels. */
    for (const z of [-CAR_LEN * 0.3, CAR_LEN * 0.3]) {
      const bogie = new THREE.Mesh(bogieGeo, darkMat);
      bogie.position.set(0, CAR_SILL - 0.03, z);
      car.add(bogie);
      for (const sx of [-1, 1]) {
        for (const dz of [-0.045, 0.045]) {
          const wheel = new THREE.Mesh(wheelGeo, steelMat);
          wheel.position.set(sx * (CAR_W * 0.31), RAIL_Y + RAIL_R + 0.048, z + dz);
          car.add(wheel);
          wheels.push(wheel);
        }
      }
    }

    /* Sliding doors on both sides. */
    for (const sx of [-1, 1]) {
      for (const z of [-CAR_LEN * 0.24, CAR_LEN * 0.24]) {
        const recess = new THREE.Mesh(doorRecessGeo, darkMat);
        recess.position.set(sx * (CAR_W / 2 - 0.004), CAR_SILL + CAR_H * 0.46, z);
        car.add(recess);
        for (const sign of [-1, 1] as const) {
          const leaf = new THREE.Mesh(doorLeafGeo, mats.door);
          const baseZ = z + sign * 0.027;
          leaf.position.set(sx * (CAR_W / 2 + 0.004), CAR_SILL + CAR_H * 0.46, baseZ);
          car.add(leaf);
          doors.push({ leaf, baseZ, sign });
        }
      }
    }

    if (kind === 'front') {
      const nose = new THREE.Mesh(noseGeo, bodyMat);
      nose.position.set(0, cy - 0.012, CAR_LEN / 2 + 0.045);
      nose.rotation.x = -0.1;
      const screen = new THREE.Mesh(screenGeo, mats.glass);
      screen.position.set(0, cy + CAR_H * 0.2, CAR_LEN / 2 + 0.1);
      screen.rotation.x = -0.24;
      const mask = new THREE.Mesh(new THREE.BoxGeometry(CAR_W * 0.86, 0.055, 0.03), darkMat);
      mask.position.set(0, cy - CAR_H * 0.28, CAR_LEN / 2 + 0.09);
      const board = new THREE.Mesh(boardGeo, boardMat);
      board.position.set(0, cy + CAR_H * 0.36, CAR_LEN / 2 + 0.085);
      car.add(nose, screen, mask, board);
      for (const sx of [-1, 1]) {
        const lamp = new THREE.Mesh(lampGeo, headLampMat);
        lamp.position.set(sx * CAR_W * 0.3, cy - CAR_H * 0.3, CAR_LEN / 2 + 0.09);
        car.add(lamp);
      }
    } else {
      const bellows = new THREE.Mesh(bellowsGeo, darkMat);
      bellows.position.set(0, CAR_SILL + CAR_H * 0.42, CAR_LEN / 2 + CAR_GAP / 2);
      car.add(bellows);
      const coupler = new THREE.Mesh(couplerGeo, darkMat);
      coupler.position.set(0, CAR_SILL - 0.02, CAR_LEN / 2 + CAR_GAP / 2);
      car.add(coupler);
    }
    if (kind === 'rear') {
      /* Each car owns its tail-lamp material so it can burn brighter when the
         timetable has that train standing at a station. */
      const tailMat = new THREE.MeshBasicMaterial({ color: 0x8a1d1d });
      for (const sx of [-1, 1]) {
        const tail = new THREE.Mesh(lampGeo, tailMat);
        tail.position.set(sx * CAR_W * 0.3, cy - CAR_H * 0.26, -CAR_LEN / 2 - 0.012);
        car.add(tail);
        tails.push(tail);
      }
    }
    return { group: car, wheels, doors, tails };
  }

  function spawnTrain(dir: 1 | -1): TrainView {
    const kinds: ('front' | 'mid' | 'rear')[] = ['front', 'mid', 'rear'];
    const cars = kinds.map((k) => {
      const parts = buildCar(k, dir);
      parts.group.visible = false;
      scene.add(parts.group);
      return parts;
    });
    return {
      id: null,
      cars,
      dir,
      live: false,
      atStation: false,
      u: 0,
      doorOpen: 0,
      travelled: 0,
    };
  }

  function repaintTrain(v: TrainView, dir: 1 | -1) {
    if (v.dir === dir) return;
    v.dir = dir;
    const mats = accentMats[dir];
    for (const car of v.cars) {
      for (const child of car.group.children) {
        const mesh = child as ThreeNS.Mesh;
        const geo = mesh.geometry;
        if (geo === windowGeo || geo === screenGeo) mesh.material = mats.glass;
        else if (geo === stripeGeo) mesh.material = mats.stripe;
        else if (geo === doorLeafGeo) mesh.material = mats.door;
      }
    }
  }

  function placeCars(v: TrainView, u: number) {
    const c = curves[v.dir];
    const len = curveLen[v.dir];
    v.cars.forEach((car, idx) => {
      /* The first car leads in the travel direction; the rest trail behind it.
         Past the two ends of the line the track is stepped on in a straight
         line instead of being clamped, so a train standing at a terminus keeps
         its car spacing (the rear cars sit in the portal) rather than piling
         every car onto the same point and fanning out over the next minute. */
      const uu = u - v.dir * idx * CAR_GAP_U;
      if (uu >= 0 && uu <= 1) {
        c.getPoint(uu, tmpP);
        c.getTangent(uu, tmpT).normalize();
      } else {
        const at = uu < 0 ? 0 : 1;
        c.getPoint(at, tmpP);
        c.getTangent(at, tmpT).normalize();
        tmpP.addScaledVector(tmpT, (uu - at) * len);
      }
      car.group.position.copy(tmpP);
      car.group.lookAt(tmpP.x + tmpT.x * v.dir, tmpP.y + tmpT.y * 0.02, tmpP.z + tmpT.z * v.dir);
    });
  }

  /* Two headlights, one per direction, parked on the leading cab. */
  const headLights: Record<1 | -1, ThreeNS.PointLight> = {
    1: new THREE.PointLight(0xfff0d0, 0, 4.5, 2),
    [-1]: new THREE.PointLight(0xfff0d0, 0, 4.5, 2),
  };
  scene.add(headLights[1], headLights[-1]);

  /** Ask the timetable where every train is at this minute, and place them. */
  function syncTrains(dt: number) {
    const list = options.trainAt(preciseNowMinutes()).slice(0, MAX_TRAINS);
    for (const v of trainViews) v.live = false;
    for (const t of list) {
      /* A trip keeps the slot that already shows it, so its cars, its doors and
         its wheel turns survive from one frame to the next. */
      let v = trainViews.find((x) => x.id === t.id);
      if (!v) v = trainViews.find((x) => x.id === null);
      if (!v) {
        if (trainViews.length >= MAX_TRAINS) continue;
        v = spawnTrain(t.dir);
        trainViews.push(v);
      }
      const sameTrip = v.id === t.id;
      if (!sameTrip) {
        repaintTrain(v, t.dir);
        v.id = t.id;
        v.doorOpen = 0;
        v.travelled = 0;
        v.u = t.u;
      }
      v.live = true;
      v.atStation = t.atStation;
      const u = Math.max(0, Math.min(1, t.u));
      /* Wheels only need the distance covered, so it is summed from the places
         the timetable gives, never invented. */
      v.travelled += Math.abs(u - v.u);
      v.u = u;
      placeCars(v, u);
      for (const car of v.cars) car.group.visible = true;

      /* Doors slide open only while the timetable has the train standing. */
      const want = v.atStation ? 1 : 0;
      v.doorOpen += (want - v.doorOpen) * Math.min(1, dt * 4);
      if (v.doorOpen < 0.002) v.doorOpen = 0;
      for (const car of v.cars) {
        for (const d of car.doors) {
          d.leaf.position.z = d.baseZ + d.sign * v.doorOpen * 0.052;
        }
        const spin = ((v.travelled * (N - 1) * SPACING) / 0.048) % (Math.PI * 2);
        for (const w of car.wheels) w.rotation.x = spin;
        const tailOn = v.atStation ? 0xff4a4a : 0x8a1d1d;
        for (const lamp of car.tails) {
          (lamp.material as ThreeNS.MeshBasicMaterial).color.setHex(tailOn);
        }
      }
    }
    /* Slots that no trip claimed go dark again. */
    for (const v of trainViews) {
      if (v.live) continue;
      v.id = null;
      for (const car of v.cars) car.group.visible = false;
    }
    /* Park each headlight on the foremost cab of its direction. */
    for (const dir of [1, -1] as const) {
      const light = headLights[dir];
      let best: TrainView | null = null;
      let bestU = dir === 1 ? -Infinity : Infinity;
      for (const v of trainViews) {
        if (!v.live || v.dir !== dir) continue;
        if (dir === 1 ? v.u > bestU : v.u < bestU) {
          bestU = v.u;
          best = v;
        }
      }
      if (!best) {
        light.intensity = 0;
        continue;
      }
      const c = curves[dir];
      c.getPoint(Math.max(0, Math.min(1, bestU)), tmpP);
      c.getTangent(Math.max(0, Math.min(1, bestU)), tmpT).normalize();
      light.position.set(tmpP.x + tmpT.x * dir * 0.34, tmpP.y + CAR_SILL + CAR_H * 0.3, tmpP.z + tmpT.z * dir * 0.34);
      light.intensity = 3.2;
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

  /* One framing rule for every canvas shape: find the closest camera that still
     keeps the whole plinth, the gantries and the vaults inside the frame.

     The base azimuth is deliberately diagonal. Line 1 is about 20 units long but
     only about 4.6 units tall on screen when seen head-on, so a head-on camera
     fills the width and leaves the top and bottom of a landscape canvas empty.
     Turning the camera makes the line run corner to corner, which spends the
     frame's diagonal on the line and lifts the vaults and the S-curve depth into
     the lower half of the picture. */
  const baseYaw = mobile ? -0.62 : -0.5;
  const basePitch = mobile ? 0.54 : 0.5;

  function fitRadius(az: number, el: number): number {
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
    baseEl = basePitch;
    baseRadius = fitRadius(baseYaw, baseEl);
    const fog = scene.fog as ThreeNS.Fog;
    fog.near = baseRadius * 0.9;
    fog.far = baseRadius * 2.4;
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
      let intensity = 1.1;
      let panelEm = 0.9;
      if (isSelected) {
        color = 0xffffff;
        emissive = 0xffe2b1;
        scale = 1.16;
        intensity = 1.7;
        panelEm = 2.1;
      } else if (onRoute) {
        color = 0xf0b55f;
        emissive = 0xb3640a;
        scale = 1.08;
        intensity = 1.4;
        panelEm = 1.5;
      } else if (isHovered) {
        color = 0xbff7f2;
        emissive = 0x5ee0d8;
        scale = 1.06;
        intensity = 1.5;
        panelEm = 1.3;
      }
      obj.ringMat.color.setHex(color);
      obj.ringMat.emissive.setHex(emissive);
      obj.ringMat.emissiveIntensity = intensity;
      obj.capMat.color.setHex(color);
      obj.capMat.emissive.setHex(emissive);
      obj.panelMat.emissive.setHex(emissive);
      obj.panelMat.emissiveIntensity = panelEm;
      obj.beam.visible = isSelected;
      obj.ring.scale.setScalar(scale);
      obj.cap.scale.setScalar(scale);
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
      tmpP.y = LABEL_Y;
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
    const az = baseYaw + yaw + idleYaw;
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
    /* Keep the RAF chain alive even off-screen: a layout shift can make the
       IntersectionObserver report isIntersecting=false for one callback, and a
       dead chain never restarts until the next true callback. Skipping the
       work costs one empty callback per frame, which is negligible. */
    raf = window.requestAnimationFrame(frame);
    if (!inView || document.hidden) {
      last = 0;
      return;
    }
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += dt;
    yaw += (yawTarget - yaw) * 0.12;
    pitch += (pitchTarget - pitch) * 0.12;
    focusX += (focusTargetX - focusX) * 0.075;
    focusZoom += (focusZoomTarget - focusZoom) * 0.075;
    syncTrains(dt);
    particles.rotation.y = clock * 0.018;
    routeMat.emissiveIntensity = 1.15 + Math.sin(clock * 2.4) * 0.28;
    render();
  }

  function ensureLoop() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(frame);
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
      if (reduce) {
        syncTrains(0);
        render();
      }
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
