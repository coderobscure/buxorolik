import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// 1 birlik = 1 metr. Markaz — Minorai Kalon. Shimol = -z. Ma'lumot: public/data/bukhara.json (OSM)
type Obb = [number, number, number, number, number]; // cx, cz, burchak, uzunlik, eni
type Monument = { p: number[]; obb: Obb };
type CityData = {
  monuments: Record<string, Monument>;
  houses: number[][]; // [base, h, x0, z0, x1, z1, ...]
  water: { k: string | null; p: number[] }[];
  roads: number[][]; // [width, x0, z0, ...]
  green: number[][]; // bog' va maysazor konturlari
  trees: number[]; // x, z, scale
};

// Deterministik tasodif
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Minorai Kalon: g'isht qatlamlari orasida naqshli belbog'lar
function minaretTexture() {
  const r = rng(3);
  return canvasTex(512, 2048, (c) => {
    c.fillStyle = '#d9b98c'; c.fillRect(0, 0, 512, 2048);
    for (let y = 0, row = 0; y < 2048; y += 14, row++) {
      for (let x = -(row % 2) * 18; x < 512; x += 36) {
        const k = 0.86 + r() * 0.22;
        c.fillStyle = `rgb(${201 * k | 0},${158 * k | 0},${110 * k | 0})`;
        c.fillRect(x + 1, y + 1, 34, 12);
      }
    }
    for (let b = 0; b < 11; b++) {
      const y = 90 + b * 180, h = 60;
      c.fillStyle = 'rgba(120,80,45,0.55)'; c.fillRect(0, y, 512, h);
      c.strokeStyle = '#ecd3a6'; c.lineWidth = 6;
      c.beginPath();
      const step = b % 3 === 0 ? 32 : b % 3 === 1 ? 48 : 24;
      for (let x = 0; x <= 512; x += step) { c.lineTo(x, y + 8); c.lineTo(x + step / 2, y + h - 8); }
      c.stroke();
      if (b % 3 === 2) { c.fillStyle = '#2a9db0'; c.fillRect(0, y - 12, 512, 8); }
    }
  });
}

function tileTexture() {
  return canvasTex(256, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, '#1e93a8'); g.addColorStop(1, '#147a92');
    c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = '#7fdde6'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(128, 0); c.lineTo(256, 128); c.lineTo(128, 256); c.lineTo(0, 128); c.closePath(); c.stroke();
    c.fillStyle = '#0c4f6c'; c.beginPath(); c.arc(128, 128, 18, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e8c96a'; c.beginPath(); c.arc(128, 128, 7, 0, Math.PI * 2); c.fill();
  });
}

