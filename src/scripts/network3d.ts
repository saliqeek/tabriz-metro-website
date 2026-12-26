/**
 * V7 interactive 3D Line 1 scene.
 * - Route planning runs first and works without WebGL (Dijkstra over the shared line graph).
 * - Three.js is imported lazily only when the section nears the viewport and WebGL 2 exists.
 * - The scene pauses off-screen and in hidden tabs, caps pixel ratio, and stops all
 *   motion when prefers-reduced-motion is set (a single still frame is drawn instead).
 * - On failure or unsupported browsers the static station list stays visible.
 */
import { line1Line, planRoute, type RoutePlan } from '@/utils/network';

interface StationInfo {
  id: string;
  index: number;
  nameFa: string;
  nameEn: string;
  isHub: boolean;
}

const persian = document.documentElement.lang.startsWith('fa');
const digits = (s: string | number) => {
  const str = String(s);
  return persian ? str.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : str;
};

function hasWebGL2(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function init(root: HTMLElement) {
  if (root.dataset.n3dInit === '1') return;
  root.dataset.n3dInit = '1';

  const lang = root.dataset.lang === 'en' ? 'en' : 'fa';
  const dataEl = root.querySelector<HTMLScriptElement>('[data-n3d-data]');
  const stationData: StationInfo[] = JSON.parse(dataEl?.textContent || '[]');
  if (stationData.length === 0) return;
  const line = line1Line(stationData.map((s) => s.id));
  const nameOf = (s: StationInfo) => (lang === 'fa' ? s.nameFa : s.nameEn);
  const secondaryOf = (s: StationInfo) => (lang === 'fa' ? s.nameEn : s.nameFa);
  const stationHref = (id: string) => (lang === 'fa' ? `/stations/${id}/` : `/en/stations/${id}/`);

  const stage = root.querySelector<HTMLElement>('[data-n3d-stage]')!;
  const canvas = root.querySelector<HTMLCanvasElement>('[data-n3d-canvas]')!;
  const markersEl = root.querySelector<HTMLElement>('[data-n3d-markers]')!;
  const fallback = root.querySelector<HTMLElement>('[data-n3d-fallback]')!;
  const badge = root.querySelector<HTMLElement>('[data-n3d-badge]')!;
  const form = root.querySelector<HTMLFormElement>('[data-n3d-form]')!;
  const originSel = root.querySelector<HTMLSelectElement>('[data-n3d-origin]')!;
  const destSel = root.querySelector<HTMLSelectElement>('[data-n3d-destination]')!;
  const errorEl = root.querySelector<HTMLElement>('[data-n3d-error]')!;
  const routeEl = root.querySelector<HTMLElement>('[data-n3d-route]')!;
  const selName = root.querySelector<HTMLElement>('[data-n3d-selected-name]')!;
  const selLink = root.querySelector<HTMLAnchorElement>('[data-n3d-selected-link]')!;
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-n3d-reset]');

  let selectedIndex = stationData.findIndex((s) => s.isHub);
  if (selectedIndex < 0) selectedIndex = 0;
  let currentPlan: RoutePlan | null = null;

  /* ---------- DOM markers (accessible controls, also used without a scene) ---------- */
  const markerButtons: HTMLButtonElement[] = stationData.map((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'n3d__marker';
    btn.dataset.stationIndex = String(s.index);
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `${s.index + 1}. ${nameOf(s)} — ${secondaryOf(s)}`);
    const dot = document.createElement('span');
    dot.className = 'n3d__marker-dot';
    dot.textContent = digits(s.index + 1);
    const name = document.createElement('span');
    name.className = 'n3d__marker-name';
    name.textContent = nameOf(s);
    btn.append(dot, name);
    btn.addEventListener('click', () => selectStation(s.index));
    markersEl.append(btn);
    return btn;
  });

  function updateSelectedDom() {
    const s = stationData[selectedIndex]!;
    markerButtons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === selectedIndex));
      b.classList.toggle('is-hub', stationData[i]!.isHub);
    });
    const hubWord = lang === 'fa' ? 'قطب' : 'Hub';
    const baseName = nameOf(s);
    const duplicateHub = s.isHub && (lang === 'fa' ? baseName.includes('قطب') : baseName.toLowerCase().includes('qotb'));
    selName.textContent = `${digits(s.index + 1)} · ${baseName}${s.isHub && !duplicateHub ? ` · ${hubWord}` : ''}`;
    selLink.setAttribute('href', stationHref(s.id));
    selLink.dataset.stationId = s.id;
  }

  /* ---------- Route planning (independent of WebGL) ---------- */
  function renderEmptyRoute() {
    routeEl.innerHTML = '';
  }

  function computePlan() {
    const plan = planRoute({ from: originSel.value, to: destSel.value, lines: [line] });
    currentPlan = plan;
    if (!plan) {
      errorEl.textContent = root.dataset.labelSame ?? '';
      renderEmptyRoute();
      sceneApi?.setRoute([]);
      sceneApi?.renderOnce();
      return;
    }
    errorEl.textContent = '';
    const stopsLabel = root.dataset.labelStops ?? '';
    const head = document.createElement('p');
    head.className = 'n3d__result-head';
    const strong = document.createElement('strong');
    strong.textContent = `${digits(plan.stops)} ${stopsLabel}`;
    head.append(strong, ` · ${root.dataset.labelTransfers ?? ''} · ${root.dataset.labelMinPrefix ?? ''} ${digits(plan.minutes)} ${root.dataset.labelMinSuffix ?? ''}`);
    const ol = document.createElement('ol');
    ol.className = 'n3d__route-list';
    for (const id of plan.path) {
      const s = stationData.find((x) => x.id === id);
      if (!s) continue;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = stationHref(s.id);
      a.textContent = nameOf(s);
      const em = document.createElement('span');
      em.textContent = secondaryOf(s);
      li.append(a, em);
      if (s.isHub) li.classList.add('is-hub');
      ol.append(li);
    }
    routeEl.replaceChildren(head, ol);
    sceneApi?.setRoute(plan.path);
    sceneApi?.renderOnce();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    computePlan();
  });
  originSel.addEventListener('change', computePlan);
  destSel.addEventListener('change', computePlan);

  /* ---------- 3D scene (lazy) ---------- */
  interface SceneApi {
    setRoute: (ids: string[]) => void;
    select: (index: number) => void;
    resetView: () => void;
    renderOnce: () => void;
    dispose: () => void;
  }
  let sceneApi: SceneApi | null = null;

  function selectStation(index: number) {
    if (index < 0 || index >= stationData.length) return;
    selectedIndex = index;
    updateSelectedDom();
    sceneApi?.select(index);
    if (sceneApi) sceneApi.renderOnce();
  }

  function resetStation() {
    const hub = stationData.findIndex((s) => s.isHub);
    selectedIndex = hub >= 0 ? hub : 0;
    updateSelectedDom();
    sceneApi?.resetView();
    if (sceneApi) sceneApi.renderOnce();
  }
  resetBtn?.addEventListener('click', resetStation);

  updateSelectedDom();
  computePlan();

  async function startScene() {
    if (sceneApi || root.dataset.n3dState) return;
    if (!hasWebGL2()) {
      root.dataset.n3dState = 'fallback';
      const note = fallback.querySelector<HTMLElement>('.n3d__fallback-note');
      if (note) note.textContent = root.dataset.labelFallback ?? note.textContent ?? '';
      markersEl.hidden = true;
      return;
    }
    root.dataset.n3dState = 'loading';
    let THREE: typeof import('three');
    try {
      THREE = await import('three');
    } catch {
      root.dataset.n3dState = 'fallback';
      markersEl.hidden = true;
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 720px)').matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    const N = stationData.length;

    let renderer: import('three').WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'default' });
    } catch {
      root.dataset.n3dState = 'fallback';
      markersEl.hidden = true;
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x06161f, 26, 62);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    const baseCam = new THREE.Vector3(0, 8.4, 18.6);
    const lookAt = new THREE.Vector3(0, 0.55, 0);
    const lookTarget = lookAt.clone();

    /* ----- lights ----- */
    scene.add(new THREE.HemisphereLight(0xbfe9ff, 0x041018, 1.0));
    const dir = new THREE.DirectionalLight(0xffffff, 1.5);
    dir.position.set(6, 11, 8);
    scene.add(dir);

    /* ----- station world positions: a gentle S-curve reflecting the real west-east line ----- */
    const SPACING = 1.18;
    const positions = stationData.map(
      (_s, i) => new THREE.Vector3((i - (N - 1) / 2) * SPACING, 0, Math.sin(i * 0.62) * 1.25),
    );

    /* ----- ground: original girih-star texture drawn on a canvas (no external asset) ----- */
    const tile = document.createElement('canvas');
    tile.width = tile.height = 256;
    const ctx = tile.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 256);
      ctx.strokeStyle = 'rgba(127, 243, 238, 0.55)';
      ctx.lineWidth = 2;
      const cx = 128;
      const cy = 128;
      const star = (points: number, outer: number, inner: number) => {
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
      star(8, 92, 58);
      star(8, 52, 32);
      ctx.strokeRect(4, 4, 248, 248);
    }
    const girih = new THREE.CanvasTexture(tile);
    girih.wrapS = girih.wrapT = THREE.RepeatWrapping;
    girih.repeat.set(11, 11);
    girih.colorSpace = THREE.SRGBColorSpace;
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(70, 70),
      new THREE.MeshBasicMaterial({ map: girih, transparent: true, opacity: 0.34, depthWrite: false }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    scene.add(ground);

    /* ----- rail: a tube along the station curve ----- */
    const curvePoints = positions.map((p) => new THREE.Vector3(p.x, 0.08, p.z));
    const curve = new THREE.CatmullRomCurve3(curvePoints, false, 'catmullrom', 0.5);
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x39cfc9,
      emissive: 0x0d6b6e,
      emissiveIntensity: 0.85,
      roughness: 0.35,
      metalness: 0.2,
    });
    const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, mobile ? 120 : 220, 0.055, 8, false), railMat);
    scene.add(rail);

    /* ----- stations ----- */
    const stations3d: { group: import('three').Group; ring: import('three').Mesh; pillar: import('three').Mesh; baseColor: number; baseEmissive: number }[] = [];
    const raycastTargets: import('three').Object3D[] = [];
    const ringGeo = new THREE.TorusGeometry(0.27, 0.055, 10, 30);
    const pillarGeo = new THREE.CylinderGeometry(0.075, 0.1, 0.55, 12);
    const capGeo = new THREE.SphereGeometry(0.11, 16, 12);

    stationData.forEach((s, i) => {
      const group = new THREE.Group();
      group.position.copy(positions[i]!);
      const baseColor = s.isHub ? 0xffb648 : 0x8ff6f1;
      const baseEmissive = s.isHub ? 0x8a5410 : 0x1c7376;
      const ringMat = new THREE.MeshStandardMaterial({
        color: baseColor,
        emissive: baseEmissive,
        emissiveIntensity: 1.0,
        roughness: 0.4,
        metalness: 0.15,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.12;
      ring.userData.stationIndex = i;
      const pillarMat = new THREE.MeshStandardMaterial({
        color: 0xdff7f5,
        emissive: 0x123b40,
        emissiveIntensity: 0.5,
        roughness: 0.5,
        metalness: 0.1,
        transparent: true,
        opacity: 0.62,
      });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.y = 0.4;
      pillar.userData.stationIndex = i;
      const capMat = new THREE.MeshStandardMaterial({
        color: baseColor,
        emissive: baseEmissive,
        emissiveIntensity: 0.8,
        roughness: 0.4,
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 0.72;
      cap.scale.setScalar(1.0);
      group.add(ring, pillar, cap);
      scene.add(group);
      stations3d.push({ group, ring, pillar, baseColor, baseEmissive });
      raycastTargets.push(ring, pillar, cap);
    });

    /* warm light at the hub station */
    const hubPos = positions[stationData.findIndex((s) => s.isHub)] ?? positions[0]!;
    const hubLight = new THREE.PointLight(0xffb648, 14, 9, 2);
    hubLight.position.set(hubPos.x, 1.3, hubPos.z);
    scene.add(hubLight);

    /* ----- procedural train (original model: white body, teal windows, amber headlight) ----- */
    const train = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.3, metalness: 0.3 });
    const tealMat = new THREE.MeshStandardMaterial({
      color: 0x0b5f66,
      emissive: 0x0e8f8c,
      emissiveIntensity: 0.45,
      roughness: 0.4,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xffb648,
      emissive: 0xff9b1a,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a2c3a, roughness: 0.7 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 1.7), bodyMat);
    body.position.y = 0.42;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 1.42), tealMat);
    roof.position.y = 0.69;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.055, 1.72), amberMat);
    stripe.position.y = 0.24;
    train.add(body, roof, stripe);
    for (const side of [-1, 1]) {
      for (const z of [-0.5, -0.17, 0.17, 0.5]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.24), tealMat);
        win.position.set(side * 0.235, 0.48, z);
        train.add(win);
      }
    }
    for (const z of [-0.52, 0.52]) {
      for (const side of [-1, 1]) {
        const wheel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.24), darkMat);
        wheel.position.set(side * 0.24, 0.14, z);
        train.add(wheel);
      }
    }
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffc56b });
    const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 10), lampMat);
    lampL.position.set(-0.13, 0.36, 0.87);
    const lampR = lampL.clone();
    lampR.position.x = 0.13;
    train.add(lampL, lampR);
    const headLight = new THREE.PointLight(0xffb648, 3, 4.5, 2);
    headLight.position.set(0, 0.45, 1.0);
    train.add(headLight);
    scene.add(train);

    /* ----- state ----- */
    let routeSet = new Set<string>(currentPlan?.path ?? []);
    const tmpP = new THREE.Vector3();
    const tmpT = new THREE.Vector3();
    const camState = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    let focusX = 0;
    let focusTargetX = 0;
    let width = 1;
    let height = 1;

    function layout() {
      width = Math.max(1, stage.clientWidth);
      height = Math.max(1, stage.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      /* Fit the whole line inside the stage width at any aspect ratio, with a small margin. */
      const halfSpan = ((N - 1) * SPACING) / 2 + 1.1;
      const hTan = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect;
      const zFit = (halfSpan / hTan) * 0.9;
      baseCam.set(0, zFit * 0.48, zFit);
      render();
    }

    function applyHighlight() {
      stationData.forEach((s, i) => {
        const obj = stations3d[i]!;
        const isSelected = i === selectedIndex;
        const onRoute = routeSet.has(s.id);
        const color = isSelected ? 0xffffff : onRoute ? 0xffb648 : obj.baseColor;
        const emissive = isSelected ? 0xfff1d6 : onRoute ? 0xb3640a : obj.baseEmissive;
        (obj.ring.material as import('three').MeshStandardMaterial).color.setHex(color);
        (obj.ring.material as import('three').MeshStandardMaterial).emissive.setHex(emissive);
        (obj.pillar.material as import('three').MeshStandardMaterial).emissive.setHex(onRoute ? 0x7a4a0a : 0x123b40);
        obj.group.scale.setScalar(isSelected ? 1.35 : onRoute ? 1.15 : 1);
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
        const btn = markerButtons[i]!;
        const visible = tmpP.z < 1 && tmpP.z > -1;
        if (!visible) {
          btn.style.visibility = 'hidden';
          return;
        }
        btn.style.visibility = 'visible';
        const pad = 24;
        const x = Math.min(rect.width - pad, Math.max(pad, (tmpP.x * 0.5 + 0.5) * rect.width));
        const y = Math.min(rect.height - pad, Math.max(pad + 18, (-tmpP.y * 0.5 + 0.5) * rect.height));
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      });
    }

    function placeTrain(u: number) {
      curve.getPointAt(u, tmpP);
      curve.getTangentAt(u, tmpT);
      train.position.copy(tmpP);
      train.lookAt(tmpP.x + tmpT.x, tmpP.y + tmpT.y, tmpP.z + tmpT.z);
    }

    function render() {
      camera.position.set(
        baseCam.x + focusX + camState.x * 1.7 + Math.sin(clock * 0.1) * 0.7,
        baseCam.y - camState.y * 0.8 + Math.sin(clock * 0.16) * 0.16,
        baseCam.z,
      );
      lookTarget.set(focusX * 0.35, 0.55, 0);
      camera.lookAt(lookTarget);
      updateMarkers();
      renderer.render(scene, camera);
    }

    let clock = 0;
    let raf = 0;
    let last = 0;
    let inView = false;

    function frame(now: number) {
      raf = 0;
      if (!inView || document.hidden) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      clock += dt;
      camState.x += (pointer.x - camState.x) * 0.07;
      camState.y += (pointer.y - camState.y) * 0.07;
      focusX += (focusTargetX - focusX) * 0.06;
      placeTrain((clock * 0.032) % 1);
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

    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0) return;
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (reduce) render();
    });
    stage.addEventListener('pointerleave', () => {
      pointer.x = 0;
      pointer.y = 0;
      if (reduce) render();
    });

    /* raycast click on the canvas (markers handle their own clicks) */
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    canvas.addEventListener('pointerdown', (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });
    canvas.addEventListener('pointerup', (event) => {
      if (Math.abs(event.clientX - downX) > 6 || Math.abs(event.clientY - downY) > 6) return;
      const rect = canvas.getBoundingClientRect();
      ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(raycastTargets, false)[0];
      const idx = hit?.object.userData.stationIndex;
      if (typeof idx === 'number') selectStation(idx);
    });

    if (!reduce) {
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView) ensureLoop();
        },
        { threshold: 0.02 },
      );
      io.observe(stage);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) ensureLoop();
      });
    }

    sceneApi = {
      setRoute(ids: string[]) {
        routeSet = new Set(ids);
        applyHighlight();
      },
      select(index: number) {
        const i = Math.max(0, Math.min(stationData.length - 1, index));
        const obj = stations3d[i]!;
        obj.ring.userData.pulse = performance.now();
        focusTargetX = positions[i]!.x * 0.22;
        if (reduce) focusX = focusTargetX;
        applyHighlight();
      },
      resetView() {
        focusTargetX = 0;
        if (reduce) focusX = 0;
        applyHighlight();
      },
      renderOnce() {
        render();
      },
      dispose() {
        if (raf) window.cancelAnimationFrame(raf);
        ro.disconnect();
        renderer.dispose();
        scene.traverse((obj) => {
          const mesh = obj as import('three').Mesh;
          mesh.geometry?.dispose?.();
          const mat = mesh.material as import('three').Material | import('three').Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat?.dispose?.();
        });
        girih.dispose();
      },
    };

    applyHighlight();
    layout();
    placeTrain(reduce ? 0.56 : 0);
    if (reduce) {
      clock = 0;
      camState.x = 0;
      camState.y = 0;
      camera.position.copy(baseCam);
      camera.lookAt(lookAt);
      render();
    } else {
      inView = true;
      ensureLoop();
    }

    fallback.hidden = true;
    badge.hidden = false;
    markersEl.hidden = false;
    if (resetBtn) resetBtn.hidden = false;
    root.dataset.n3dState = 'ready';
    root.dataset.ready = 'true';
    window.addEventListener('pagehide', () => sceneApi?.dispose(), { once: true });
  }

  /* Start the scene only when the section approaches the viewport. */
  if ('IntersectionObserver' in window) {
    const boot = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          boot.disconnect();
          void startScene();
        }
      },
      { rootMargin: '320px 0px' },
    );
    boot.observe(stage);
  } else {
    void startScene();
  }
}

document.querySelectorAll<HTMLElement>('[data-network3d]').forEach(init);
