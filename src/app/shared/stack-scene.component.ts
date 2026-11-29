import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { SceneService } from './scene.service';

/**
 * Site-wide 3D background: four glowing slabs (the four layers of the Upstack stack).
 * It reacts to the current page (SceneService) and to scrolling.
 * three.js is loaded lazily so it never blocks the first paint.
 */
@Component({
  selector: 'app-stack-scene',
  standalone: true,
  template: `
    <canvas #canvas class="scene" aria-hidden="true"></canvas>
    <div class="vignette" aria-hidden="true"></div>
    <div class="scanlines" aria-hidden="true"></div>
  `,
  styles: [`
    :host { position: fixed; inset: 0; z-index: 0; pointer-events: none; display: block; }
    .scene { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity 1.2s ease; }
    .scene.ready { opacity: 1; }
    .vignette { position: absolute; inset: 0;
      background: radial-gradient(120% 90% at 50% 40%, transparent 40%, rgba(4,7,13,.85) 100%); }
    .scanlines { position: absolute; inset: 0; opacity: .045;
      background: repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px); }
  `],
})
export class StackSceneComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) private canvasRef!: ElementRef<HTMLCanvasElement>;

  private zone = inject(NgZone);
  private scene = inject(SceneService);
  private stop: (() => void) | null = null;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    this.zone.runOutsideAngular(() => {
      import('three')
        .then((THREE) => {
          this.stop = this.start(THREE);
        })
        .catch(() => {
          /* WebGL / module failed: the dark page background still looks right. */
        });
    });
  }

  ngOnDestroy(): void {
    this.stop?.();
  }

  private start(THREE: typeof import('three')): (() => void) | null {
    const canvas = this.canvasRef.nativeElement;
    let renderer: import('three').WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return null;
    }
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setClearColor(0x04070d, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04070d, 0.05);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);

    const GREEN = new THREE.Color(0x39b54a);
    const BLUE = new THREE.Color(0x2196e3);
    const stack = new THREE.Group();
    scene.add(stack);

    // ---- the four slabs ----
    const W = 6, D = 6, H = 0.28;
    const rand = mulberry32(7);
    interface Slab {
      group: import('three').Group;
      baseY: number;
      color: import('three').Color;
      edges: import('three').LineSegments;
      nodes: import('three').InstancedMesh;
      light: import('three').PointLight;
      chaos: { x: number; y: number; z: number; rx: number; rz: number };
    }
    const slabs: Slab[] = [];
    for (let i = 0; i < 4; i++) {
      const group = new THREE.Group();
      const color = GREEN.clone().lerp(BLUE, i / 3);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(W, H, D),
        new THREE.MeshStandardMaterial({ color: 0x0a1220, metalness: 0.6, roughness: 0.35, transparent: true, opacity: 0.92 }),
      );
      group.add(body);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(body.geometry),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 }),
      );
      group.add(edges);

      const grid = new THREE.GridHelper(W, 12, color, color);
      (grid.material as import('three').Material).transparent = true;
      (grid.material as import('three').Material).opacity = 0.16;
      grid.position.y = H / 2 + 0.002;
      group.add(grid);

      const count = 10 + i * 4;
      const nodes = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.22, 0.12, 0.22),
        new THREE.MeshBasicMaterial({ color: color.clone() }),
        count,
      );
      const m = new THREE.Matrix4();
      const used = new Set<string>();
      for (let n = 0; n < count; n++) {
        let gx = 0, gz = 0, key = '';
        do {
          gx = Math.floor(rand() * 11) - 5;
          gz = Math.floor(rand() * 11) - 5;
          key = gx + ',' + gz;
          // keep the middle of the top slab clear: that is the landing pad
        } while (used.has(key) || (i === 3 && Math.abs(gx) <= 2 && Math.abs(gz) <= 2));
        used.add(key);
        const h = 0.6 + rand() * 2.2;
        m.compose(new THREE.Vector3(gx * 0.5, H / 2 + 0.06 * h, gz * 0.5), new THREE.Quaternion(), new THREE.Vector3(1, h, 1));
        nodes.setMatrixAt(n, m);
      }
      group.add(nodes);

      const light = new THREE.PointLight(color, 6, 7, 2);
      light.position.set(0, 0.9, 0);
      group.add(light);

      const baseY = i * 0.9 - 1.35;
      group.position.y = baseY;
      stack.add(group);
      slabs.push({
        group, baseY, color, edges, nodes, light,
        chaos: { x: (rand() - 0.5) * 7, y: (rand() - 0.5) * 3, z: (rand() - 0.5) * 4, rx: (rand() - 0.5) * 1.2, rz: (rand() - 0.5) * 1.2 },
      });
    }

    // ---- landing pad on the top slab ----
    const deck = slabs[3].group;
    const pad = new THREE.Group();
    pad.position.y = H / 2 + 0.004;
    deck.add(pad);
    const flat = (geo: import('three').BufferGeometry, mat: import('three').Material, y = 0.001) => {
      const m = new THREE.Mesh(geo, mat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
      pad.add(m);
      return m;
    };
    const padMat = new THREE.MeshBasicMaterial({ color: 0x39b54a, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    const padRing = flat(new THREE.RingGeometry(0.88, 0.93, 64), padMat);
    flat(new THREE.RingGeometry(0.55, 0.57, 64), padMat.clone()).material.opacity = 0.45;
    // "H" marking
    const bar = (w: number, d: number, x: number) => flat(new THREE.PlaneGeometry(w, d), padMat).position.x = x;
    bar(0.06, 0.48, -0.17);
    bar(0.06, 0.48, 0.17);
    bar(0.34, 0.06, 0);
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0x9ff5aa, transparent: true, opacity: 0, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const shock = flat(new THREE.RingGeometry(0.9, 1.02, 64), shockMat, 0.01);

    // ---- the rocket (origin = where its feet touch the pad) ----
    const rocket = new THREE.Group();
    pad.add(rocket);
    const hull = new THREE.MeshStandardMaterial({
      color: 0xf2f6fb, emissive: 0x4a5a70, emissiveIntensity: 0.55, metalness: 0.3, roughness: 0.38,
    });
    const dark = new THREE.MeshStandardMaterial({ color: 0x18212e, metalness: 0.7, roughness: 0.4 });
    const accent = new THREE.MeshStandardMaterial({ color: 0x39b54a, emissive: 0x1f7a2c, emissiveIntensity: 0.7, metalness: 0.4, roughness: 0.4 });
    const wire = new THREE.LineBasicMaterial({ color: 0x39b54a, transparent: true, opacity: 0.25 });
    const ship = new THREE.Group();
    ship.position.y = 0.42; // nozzle exit sits this high when the legs are out
    rocket.add(ship);
    const part = (geo: import('three').BufferGeometry, mat: import('three').Material, y: number, edges = false) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.y = y;
      ship.add(m);
      if (edges) {
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), wire);
        e.position.y = y;
        ship.add(e);
      }
      return m;
    };
    part(new THREE.CylinderGeometry(0.1, 0.19, 0.22, 20, 1, true), dark, 0.11);   // nozzle
    part(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 24), dark, 0.28);              // engine skirt
    part(new THREE.CylinderGeometry(0.26, 0.3, 1.4, 24), hull, 1.04, true);        // body
    part(new THREE.CylinderGeometry(0.268, 0.272, 0.1, 24), accent, 1.5);          // brand band
    part(new THREE.ConeGeometry(0.26, 0.72, 24), hull, 2.1, true);                 // nose
    const port = new THREE.Mesh(
      new THREE.CircleGeometry(0.075, 20),
      new THREE.MeshBasicMaterial({ color: 0x7fd8ff }),
    );
    port.position.set(0, 1.22, 0.282);
    ship.add(port);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), new THREE.MeshBasicMaterial({ color: 0xff4d4d }));
    beacon.position.y = 2.47;
    ship.add(beacon);
    for (let k = 0; k < 4; k++) {                                                    // fins
      const a = (k * Math.PI) / 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.42, 0.24), k % 2 ? hull : accent);
      fin.position.set(Math.sin(a) * 0.36, 0.56, Math.cos(a) * 0.36);
      fin.rotation.y = a;
      ship.add(fin);
    }

    // Landing legs swing from folded (up along the body) to deployed.
    const LEG = 1.08, LEG_OUT = 0.55, LEG_IN = Math.PI - 0.12;
    const legHinges: import('three').Group[] = [];
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + (k * Math.PI) / 2;
      const mount = new THREE.Group();
      mount.position.set(Math.sin(a) * 0.28, 0.92, Math.cos(a) * 0.28);
      mount.rotation.y = a;
      rocket.add(mount);
      const hinge = new THREE.Group();
      mount.add(hinge);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.045, LEG, 0.045), dark);
      strut.position.y = -LEG / 2;
      hinge.add(strut);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.03, 12), accent);
      foot.position.y = -LEG;
      hinge.add(foot);
      legHinges.push(hinge);
    }

    // Engine plume: two additive cones plus a light.
    const plumeMat = (color: number, opacity: number) =>
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
    const plume = new THREE.Group();
    ship.add(plume);
    const core = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.7, 16, 1, true), plumeMat(0xffffff, 0.95));
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.3, 16, 1, true), plumeMat(0x39d3ff, 0.5));
    const mid = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.0, 16, 1, true), plumeMat(0x9ff5aa, 0.6));
    for (const [m, len] of [[core, 0.7], [mid, 1.0], [outer, 1.3]] as const) {
      m.rotation.x = Math.PI; // point down
      m.position.y = -len / 2;
      plume.add(m);
    }
    const engineLight = new THREE.PointLight(0x9ff5aa, 0, 6, 2);
    engineLight.position.y = -0.4;
    ship.add(engineLight);

    // Exhaust particles, in pad space so they can spread across the deck.
    const EXH = 180;
    const exGeo = new THREE.BufferGeometry();
    const exPos = new Float32Array(EXH * 3);
    const exCol = new Float32Array(EXH * 3);
    const exVel = new Float32Array(EXH * 3);
    const exLife = new Float32Array(EXH);
    exGeo.setAttribute('position', new THREE.BufferAttribute(exPos, 3));
    exGeo.setAttribute('color', new THREE.BufferAttribute(exCol, 3));
    const exhaust = new THREE.Points(exGeo, new THREE.PointsMaterial({
      size: 0.09, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    pad.add(exhaust);
    let exNext = 0;

    // Afterburner trail for the show flight: particles left behind in pad space.
    const TRAIL = 4500;
    const trGeo = new THREE.BufferGeometry();
    const trPos = new Float32Array(TRAIL * 3);
    const trCol = new Float32Array(TRAIL * 3);
    const trLife = new Float32Array(TRAIL);
    const trHeat = new Float32Array(TRAIL); // 1 = afterburner (brighter, lingers longer)
    trGeo.setAttribute('position', new THREE.BufferAttribute(trPos, 3));
    trGeo.setAttribute('color', new THREE.BufferAttribute(trCol, 3));
    const trail = new THREE.Points(trGeo, new THREE.PointsMaterial({
      size: 0.2, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    trail.frustumCulled = false;
    pad.add(trail);
    let trNext = 0;
    const nozzleLocal = new THREE.Vector3(0, 0.3, 0);
    const nozzle = new THREE.Vector3();
    const prevNozzle = new THREE.Vector3();
    const emitTrail = (from: import('three').Vector3, to: import('three').Vector3, heat: number) => {
      const steps = Math.min(25, Math.ceil(from.distanceTo(to) / 0.05));
      for (let n = 1; n <= steps; n++) {
        const i = trNext;
        trNext = (trNext + 1) % TRAIL;
        const f = n / steps;
        trPos[i * 3] = from.x + (to.x - from.x) * f + (Math.random() - 0.5) * 0.06;
        trPos[i * 3 + 1] = from.y + (to.y - from.y) * f + (Math.random() - 0.5) * 0.06;
        trPos[i * 3 + 2] = from.z + (to.z - from.z) * f + (Math.random() - 0.5) * 0.06;
        trLife[i] = 1;
        trHeat[i] = heat;
      }
    };

    // Show flight, every so often once the rocket has been parked a while:
    // lift off, circle the whole stack, then burn hard into space and come back to land.
    const SHOW_AFTER = 12;     // seconds parked before the show starts
    type ShowPhase = 'ascend' | 'orbit' | 'escape' | 'away' | null;
    const UP = new THREE.Vector3(0, 1, 0);
    const prevPos = new THREE.Vector3();
    const travel = new THREE.Vector3();
    const lastDir = new THREE.Vector3(0, 1, 0);
    const escFrom = new THREE.Vector3();
    const escDir = new THREE.Vector3();
    const faceQ = new THREE.Quaternion();
    const outerBlue = new THREE.Color(0x39d3ff);
    const burnGreen = new THREE.Color(0x39ff6a);

    // Flight state. Altitude is the height of the feet above the pad.
    const fl = {
      alt: reduceMotion ? 0 : 15,
      vel: reduceMotion ? 0 : -6,
      legs: reduceMotion ? 1 : 0,
      throttle: 0,
      burner: 0,   // 0..1 afterburner glow during the escape burn
      shock: -1,   // seconds since touchdown, -1 = none
      flash: 0,    // deck flash on touchdown
      idle: 0,     // seconds parked on the pad
      show: null as ShowPhase,
      showT: 0,
    };

    // ---- rising data streams ----
    const streamCount = 70;
    const streamGeo = new THREE.BufferGeometry();
    const streamPos = new Float32Array(streamCount * 3);
    const streamSpeed = new Float32Array(streamCount);
    for (let i = 0; i < streamCount; i++) {
      streamPos[i * 3] = (rand() - 0.5) * W * 0.9;
      streamPos[i * 3 + 1] = rand() * 8 - 2;
      streamPos[i * 3 + 2] = (rand() - 0.5) * D * 0.9;
      streamSpeed[i] = 0.6 + rand() * 1.6;
    }
    streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
    const streamMat = new THREE.PointsMaterial({ color: 0x9ff5aa, size: 0.05, transparent: true, opacity: 0.8 });
    stack.add(new THREE.Points(streamGeo, streamMat));

    // ---- dust, floor, ring, lights ----
    const dustGeo = new THREE.BufferGeometry();
    const dust = new Float32Array(1400 * 3);
    for (let i = 0; i < 1400; i++) {
      const r = 14 + rand() * 50, t = rand() * Math.PI * 2, p = Math.acos(2 * rand() - 1);
      dust[i * 3] = r * Math.sin(p) * Math.cos(t);
      dust[i * 3 + 1] = r * Math.cos(p) * 0.6;
      dust[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
    scene.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x5c6b80, size: 0.06, transparent: true, opacity: 0.7 })));

    const floor = new THREE.GridHelper(120, 120, 0x123049, 0x0b1a2a);
    floor.position.y = -4;
    scene.add(floor);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(5.6, 0.008, 8, 200),
      new THREE.MeshBasicMaterial({ color: 0x39b54a, transparent: true, opacity: 0.5 }),
    );
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);

    scene.add(new THREE.AmbientLight(0x6a86a8, 0.5));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(6, 10, 4);
    scene.add(key);

    // ---- input ----
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / innerHeight) * 2 - 1;
    };
    let dist = 14;
    let narrow = false;
    const onResize = () => {
      renderer.setSize(innerWidth, innerHeight, false);
      camera.aspect = innerWidth / innerHeight;
      narrow = innerWidth < 860;
      dist = innerWidth < 700 ? 19 : 14;
      camera.updateProjectionMatrix();
    };
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('resize', onResize);
    onResize();

    // Smoothed state, eased towards per-mode targets every frame.
    const s = { p: 0, explode: 0, side: 0, dim: 1, chaos: 0, pull: 0, focus: -1 };
    const ease = (cur: number, target: number, k: number) => cur + (target - cur) * k;

    const clock = new THREE.Clock();
    let raf = 0;
    canvas.classList.add('ready');

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const mode = this.scene.mode();
      const layer = this.scene.layer();

      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
      const atTop = scrollY < innerHeight * 0.55;
      s.p = ease(s.p, p, 0.06);
      mouse.x = ease(mouse.x, mouse.tx, 0.05);
      mouse.y = ease(mouse.y, mouse.ty, 0.05);

      // ---- targets per mode ----
      let explode = 0, side = 0, dim = 1, chaos = 0, pull = 0, focus = -1, angle = 0.6;
      if (mode === 'home') {
        explode = Math.sin(s.p * Math.PI);
        side = atTop ? 1 : 0;
        dim = atTop ? 1 : 0.42;
        focus = s.p * 4.6 - 0.6;
        angle = 0.6 + s.p * Math.PI * 1.1;
        if (this.scene.launch()) {
          // launch section: assemble the stack, bring it forward and to the side
          explode = 0;
          side = 1;
          dim = 1;
          focus = 3;
        }
      } else if (mode === 'service') {
        explode = 0.55;
        side = atTop ? 1 : 0;
        dim = atTop ? 1 : 0.38;
        focus = layer;
        pull = 1;
        angle = 0.75 + s.p * 1.3;
      } else if (mode === 'page') {
        explode = 0.12;
        dim = 0.32;
        angle = 0.6 + s.p * 0.8;
      } else {
        chaos = 1;
        dim = 0.9;
        angle = 0.9;
      }
      if (narrow) { side = 0; dim = Math.min(dim, atTop ? 0.75 : 0.32); }
      // Let the show flight be seen wherever the visitor is on the page.
      if (fl.show && fl.show !== 'away') dim = Math.max(dim, 0.8);

      s.explode = ease(s.explode, explode, 0.05);
      s.side = ease(s.side, side, 0.04);
      s.dim = ease(s.dim, dim, 0.05);
      s.chaos = ease(s.chaos, chaos, 0.04);
      s.pull = ease(s.pull, pull, 0.05);
      s.focus = ease(s.focus, focus, 0.08);
      canvas.style.opacity = s.dim.toFixed(3);

      slabs.forEach((sl, i) => {
        const g = sl.group;
        const active = Math.max(0, 1 - Math.abs(s.focus - i));
        const bob = reduceMotion ? 0 : Math.sin(t * 0.8 + i * 0.9) * 0.05;
        const c = sl.chaos;
        g.position.set(
          c.x * s.chaos + active * s.pull * 2.4,
          sl.baseY + (i - 1.5) * s.explode * 1.9 + bob + c.y * s.chaos,
          c.z * s.chaos,
        );
        g.rotation.set(
          c.rx * s.chaos,
          (reduceMotion ? 0 : t * 0.06) + i * 0.12 * s.explode,
          c.rz * s.chaos + (reduceMotion ? 0 : Math.sin(t * 2 + i) * 0.04 * s.chaos),
        );
        const flicker = s.chaos > 0.5 && !reduceMotion ? (Math.sin(t * 13 + i * 3) > 0.6 ? 0.25 : 1) : 1;
        (sl.edges.material as import('three').LineBasicMaterial).opacity = (0.35 + active * 0.65) * flicker;
        (sl.nodes.material as import('three').MeshBasicMaterial).color.copy(sl.color).multiplyScalar(0.35 + active * 0.75);
        sl.light.intensity = 3 + active * 7;
      });

      if (!reduceMotion) {
        const a = streamGeo.attributes['position'] as import('three').BufferAttribute;
        const arr = a.array as Float32Array;
        for (let i = 0; i < streamCount; i++) {
          arr[i * 3 + 1] += streamSpeed[i] * dt * 2.4;
          if (arr[i * 3 + 1] > 6) arr[i * 3 + 1] = -3;
        }
        a.needsUpdate = true;
        ring.rotation.z = t * 0.1;
      }
      streamMat.opacity = (0.25 + s.explode * 0.75) * (1 - s.chaos * 0.8);
      ring.scale.setScalar(1 + s.explode * 0.25 + s.chaos * 0.4);

      // ---- rocket flight ----
      // Lift off in the homepage launch section; land again when the visitor scrolls back up.
      const launch = mode === 'home' && this.scene.launch() && !reduceMotion;
      let throttleTarget = 0;
      let burnerTarget = 0;

      // Parked long enough? Start the show flight.
      if (!fl.show && fl.alt === 0 && !launch && mode !== 'lost' && !reduceMotion) {
        fl.idle += dt;
        if (fl.idle > SHOW_AFTER) {
          fl.show = 'ascend';
          fl.showT = 0;
          fl.idle = 0;
        }
      } else if (!fl.show) {
        fl.idle = 0;
      }

      if (fl.show) {
        fl.showT += dt;
        const T = fl.showT;
        const pos = rocket.position;
        prevPos.copy(pos);
        if (fl.show === 'ascend') {
          // straight up off the pad, gaining speed
          const k = Math.min(T / 1.6, 1);
          pos.set(0, 1.6 * k * k, 0);
          throttleTarget = 1;
          if (k >= 1) { fl.show = 'orbit'; fl.showT = 0; }
        } else if (fl.show === 'orbit') {
          // spiral out and circle the whole stack one and a quarter times, climbing
          const k = Math.min(T / 7.5, 1);
          const a = k * Math.PI * 2.5;
          const r0 = Math.min(T / 1.8, 1);
          const out = r0 * r0 * (3 - 2 * r0);
          const r = 7 * out;
          // stays low enough to circle the stack in view: dips as it swings out, then climbs
          pos.set(Math.sin(a) * r, 1.6 - 0.9 * out + Math.sin(a * 0.8) * 0.8 + k * 1.4, Math.cos(a) * r);
          throttleTarget = 0.85;
          if (k >= 1) {
            fl.show = 'escape';
            fl.showT = 0;
            escFrom.copy(pos);
            escDir.copy(lastDir).setY(0).normalize().add(new THREE.Vector3(0, 1.1, 0)).normalize();
          }
        } else if (fl.show === 'escape') {
          // afterburner: hard acceleration away into space
          const d = 3 * T + 0.5 * 80 * T * T;
          pos.copy(escFrom).addScaledVector(escDir, d);
          throttleTarget = 1;
          burnerTarget = 1;
          if (T > 2.6) { fl.show = 'away'; fl.showT = 0; rocket.visible = false; }
        } else if (T > 6) {
          // 'away': after a pause, come back in from above and land on the pad
          fl.show = null;
          rocket.visible = true;
          rocket.quaternion.identity();
          lastDir.set(0, 1, 0);
          fl.alt = 15;
          fl.vel = -6;
        }

        if (fl.show) {
          fl.alt = pos.y;
          // point the nose along the direction of travel
          travel.subVectors(pos, prevPos);
          if (travel.lengthSq() > 1e-8) lastDir.copy(travel).normalize();
          if (fl.show !== 'ascend') {
            faceQ.setFromUnitVectors(UP, lastDir);
            rocket.quaternion.slerp(faceQ, Math.min(1, dt * 6));
          }
        }
      } else if (launch) {
        fl.vel = Math.min(fl.vel + 5 * dt, 16);
        fl.alt = Math.min(fl.alt + fl.vel * dt, 40);
        throttleTarget = 1;
      } else if (fl.alt > 0) {
        // Fast fall, then a hard braking burn close to the deck ("suicide burn").
        const vTarget = -Math.max(0.35, Math.min(6, fl.alt * 1.15));
        fl.vel += (vTarget - fl.vel) * Math.min(1, dt * 4);
        fl.alt += fl.vel * dt;
        throttleTarget = fl.alt < 5 ? 1 : 0.3;
        if (fl.alt <= 0) {
          fl.alt = 0;
          fl.vel = 0;
          fl.shock = 0;
          fl.flash = 1;
        }
      } else {
        fl.vel = 0;
      }
      fl.throttle = ease(fl.throttle, throttleTarget, Math.min(1, dt * 8));
      fl.burner = ease(fl.burner, burnerTarget, Math.min(1, dt * 5));
      const climbing = launch || fl.show !== null;
      const legsOut = fl.alt < 3.5 && !(climbing && fl.alt > 1.2);
      fl.legs = ease(fl.legs, legsOut ? 1 : 0, Math.min(1, dt * 2.6));

      if (!fl.show) {
        rocket.position.set(0, fl.alt, 0);
        rocket.rotation.set(
          reduceMotion ? 0 : Math.sin(t * 2.3) * 0.012 * fl.throttle,
          0,
          (reduceMotion ? 0 : Math.sin(t * 3.1) * 0.015 * fl.throttle) + s.chaos * 0.55,
        );
      }
      const legAngle = LEG_IN + (LEG_OUT - LEG_IN) * fl.legs;
      for (const h of legHinges) h.rotation.x = -legAngle;
      (beacon.material as import('three').MeshBasicMaterial).color.setHex(Math.sin(t * 4) > 0.3 ? 0xff4d4d : 0x2a0a0a);

      const flick = reduceMotion ? 1 : 0.85 + Math.random() * 0.3;
      plume.visible = fl.throttle > 0.02 && rocket.visible;
      // the afterburner stretches the flame and turns it green
      plume.scale.set(
        0.8 + fl.throttle * 0.3 + fl.burner * 0.5,
        fl.throttle * flick * (1 + fl.burner * 2.4),
        0.8 + fl.throttle * 0.3 + fl.burner * 0.5,
      );
      (outer.material as import('three').MeshBasicMaterial).color.copy(outerBlue).lerp(burnGreen, fl.burner);
      engineLight.intensity = fl.throttle * 9 * flick * (1 + fl.burner * 1.5);

      // afterburner trail behind the rocket during the show flight
      nozzle.copy(nozzleLocal).applyQuaternion(rocket.quaternion).add(rocket.position);
      if (fl.show && fl.show !== 'away' && fl.show !== 'ascend') emitTrail(prevNozzle, nozzle, fl.burner);
      prevNozzle.copy(nozzle);
      for (let i = 0; i < TRAIL; i++) {
        if (trLife[i] <= 0) continue;
        trLife[i] -= dt * (trHeat[i] > 0.5 ? 0.38 : 0.75);
        const l = Math.max(0, trLife[i]);
        const hot = trHeat[i];
        // white-green near the nozzle, fading to deep green
        trCol[i * 3] = (0.2 + 0.5 * l * l + hot * 0.2) * l;
        trCol[i * 3 + 1] = (0.75 + 0.25 * l) * l * (1 + hot * 0.3);
        trCol[i * 3 + 2] = (0.3 + 0.35 * l * l) * l;
      }
      trGeo.attributes['position'].needsUpdate = true;
      trGeo.attributes['color'].needsUpdate = true;

      // exhaust: emit from the nozzle, fall, then spread across the deck
      const nearPad = !fl.show || fl.show === 'ascend';
      const emit = nearPad ? Math.floor(fl.throttle * 220 * dt + Math.random()) : 0;
      for (let n = 0; n < emit; n++) {
        const i = exNext;
        exNext = (exNext + 1) % EXH;
        exPos[i * 3] = (Math.random() - 0.5) * 0.12;
        exPos[i * 3 + 1] = fl.alt + 0.4;
        exPos[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
        exVel[i * 3] = (Math.random() - 0.5) * 0.6;
        exVel[i * 3 + 1] = -3.5 - Math.random() * 2.5;
        exVel[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
        exLife[i] = 1;
      }
      for (let i = 0; i < EXH; i++) {
        if (exLife[i] <= 0) { exCol[i * 3] = exCol[i * 3 + 1] = exCol[i * 3 + 2] = 0; continue; }
        exLife[i] -= dt * 1.3;
        let y = exPos[i * 3 + 1] + exVel[i * 3 + 1] * dt;
        if (y <= 0.03) {
          // hit the deck: turn downward speed into a radial splash
          y = 0.03;
          const sp = Math.abs(exVel[i * 3 + 1]) * 0.55;
          const a = Math.random() * Math.PI * 2;
          exVel[i * 3] += Math.cos(a) * sp;
          exVel[i * 3 + 2] += Math.sin(a) * sp;
          exVel[i * 3 + 1] = 0;
        }
        exPos[i * 3] += exVel[i * 3] * dt;
        exPos[i * 3 + 1] = y;
        exPos[i * 3 + 2] += exVel[i * 3 + 2] * dt;
        const l = Math.max(0, exLife[i]);
        exCol[i * 3] = 0.55 * l;
        exCol[i * 3 + 1] = 0.95 * l;
        exCol[i * 3 + 2] = 0.75 * l;
      }
      exGeo.attributes['position'].needsUpdate = true;
      exGeo.attributes['color'].needsUpdate = true;

      // touchdown shockwave + deck flash
      if (fl.shock >= 0) {
        fl.shock += dt;
        shock.scale.setScalar(1 + fl.shock * 4.5);
        shockMat.opacity = Math.max(0, 1 - fl.shock / 0.9);
        if (fl.shock > 0.9) fl.shock = -1;
      }
      fl.flash = Math.max(0, fl.flash - dt * 1.6);
      padMat.opacity = 0.55 + 0.3 * Math.sin(t * 2.4) + fl.flash * 0.4;
      padRing.scale.setScalar(1 + fl.flash * 0.08);
      (slabs[3].edges.material as import('three').LineBasicMaterial).opacity += fl.flash * 0.6;
      slabs[3].light.intensity += fl.flash * 14;

      const ang = angle + mouse.x * 0.15;
      camera.position.set(Math.sin(ang) * dist, 4.2 - s.p * 2.4 + mouse.y * -0.8, Math.cos(ang) * dist);
      if (fl.flash > 0 && !reduceMotion) {
        // tiny camera shake on touchdown
        camera.position.x += (Math.random() - 0.5) * fl.flash * 0.12;
        camera.position.y += (Math.random() - 0.5) * fl.flash * 0.12;
      }
      camera.lookAt(0, 0.2, 0);
      // Screen-space shift keeps the stack beside the text while the camera orbits.
      camera.setViewOffset(innerWidth, innerHeight, -s.side * 0.2 * innerWidth, 0, innerWidth, innerHeight);

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }
}

/** Small seeded PRNG so the stack looks the same on every visit. */
function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