export async function initScene(canvas: HTMLCanvasElement) {
  const data: CityData = await fetch('/data/bukhara.json').then((r) => r.json());
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = canvas.clientWidth < 768;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xe4dccd, 0.0008);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 30000);

  // ── Materiallar (Poly Haven CC0 foto-teksturalar) ──
  const loader = new THREE.TextureLoader();
  const TEX = ['yellow_brick', 'sandy_gravel_02', 'rough_plaster_03', 'square_brick_paving', 'aerial_sand'].flatMap((n) => [`${n}_diff`, `${n}_nor`]);
  const loaded = new Map(await Promise.all(TEX.map(async (f) => [f, await loader.loadAsync(`/textures/${f}.jpg`)] as const)));
  const loadTex = (file: string, color = false) => {
    const t = loaded.get(file)!;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const pbr = (name: string, metersPerTile: number, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const map = loadTex(`${name}_diff`, true), normalMap = loadTex(`${name}_nor`).clone();
    map.repeat.setScalar(1 / metersPerTile); normalMap.repeat.copy(map.repeat);
    return new THREE.MeshStandardMaterial({ map, normalMap, roughness: 0.92, ...extra });
  };
  // Primitivlar (silindr, shar) UV 0..1 — takrorlanishni alohida beramiz
  const repeated = (m: THREE.MeshStandardMaterial, rx: number, ry: number) => {
    const c = m.clone();
    for (const k of ['map', 'normalMap'] as const) {
      const src = m[k];
      if (src) { const t = src.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; c[k] = t; }
    }
    return c;
  };

  const M = {
    brick: pbr('yellow_brick', 2.2),
    house: pbr('sandy_gravel_02', 5, { vertexColors: true, map: null }),
    mud: pbr('rough_plaster_03', 6, { color: 0xe6c9a0 }),
    paving: pbr('square_brick_paving', 3, { vertexColors: true, map: null, normalScale: new THREE.Vector2(0.5, 0.5) }),
    ground: pbr('aerial_sand', 40, { color: 0xa79d88, map: null, normalScale: new THREE.Vector2(0.3, 0.3) }),
    green: new THREE.MeshStandardMaterial({ color: 0x7f9a58, roughness: 1 }),
    tile: new THREE.MeshStandardMaterial({ map: tileTexture(), roughness: 0.25, metalness: 0.1 }),
    minaret: new THREE.MeshStandardMaterial({ map: minaretTexture(), roughness: 0.85 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x1f8ea3, roughness: 0.3, side: THREE.DoubleSide }),
    dark: new THREE.MeshStandardMaterial({ color: 0x141a2a, roughness: 0.6, emissive: 0xffa040, emissiveIntensity: 0, side: THREE.DoubleSide }),
    wood: new THREE.MeshStandardMaterial({ color: 0x6e4a2c, roughness: 0.8 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x9aa86a, roughness: 0.95, flatShading: true }),
    water: new THREE.MeshStandardMaterial({ color: 0x1d6f86, roughness: 0.05, metalness: 0.85 }),
    stone: new THREE.MeshStandardMaterial({ color: 0xcdb898, roughness: 0.8 }),
  };
  (M.tile.map as THREE.Texture).repeat.set(14, 5); // mayda koshin naqshi
  // Minora uchun g'isht relyefi
  const minNormal = (M.brick.normalMap as THREE.Texture).clone();
  minNormal.repeat.set(10, 18);
  M.minaret.normalMap = minNormal;

  const city = new THREE.Group();
  scene.add(city);

  const add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = city) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  };
  const dome = (r: number, m: THREE.Material, x: number, y: number, z: number, stretch = 1.12) => {
    if (m === M.brick) m = repeated(M.brick, Math.max(3, Math.round(r * 2.6)), Math.max(1, r * 0.6));
    const o = add(new THREE.SphereGeometry(r, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m, x, y, z);
    o.scale.y = stretch;
    return o;
  };
  const drumDome = (r: number, drumH: number, m: THREE.Material, x: number, baseY: number, z: number) => {
    add(new THREE.CylinderGeometry(r * 0.98, r * 1.02, drumH, 40), repeated(M.brick, r * 2.8, drumH / 2.2), x, baseY + drumH / 2, z);
    add(new THREE.TorusGeometry(r * 0.99, r * 0.04, 6, 40), M.frame, x, baseY + drumH, z).rotation.x = Math.PI / 2;
    return dome(r, m, x, baseY + drumH, z);
  };

  // Uchli ravoq (arka)
  const archGeo = (w: number, h: number) => {
    const s = new THREE.Shape(), hw = w / 2, sh = h - w * 0.55;
    s.moveTo(-hw, 0); s.lineTo(-hw, sh);
    s.quadraticCurveTo(-hw, h - w * 0.08, 0, h);
    s.quadraticCurveTo(hw, h - w * 0.08, hw, sh);
    s.lineTo(hw, 0); s.closePath();
    return new THREE.ShapeGeometry(s);
  };

  // Kontur (x,z ro'yxati) → yuqoriga cho'zilgan geometriya. Shape y = -z (rotateX(-90°) uchun)
  const toShape = (flat: number[], from = 0) => {
    const s = new THREE.Shape();
    for (let i = from; i < flat.length; i += 2) {
      if (i === from) s.moveTo(flat[i], -flat[i + 1]); else s.lineTo(flat[i], -flat[i + 1]);
    }
    return s;
  };
  const extrude = (shape: THREE.Shape, h: number, base = 0) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, base, 0);
    return g;
  };

  // OBB yordamchisi: obida o'qlari bo'yicha nuqtalar
  const frameOf = (o: Obb) => {
    const [cx, cz, a, l, w] = o;
    const u = new THREE.Vector2(Math.cos(a), Math.sin(a)), v = new THREE.Vector2(-Math.sin(a), Math.cos(a));
    const at = (fu: number, fv: number): [number, number] => [cx + u.x * fu * l / 2 + v.x * fv * w / 2, cz + u.y * fu * l / 2 + v.y * fv * w / 2];
    // Berilgan nuqtaga qaragan tomon
    const face = (tx: number, tz: number) => {
      const dx = tx - cx, dz = tz - cz;
      const opts = [
        { d: u.clone(), half: l / 2, width: w, side: v.clone() },
        { d: u.clone().negate(), half: l / 2, width: w, side: v.clone() },
        { d: v.clone(), half: w / 2, width: l, side: u.clone() },
        { d: v.clone().negate(), half: w / 2, width: l, side: u.clone() },
      ];
      return opts.reduce((b, o2) => (o2.d.x * dx + o2.d.y * dz > b.d.x * dx + b.d.y * dz ? o2 : b));
    };
    return { cx, cz, a, l, w, u, v, at, face };
  };

  // Peshtoq: ravoq + ikki yon guldasta. dir — old tomon yo'nalishi (x,z)
  const portal = (w: number, h: number, depth: number, x: number, z: number, dir: THREE.Vector2) => {
    const g = new THREE.Group();
    add(new THREE.BoxGeometry(w, h, depth), repeated(M.brick, w / 2.2, h / 2.2), 0, h / 2, 0, g);
    add(archGeo(w * 0.8, h * 0.84), M.frame, 0, 0, depth / 2 + 0.05, g);
    add(archGeo(w * 0.6, h * 0.7), M.dark, 0, 0, depth / 2 + 0.1, g);
    for (const sx of [-1, 1]) {
      const px = sx * (w / 2 - w * 0.04), pz = depth / 2 - w * 0.04;
      add(new THREE.CylinderGeometry(w * 0.045, w * 0.05, h + 2, 16), repeated(M.brick, 2, h / 2), px, (h + 2) / 2, pz, g);
      add(new THREE.SphereGeometry(w * 0.055, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.tile, px, h + 2, pz, g).scale.y = 1.3;
    }
    g.position.set(x, 0, z);
    g.rotation.y = Math.atan2(dir.x, dir.y);
    city.add(g);
  };

  const mon = data.monuments;
  const centerOf = (k: string): [number, number] => {
    if (mon[k]) return [mon[k].obb[0], mon[k].obb[1]];
    const w = data.water.find((w2) => w2.k === k);
    if (!w) return [0, 0];
    let x = 0, z = 0;
    for (let i = 0; i < w.p.length; i += 2) { x += w.p[i]; z += w.p[i + 1]; }
    return [x / (w.p.length / 2), z / (w.p.length / 2)];
  };

  // Obida korpusi: haqiqiy kontur, xohlasa ichki hovli bilan
  const body = (k: string, h: number, mat: THREE.Material, court = 0) => {
    const m = mon[k];
    if (!m) return null;
    const shape = toShape(m.p);
    const f = frameOf(m.obb);
    if (court) {
      const g = Math.min(f.l, f.w) * court;
      const fu = 1 - (2 * g) / f.l, fv = 1 - (2 * g) / f.w;
      const hole = new THREE.Path();
      [[fu, fv], [-fu, fv], [-fu, -fv], [fu, -fv]].forEach(([a, b], i) => {
        const [x, z] = f.at(a, b);
        if (i === 0) hole.moveTo(x, -z); else hole.lineTo(x, -z);
      });
      shape.holes.push(hole);
    }
    add(extrude(shape, h), mat);
    return f;
  };

  // Madrasa: hovli + qarama-qarshi obidaga qaragan peshtoq
  const madrasa = (k: string, h: number, towardKey: string, portalH: number) => {
    const f = body(k, h, M.brick, 0.24);
    if (!f) return null;
    const [tx, tz] = centerOf(towardKey);
    const fc = f.face(tx, tz);
    const pw = Math.min(fc.width * 0.42, 34);
    portal(pw, portalH, 4, f.cx + fc.d.x * (fc.half + 1), f.cz + fc.d.y * (fc.half + 1), fc.d);
    // Burchak guldastalari
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const [x, z] = f.at(a * 0.985, b * 0.985);
      add(new THREE.CylinderGeometry(1.1, 1.3, h + 3, 14), repeated(M.brick, 3, (h + 3) / 2.2), x, (h + 3) / 2, z);
      dome(1.2, M.tile, x, h + 3, z, 1.3);
    }
    return { f, fc };
  };

  // ── Minorai Kalon (46.5 m) ─────────────────────
  {
    const g = new THREE.Group();
    city.add(g);
    add(new THREE.CylinderGeometry(5.4, 5.8, 2, 48), M.stone, 0, 1, 0, g);
    add(new THREE.CylinderGeometry(3.1, 4.6, 34, 64), M.minaret, 0, 19, 0, g);
    for (const y of [14, 24, 33]) {
      const rr = 4.6 - ((y - 2) / 34) * 1.5;
      add(new THREE.TorusGeometry(rr, 0.18, 8, 64), M.frame, 0, y, 0, g).rotation.x = Math.PI / 2;
    }
    add(new THREE.CylinderGeometry(4.3, 3.1, 2.6, 64), repeated(M.brick, 8, 1.2), 0, 37.3, 0, g); // muqarnas kamari
    add(new THREE.CylinderGeometry(4.2, 4.2, 5, 64), repeated(M.brick, 8, 2.2), 0, 41.1, 0, g); // fonar
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      add(archGeo(1.15, 3.4), M.dark, Math.sin(a) * 4.22, 39.4, Math.cos(a) * 4.22, g).rotation.y = a;
    }
    add(new THREE.CylinderGeometry(4.5, 4.5, 0.8, 64), M.stone, 0, 44, 0, g);
    add(new THREE.CylinderGeometry(1.8, 2.4, 1.4, 32), repeated(M.brick, 3, 1), 0, 45.1, 0, g);
    dome(1.8, M.brick, 0, 45.8, 0, 0.6);
  }

  // ── Poi Kalon: Kalon masjidi va Mir Arab ─────────
  {
    const f = body('kalonMosque', 11, M.brick, 0.22);
    if (f) {
      const [tx, tz] = centerOf('mirArab');
      const fc = f.face(tx, tz);
      portal(30, 26, 5, f.cx + fc.d.x * (fc.half + 1.5), f.cz + fc.d.y * (fc.half + 1.5), fc.d);
      // Asosiy moviy gumbaz — mehrob (g'arb) tomonida
      const mx = f.cx - fc.d.x * fc.half * 0.62, mz = f.cz - fc.d.y * fc.half * 0.62;
      add(new THREE.BoxGeometry(24, 8, 24), M.brick, mx, 15, mz).rotation.y = -f.a;
      drumDome(9.5, 6, M.tile, mx, 19, mz);
      // Galereyalar ustidagi kichik gumbazlar (masjidda 288 ta)
      const g = Math.min(f.l, f.w) * 0.22;
      const spots: [number, number][] = [];
      const fuIn = 1 - g / f.l, fvIn = 1 - g / f.w;
      for (let t = -1; t <= 1.001; t += 2 / 18) spots.push(f.at(t * fuIn, fvIn), f.at(t * fuIn, -fvIn));
      for (let t = -1; t <= 1.001; t += 2 / 11) spots.push(f.at(fuIn, t * fvIn), f.at(-fuIn, t * fvIn));
      const domes = new THREE.InstancedMesh(new THREE.SphereGeometry(2.3, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), repeated(M.brick, 3, 1), spots.length);
      const m4 = new THREE.Matrix4();
      spots.forEach(([x, z], i) => domes.setMatrixAt(i, m4.makeTranslation(x, 11, z)));
      city.add(domes);
    }
    const ma = madrasa('mirArab', 12, 'kalonMosque', 24);
    if (ma) {
      const { f, fc } = ma;
      for (const s of [-1, 1]) {
        const x = f.cx + fc.d.x * fc.half * 0.5 + fc.side.x * s * fc.width * 0.3;
        const z = f.cz + fc.d.y * fc.half * 0.5 + fc.side.y * s * fc.width * 0.3;
        drumDome(6.5, 5, M.tile, x, 12, z);
      }
    }
  }

  // ── Ulug'bek va Abdulazizxon madrasalari ───────
  madrasa('ulugbek', 11, 'abdulaziz', 18);
  madrasa('abdulaziz', 12, 'ulugbek', 21);

  // ── Labi hovuz ansambli ─────────────────────────
  madrasa('kukeldash', 12, 'labiPond', 20);
  madrasa('nodirMadrasa', 11, 'labiPond', 19);
  {
    const f = body('nodirKhanaka', 12, M.brick);
    if (f) {
      const [tx, tz] = centerOf('labiPond');
      const fc = f.face(tx, tz);
      portal(fc.width * 0.7, 20, 3, f.cx + fc.d.x * (fc.half + 0.5), f.cz + fc.d.y * (fc.half + 0.5), fc.d);
      drumDome(Math.min(f.l, f.w) * 0.33, 3, M.brick, f.cx, 12, f.cz);
    }
  }

  // ── Ark qal'asi ─────────────────────────────────
  body('ark', 20, M.mud);
  {
    const f = body('arkGate', 13, M.mud);
    if (f) {
      for (const s of [-1, 1]) {
        const [x, z] = f.at(s * 0.95, 0);
        add(new THREE.CylinderGeometry(4.2, 5.6, 20, 28), repeated(M.mud, 4, 3), x, 10, z);
        add(new THREE.CylinderGeometry(4.6, 4.2, 1.2, 28), M.mud, x, 20.6, z);
      }
      add(new THREE.BoxGeometry(f.l * 1.2, 4, f.w * 0.9), repeated(M.brick, 6, 2), f.cx, 15, f.cz).rotation.y = -f.a;
    }
  }

  // ── Bolo hovuz masjidi: yog'och ustunli ayvon ───
  {
    const f = body('bolo', 9, M.brick);
    if (f) {
      const [tx, tz] = centerOf('boloPond');
      const fc = f.face(tx, tz);
      const n = 10;
      for (let i = 0; i < n; i++) for (const depth of [1.5, 7]) {
        const t = (i / (n - 1) - 0.5) * fc.width * 0.9;
        add(new THREE.CylinderGeometry(0.3, 0.42, 11, 10), M.wood,
          f.cx + fc.d.x * (fc.half + depth) + fc.side.x * t, 5.5, f.cz + fc.d.y * (fc.half + depth) + fc.side.y * t);
      }
      const roof = add(new THREE.BoxGeometry(fc.width * 0.98, 0.8, 9), M.wood, f.cx + fc.d.x * (fc.half + 4.3), 11.4, f.cz + fc.d.y * (fc.half + 4.3));
      roof.rotation.y = Math.atan2(fc.d.x, fc.d.y);
    }
  }

  // ── Ismoil Somoniy maqbarasi ────────────────────
  {
    const f = body('samanid', 8.5, M.brick);
    if (f) {
      add(new THREE.BoxGeometry(f.l * 0.86, 1.6, f.w * 0.86), M.brick, f.cx, 9.3, f.cz).rotation.y = -f.a;
      dome(Math.min(f.l, f.w) * 0.4, repeated(M.brick, 6, 2), f.cx, 10.1, f.cz, 1);
      for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const [x, z] = f.at(a * 0.86, b * 0.86);
        dome(0.9, M.brick, x, 10.1, z, 1.1);
        const [cx2, cz2] = f.at(a, b);
        add(new THREE.CylinderGeometry(0.75, 0.8, 8.5, 16), repeated(M.brick, 2, 4), cx2, 4.25, cz2);
      }
      for (const [d, half] of [[f.u, f.l / 2], [f.u.clone().negate(), f.l / 2], [f.v, f.w / 2], [f.v.clone().negate(), f.w / 2]] as const) {
        add(archGeo(3.6, 6.2), M.dark, f.cx + d.x * (half + 0.05), 0, f.cz + d.y * (half + 0.05)).rotation.y = Math.atan2(d.x, d.y);
      }
    }
  }

  // ── Chor Minor ──────────────────────────────────
  {
    const f = body('chorminor', 8, M.brick);
    if (f) {
      for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const [x, z] = f.at(a * 0.92, b * 0.92);
        add(new THREE.CylinderGeometry(1.7, 1.9, 16, 24), repeated(M.brick, 5, 7), x, 8, z);
        add(new THREE.TorusGeometry(1.75, 0.12, 6, 24), M.frame, x, 13, z).rotation.x = Math.PI / 2;
        dome(1.85, M.tile, x, 16, z, 1.2);
      }
      dome(Math.min(f.l, f.w) * 0.36, repeated(M.brick, 4, 1), f.cx, 8, f.cz, 1);
    }
  }

  // ── Magoki Attori va Chashmai Ayub ──────────────
  {
    const f = body('magoki', 7, M.brick);
    if (f) dome(Math.min(f.l, f.w) * 0.3, repeated(M.brick, 4, 1), f.cx, 7, f.cz, 1);
    const c = body('chashma', 8, M.brick);
    if (c) {
      add(new THREE.CylinderGeometry(2.6, 3, 4, 20), repeated(M.brick, 3, 2), c.cx, 10, c.cz);
      add(new THREE.ConeGeometry(3, 6, 20), repeated(M.brick, 4, 3), c.cx, 15, c.cz); // konussimon gumbaz
    }
  }

  // ── Savdo toqlari ───────────────────────────────
  for (const k of ['toqiZargaron', 'toqiSarrofon', 'toqiTelpak', 'timAbdullaxon']) {
    const f = body(k, 6, M.brick);
    if (!f) continue;
    const rr = Math.min(f.l, f.w) * 0.24;
    drumDome(rr, 3, M.brick, f.cx, 6, f.cz);
    for (const [a, b] of [[0.6, 0.6], [0.6, -0.6], [-0.6, 0.6], [-0.6, -0.6]]) {
      const [x, z] = f.at(a, b);
      dome(rr * 0.38, M.brick, x, 6, z, 1);
    }
  }

  // ── Mahallalar: OSM'dagi 2800+ uy ───────────────
  const r = rng(11);
  {
    const geos: THREE.BufferGeometry[] = [];
    const col = new THREE.Color();
    for (const h of data.houses) {
      const g = extrude(toShape(h, 2), h[1], h[0]);
      col.setHSL(0.07 + r() * 0.04, 0.14 + r() * 0.2, 0.6 + r() * 0.18);
      const n = g.attributes.position.count, arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
      geos.push(g);
    }
    const merged = mergeGeometries(geos);
    geos.forEach((g) => g.dispose());
    if (merged) add(merged, M.house);
  }

  // ── Ko'chalar ───────────────────────────────────
  let roadMesh: THREE.Mesh | null = null;
  {
    const pos: number[] = [], uv: number[] = [], rc: number[] = [];
    for (const rd of data.roads) {
      const hw = rd[0] / 2;
      const tone = rd[0] >= 10 ? [0.42, 0.41, 0.4] : [0.76, 0.72, 0.64];
      for (let i = 1; i + 3 < rd.length; i += 2) {
        const x1 = rd[i], z1 = rd[i + 1], x2 = rd[i + 2], z2 = rd[i + 3];
        const len = Math.hypot(x2 - x1, z2 - z1) || 1;
        const dx = (x2 - x1) / len, dz = (z2 - z1) / len;
        const nx = -dz * hw, nz = dx * hw, ex = dx * hw * 0.5, ez = dz * hw * 0.5; // uchlar bo'g'inni yopadi
        const a = [x1 - ex + nx, z1 - ez + nz], b = [x1 - ex - nx, z1 - ez - nz], c = [x2 + ex - nx, z2 + ez - nz], d = [x2 + ex + nx, z2 + ez + nz];
        for (const p of [a, c, b, a, d, c]) { pos.push(p[0], 0.15, p[1]); uv.push(p[0], p[1]); rc.push(...tone); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
    const nrm = new Float32Array(pos.length);
    for (let i = 1; i < nrm.length; i += 3) nrm[i] = 1;
    g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    M.paving.side = THREE.DoubleSide;
    roadMesh = add(g, M.paving);
  }

  // ── Bog'lar va maysazorlar ──────────────────────
  let greenMesh: THREE.Mesh | null = null;
  if (data.green?.length) {
    const g = mergeGeometries(data.green.map((p) => new THREE.ShapeGeometry(toShape(p))));
    if (g) { g.rotateX(-Math.PI / 2); greenMesh = add(g, M.green, 0, 0.08, 0); }
  }

  // ── Hovuzlar ────────────────────────────────────
  for (const w of data.water) {
    add(extrude(toShape(w.p), 0.7), M.stone);
    let ccx = 0, ccz = 0;
    for (let i = 0; i < w.p.length; i += 2) { ccx += w.p[i]; ccz += w.p[i + 1]; }
    ccx /= w.p.length / 2; ccz /= w.p.length / 2;
    const inner: number[] = [];
    for (let i = 0; i < w.p.length; i += 2) inner.push(ccx + (w.p[i] - ccx) * 0.9, ccz + (w.p[i + 1] - ccz) * 0.9);
    const wg = new THREE.ShapeGeometry(toShape(inner));
    wg.rotateX(-Math.PI / 2);
    add(wg, M.water, 0, 0.75, 0);
  }

  // ── Daraxtlar ───────────────────────────────────
  {
    const n = data.trees.length / 3;
    const crownGeo = mergeGeometries([
      new THREE.IcosahedronGeometry(1, 1),
      new THREE.IcosahedronGeometry(0.72, 1).translate(0.55, 0.25, 0.2),
      new THREE.IcosahedronGeometry(0.66, 1).translate(-0.45, 0.35, -0.35),
    ])!;
    const crowns = new THREE.InstancedMesh(crownGeo, M.leaf, n);
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.26, 1, 6), M.wood, n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < n; i++) {
      const x = data.trees[i * 3], z = data.trees[i * 3 + 1], k = data.trees[i * 3 + 2];
      q.setFromAxisAngle(up, r() * 6.28);
      m4.compose(p.set(x, k * 1.4, z), q, s.set(k * 0.85, k * (0.75 + r() * 0.25), k * 0.85));
      crowns.setMatrixAt(i, m4);
      crowns.setColorAt(i, c.setHSL(0.22 + r() * 0.06, 0.4 + r() * 0.15, 0.2 + r() * 0.1));
      m4.compose(p.set(x, k * 0.5, z), q.identity(), s.set(1, k, 1));
      trunks.setMatrixAt(i, m4);
    }
    city.add(crowns, trunks);
  }

  // Yer
  const ground = add(new THREE.CircleGeometry(20000, 96), M.ground);
  ground.rotation.x = -Math.PI / 2;
  (M.ground.normalMap as THREE.Texture).repeat.setScalar(20000 / 40);

  city.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  ground.castShadow = false;
  if (roadMesh) roadMesh.castShadow = false;
  if (greenMesh) greenMesh.castShadow = false;

  // ── Osmon: moviy, ufqda yengil tuman ────────────
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(9000, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: { top: { value: new THREE.Color(0x3f7fc4) }, low: { value: (scene.fog as THREE.FogExp2).color } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 low; varying vec3 vP; void main(){ vec3 c = mix(low, top, pow(clamp(vP.y,0.,1.), .45)); gl_FragColor = vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    }),
  );
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  scene.add(sky);

  // ── Yorug'lik: kechki payt quyoshi ──────────────
  const TARGET = new THREE.Vector3(-20, 14, -30); // Poi Kalon maydoni
  scene.add(new THREE.HemisphereLight(0xcfe2ff, 0x8a7a62, 1.1));
  const sun = new THREE.DirectionalLight(0xffdcb2, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 4096, small ? 1024 : 4096);
  Object.assign(sun.shadow.camera, { left: -380, right: 380, top: 380, bottom: -380, near: 10, far: 1600 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.6;
  sun.target.position.set(TARGET.x, 0, TARGET.z);
  sun.position.copy(sun.target.position).addScaledVector(new THREE.Vector3(-0.75, 0.5, 0.5).normalize(), 700);
  scene.add(sun, sun.target);

  // ── Kamera: Poi Kalon atrofida sekin aylanadi ───
  const RADIUS = 330, HEIGHT = 125;
  let angle = 0.72, mx = 0, my = 0, visible = true;

  addEventListener('pointermove', (ev) => {
    mx = ev.clientX / innerWidth - 0.5;
    my = ev.clientY / innerHeight - 0.5;
  }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 55 : 38;
    // Keng ekranda matn chapda — shaharni o'ngroqqa suramiz
    if (w > 900) camera.setViewOffset(w, h, -w * 0.14, 0, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  // Ko'rinmayotganda chizmaymiz
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  let last = performance.now(), ax = 0, ay = 0;
  function frame(now: number) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (!visible) return;
    if (!reduceMotion) angle += dt * 0.02;
    ax += (mx - ax) * Math.min(1, dt * 2);
    ay += (my - ay) * Math.min(1, dt * 2);
    const a = angle + ax * 0.25;
    camera.position.set(TARGET.x + Math.sin(a) * RADIUS, HEIGHT - ay * 30, TARGET.z + Math.cos(a) * RADIUS);
    camera.lookAt(TARGET);
    sky.position.copy(camera.position);
    renderer.render(scene, camera);
    canvas.classList.add('ready');
  }
  requestAnimationFrame(frame);
}
