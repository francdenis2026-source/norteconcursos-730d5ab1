import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { TecnicaId } from "@/data/tecnicasPapel";

/**
 * Bancada 3D das técnicas do papel. Cada quadro é calculado só pelo passo em que a cena está (`at`, com fração
 * durante o movimento), então avançar, voltar ou repetir dá sempre o mesmo resultado. Só desenha quando algo muda.
 */
const W = 2.1, H = 2.9, FILM = { w: 2.56, h: 3.36 };
const STEP_MS = 2300;

export type Tag = { text: string; x: number; y: number; on: boolean };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Avanço suave de 0 a 1 enquanto `t` vai de `a` a `b`. */
const seg = (t: number, a: number, b: number) => { const v = clamp((t - a) / (b - a)); return v * v * (3 - 2 * v); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Sequência fixa: a mesma folha em toda visita. */
const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

type Look = { back?: boolean; tear?: boolean; holes?: boolean; acid?: boolean; folds?: boolean };

const TEAR = [[700, 372], [596, 384], [566, 402], [520, 398], [478, 420], [430, 424], [470, 432], [524, 416], [570, 424], [604, 404], [700, 408]] as const;
const HOLES = [[182, 250, 13], [206, 268, 9], [468, 610, 15], [492, 590, 9], [300, 742, 12], [560, 800, 10], [120, 560, 9], [392, 330, 8]] as const;

function paperTexture({ back = false, tear = false, holes = false, acid = false, folds = false }: Look) {
  const c = document.createElement("canvas");
  c.width = 700; c.height = 967;
  const g = c.getContext("2d")!, rnd = seeded(77);
  g.fillStyle = acid ? "#c08d4c" : "#e6d5ae"; g.fillRect(0, 0, 700, 967);
  const edge = g.createRadialGradient(350, 480, 250, 350, 480, 640);
  edge.addColorStop(0, "rgba(120,70,20,0)"); edge.addColorStop(1, acid ? "rgba(84,40,8,.62)" : "rgba(130,84,30,.36)");
  g.fillStyle = edge; g.fillRect(0, 0, 700, 967);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(90,58,20,${0.03 + rnd() * 0.07})`; g.fillRect(rnd() * 700, rnd() * 967, 1 + rnd() * 5, 1); }
  for (const [x, y, r] of [[560, 140, 60], [110, 830, 80]] as const) { g.strokeStyle = "rgba(120,72,24,.16)"; g.lineWidth = 7; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }
  if (!back) {
    g.fillStyle = acid ? "#2a1708" : "#1d140c"; g.textAlign = "center";
    g.font = "700 40px Georgia, 'Times New Roman', serif"; g.fillText("Termo de Abertura", 350, 118);
    g.fillRect(230, 140, 240, 2);
    g.textAlign = "left"; g.font = "italic 29px Georgia, 'Times New Roman', serif";
    ["Aos doze dias do mês de março, nesta", "Vila, abriu-se o presente livro, que há", "de servir para o registro das atas e", "termos desta repartição, contendo cem", "folhas numeradas e rubricadas por mim,", "escrivão, que o escrevi e assino.", "", "E para constar, lavrou-se este termo,", "lido e achado conforme pelos presentes,", "que com o escrivão o assinam."]
      .forEach((line, i) => g.fillText(line, 78, 212 + i * 50));
    g.strokeStyle = "#33271c"; g.lineWidth = 2.6; g.beginPath(); g.moveTo(330, 790);
    for (let i = 0; i <= 60; i++) g.lineTo(330 + i * 4.4, 790 + Math.sin(i * 0.9) * (22 - i * 0.28) - Math.cos(i * 0.37) * 9);
    g.stroke(); g.fillRect(320, 822, 280, 1.5);
    g.strokeStyle = "rgba(128,38,28,.62)"; g.lineWidth = 5; g.beginPath(); g.arc(160, 800, 54, 0, 7); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(160, 800, 42, 0, 7); g.stroke();
    g.fillStyle = "rgba(128,38,28,.62)"; g.textAlign = "center"; g.font = "700 20px Georgia, serif"; g.fillText("ARQUIVO", 160, 807);
  } else {
    // A escrita aparece de leve no verso.
    g.fillStyle = "rgba(70,48,24,.1)";
    for (let i = 0; i < 10; i++) if (i !== 6) g.fillRect(78, 196 + i * 50, 470 + rnd() * 70, 12);
  }
  if (folds) for (const y of [322, 645]) { const f = g.createLinearGradient(0, y - 9, 0, y + 9); f.addColorStop(0, "rgba(90,56,20,0)"); f.addColorStop(0.5, "rgba(90,56,20,.34)"); f.addColorStop(1, "rgba(255,250,230,.2)"); g.fillStyle = f; g.fillRect(0, y - 9, 700, 18); }
  g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000";
  if (tear) { g.beginPath(); TEAR.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); g.beginPath(); g.moveTo(0, 890); g.lineTo(34, 902); g.lineTo(52, 938); g.lineTo(88, 967); g.lineTo(0, 967); g.fill(); }
  if (holes) for (const [x, y, r] of HOLES) { g.beginPath(); for (let a = 0; a < 7; a += 0.6) g.lineTo(x + Math.cos(a) * r * (0.75 + rnd() * 0.5), y + Math.sin(a) * r * (0.75 + rnd() * 0.5)); g.fill(); }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
  return texture;
}

/** Fibras compridas e claras: papel fino de reforço. */
function fibreTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d")!, rnd = seeded(31);
  g.fillStyle = "#f7f1e2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const x = rnd() * 512, y = rnd() * 512, a = rnd() * 7, l = 20 + rnd() * 60;
    g.strokeStyle = i % 2 ? "rgba(255,255,255,.75)" : "rgba(150,122,74,.28)"; g.lineWidth = 0.6 + rnd();
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 8, y + Math.sin(a) * l * 0.5 - 8, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

type Point = readonly [x: number, y: number, z: number];

/** Folha que se deforma: guarda a posição plana e recalcula a partir dela. */
function sheet(w: number, h: number, materials: THREE.Material[]) {
  const geometry = new THREE.PlaneGeometry(w, h, 44, 60).rotateX(-Math.PI / 2);
  const flat = Float32Array.from(geometry.attributes["position"]!.array);
  const group = new THREE.Group();
  for (const material of materials) { const mesh = new THREE.Mesh(geometry, material); mesh.castShadow = !material.transparent; mesh.receiveShadow = true; group.add(mesh); }
  const shape = (at: (x: number, z: number) => Point) => {
    const position = geometry.attributes["position"] as THREE.BufferAttribute;
    for (let i = 0; i < position.count; i++) position.setXYZ(i, ...at(flat[i * 3]!, flat[i * 3 + 2]!));
    position.needsUpdate = true; geometry.computeVertexNormals();
  };
  return { group, shape };
}

/** Curva constante a partir de `d` = 0: [avanço, altura]. */
const curl = (d: number, c: number): [number, number] => (d <= 0 || c < 0.002 ? [d, 0] : [Math.sin(c * d) / c, (1 - Math.cos(c * d)) / c]);
const wave = (x: number, z: number, k: number) => k * (0.05 * Math.sin(x * 2.6 + z * 1.4) + 0.035 * Math.cos(z * 3.1 - x) + 0.06 * Math.max(0, x - 0.55) * (1 + Math.sin(z * 2.2)));

export function createPaperScene(canvas: HTMLCanvasElement, onFrame: (tags: Tag[], at: number) => void, onArrive: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  const pmrem = new THREE.PMREMGenerator(renderer), environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose(); scene.environment = environment; scene.environmentIntensity = 0.42;
  const sun = new THREE.DirectionalLight(0xfff2dc, 1.55);
  sun.position.set(-3, 6, -2.4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 14 });
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(24, 24).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.3 }));
  ground.receiveShadow = true; scene.add(ground);

  const textures = new Map<string, THREE.Texture>();
  const texture = (name: string, make: () => THREE.Texture) => { const old = textures.get(name); if (old) return old; const made = make(); textures.set(name, made); return made; };
  const front = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.FrontSide, alphaTest: 0.5 });
  const back = new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.BackSide, alphaTest: 0.5 });
  const doc = sheet(W, H, [front, back]);
  // Conjunto que levanta e vira junto: a folha e o que está preso a ela.
  const stack = new THREE.Group(); stack.add(doc.group); scene.add(stack);

  const filmMaterial = new THREE.MeshPhysicalMaterial({ color: 0xbfe0f2, transparent: true, opacity: 0.24, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.7 });
  const rimMaterial = new THREE.LineBasicMaterial({ color: 0x4f9ac4, transparent: true, opacity: 0.95 });
  const film = () => {
    const s = sheet(FILM.w, FILM.h, [filmMaterial]);
    const n = 30, points = new Float32Array(n * 4 * 3), line = new THREE.LineLoop(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(points, 3)), rimMaterial);
    line.frustumCulled = false; s.group.add(line);
    return { group: s.group, shape: (at: (x: number, z: number) => Point) => {
      s.shape(at);
      const a = FILM.w / 2, b = FILM.h / 2;
      for (let i = 0; i < n * 4; i++) { const k = (i % n) / n, side = Math.floor(i / n); points.set(at(...([[mix(-a, a, k), -b], [a, mix(-b, b, k)], [mix(a, -a, k), b], [-a, mix(b, -b, k)]] as [number, number][])[side]!), i * 3); }
      line.geometry.attributes["position"]!.needsUpdate = true;
    } };
  };
  const filmLow = film(), filmTop = film(); stack.add(filmLow.group, filmTop.group);
  const sealMaterial = new THREE.MeshStandardMaterial({ color: 0x2f83b5, roughness: 0.35, transparent: true, opacity: 0.85 });
  const seals = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.012, 1), sealMaterial); stack.add(m); return m; });
  const tool = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.42, 6, 14), new THREE.MeshStandardMaterial({ color: 0x23323c, roughness: 0.4 })); tool.castShadow = true; scene.add(tool);

  const glueMaterial = new THREE.MeshPhysicalMaterial({ color: 0xffd27a, transparent: true, opacity: 0.42, roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  const glue = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, H - 0.02).rotateX(-Math.PI / 2).translate(0.5, 0, 0), glueMaterial); stack.add(m); return m; });
  const brush = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x9b6a3a, roughness: 0.55 }), hair = new THREE.MeshStandardMaterial({ color: 0xf0e2c4, roughness: 0.95 });
  const handle = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 1, 6, 14), wood); handle.position.y = 0.95;
  const ferrule = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.62), new THREE.MeshStandardMaterial({ color: 0xc8cdd2, metalness: 0.9, roughness: 0.3 })); ferrule.position.y = 0.38;
  const tuft = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.32, 0.58), hair); tuft.position.y = 0.16;
  brush.add(handle, ferrule, tuft); brush.traverse((o) => { o.castShadow = true; }); scene.add(brush);

  const tissue = () => new THREE.MeshStandardMaterial({ map: texture("fibra", fibreTexture), roughness: 1, transparent: true, opacity: 0.82, side: THREE.DoubleSide });
  const lowTissue = tissue(), topTissue = tissue();
  const thinLow = sheet(W + 0.16, H + 0.16, [lowTissue]), thinTop = sheet(W + 0.16, H + 0.16, [topTissue]);
  for (const s of [thinLow, thinTop]) s.group.children.forEach((m) => { m.castShadow = true; });
  stack.add(thinLow.group, thinTop.group);

  const blotMaterial = new THREE.MeshStandardMaterial({ color: 0xe9ecec, roughness: 1 });
  const slab = (w: number, y: number, d: number, m: THREE.Material) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, y, d), m); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); return mesh; };
  const blotLow = slab(2.5, 0.05, 3.3, blotMaterial), blotTop = slab(2.5, 0.05, 3.3, blotMaterial);
  const press = new THREE.Group();
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 3.4), wood); board.position.y = 0.07;
  const iron = new THREE.MeshStandardMaterial({ color: 0x39424a, metalness: 0.75, roughness: 0.42 });
  const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.56, 0.44, 40), iron); weight.position.y = 0.36;
  const knob = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.045, 12, 30), iron); knob.position.y = 0.72;
  press.add(board, weight, knob); press.traverse((o) => { o.castShadow = o.receiveShadow = true; }); scene.add(press);

  const DROPS = 150, dropSeeds = (() => { const r = seeded(9); return Array.from({ length: DROPS }, () => [r() * 2.5 - 1.25, r(), r() * 3.2 - 1.6] as const); })();
  const dropMaterial = new THREE.MeshPhysicalMaterial({ color: 0x9fd3ef, transparent: true, opacity: 0.8, roughness: 0.05 });
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 8, 6), dropMaterial, DROPS); drops.frustumCulled = false; scene.add(drops);

  const box = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.95, 3.5), new THREE.MeshPhysicalMaterial({ color: 0xcfe8ee, transparent: true, opacity: 0.17, roughness: 0.04, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }));
  const boxEdges = new THREE.LineSegments(new THREE.EdgesGeometry(glass.geometry), new THREE.LineBasicMaterial({ color: 0x3e7f93 }));
  box.add(glass, boxEdges); scene.add(box);

  const shell = new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 0.45 });
  const bugs = [[-0.62, -0.72, 0.6], [0.38, 0.42, 2.4], [-0.12, 0.8, 4], [0.66, 0.98, 5.2], [-0.72, 0.24, 1.6], [0.2, -0.5, 3.1]].map(([x, z, a]) => {
    const bug = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.075, 18, 12), shell); body.scale.set(1.5, 0.62, 0.95);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.042, 14, 10), shell); head.position.x = 0.12;
    bug.add(body, head);
    const legs: number[] = [];
    for (const s of [-1, 1]) { for (const dx of [-0.05, 0.01, 0.07]) legs.push(dx, 0, s * 0.05, dx * 1.7, -0.045, s * 0.15); legs.push(0.14, 0.01, s * 0.015, 0.25, 0.04, s * 0.07); }
    bug.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(legs, 3)), new THREE.LineBasicMaterial({ color: 0x2c1c11 })));
    bug.children.forEach((o) => { o.castShadow = true; }); scene.add(bug);
    return { bug, x: x!, z: z!, a: a! };
  });

  const matrix = new THREE.Matrix4(), v = new THREE.Vector3();
  let technique: TecnicaId = "encapsulacao", at = 0, target = 0, speed = 1, raf = 0, last = 0, turn = 0, lift = 0, width = 1, height = 1, dead = false;

  const flat = (y: number) => (x: number, z: number): Point => [x, y, z];
  const putPress = (t: number, a: number, b: number, c: number, d: number, y: number) => { const down = seg(t, a, b), up = seg(t, c, d); press.visible = t > a && t < d; press.position.set(0, y + (1 - down + up) * 2.3, 0); return down * (1 - up); };
  /** Chuva fina entre `a` e `b`. */
  const rain = (t: number, a: number, b: number, color: number) => {
    drops.visible = t > a && t < b; if (!drops.visible) return;
    dropMaterial.color.setHex(color); const k = (t - a) / (b - a);
    dropSeeds.forEach(([x, s, z], i) => { const p = k * 2.1 - s; drops.setMatrixAt(i, p < 0 || p > 1 ? matrix.makeScale(0, 0, 0) : matrix.makeTranslation(x, 1.7 * (1 - p) + 0.08, z)); });
    drops.instanceMatrix.needsUpdate = true;
  };

  /** Monta a cena inteira para o instante `t` da técnica. Devolve as etiquetas e a altura preferida da câmera. */
  function pose(t: number): { tags: [string, number, number, number, boolean][]; low: number } {
    for (const o of [filmLow.group, filmTop.group, ...seals, tool, ...glue, brush, thinLow.group, thinTop.group, blotLow, blotTop, press, drops, box, ...bugs.map((b) => b.bug)]) o.visible = false;
    // Sem isto, uma posição deixada por outra técnica (ex.: o deslize da laminação) sobrevive
    // à troca de aba: a folha de reforço reaparece fora do lugar na próxima técnica que a usa.
    for (const g of [filmLow.group, filmTop.group, thinLow.group, thinTop.group]) g.position.set(0, 0, 0);
    stack.position.set(0, 0.03, 0); stack.rotation.set(0, 0, 0); doc.group.position.set(0, 0, 0);
    const look: Look = { tear: technique !== "planificacao" && technique !== "desinfestacao", holes: technique === "desinfestacao", acid: technique === "desacidificacao", folds: technique === "planificacao" };
    const key = JSON.stringify(look), face = texture(key, () => paperTexture(look)), verso = texture("v" + key, () => paperTexture({ ...look, back: true }));
    if (front.map !== face) { front.map = face; back.map = verso; front.needsUpdate = back.needsUpdate = true; }

    if (technique === "encapsulacao") {
      const under = seg(t, 0.05, 0.6), rest = seg(t, 0.6, 1), cover = seg(t, 1.05, 1.95), seal = clamp((t - 2.05) / 0.9), show = seg(t, 3.05, 3.55), turnOver = seg(t, 3.3, 3.95);
      doc.group.position.y = 0.012 + Math.sin(Math.min(under * 0.5 + rest * 0.5, 1) * Math.PI) * 0.42;
      doc.shape((x, z) => [x, wave(x, z, 0.8 * (1 - cover * 0.85)) + 0.03 * (1 - cover), z]);
      filmLow.group.visible = t > 0.05; filmLow.group.position.x = (1 - under) * 3.6; filmLow.shape(flat(0));
      filmTop.group.visible = t > 1.02;
      const c = (1 - cover) * 0.55;
      filmTop.shape((x, z) => { const [dx, y] = curl(x + FILM.w / 2, c); return [dx - FILM.w / 2, y + 0.05 + (1 - seg(t, 1.05, 1.5)) * 0.7, z]; });
      const a = FILM.w / 2 - 0.05, b = FILM.h / 2 - 0.05, total = 4 * (a + b);
      let run = seal * total;
      const sides: [number, number, number, number][] = [[-a, -b, 1, 0], [a, -b, 0, 1], [a, b, -1, 0], [-a, b, 0, -1]];
      sides.forEach(([x, z, dx, dz], i) => {
        const full = dx ? 2 * a : 2 * b, l = Math.min(full, Math.max(0, run)), m = seals[i]!; run -= full; m.visible = l > 0.01;
        m.scale.set(dx ? l : 0.07, 1, dz ? l : 0.07); m.position.set(x + (dx * l) / 2, 0.028, z + (dz * l) / 2);
        if (l > 0 && l < full && seal < 1) { tool.visible = true; tool.position.set(x + dx * l, 0.36, z + dz * l); tool.rotation.set(0.35, 0, -0.35); }
      });
      stack.position.set(0, 0.03 + show * 0.75, show * 0.5); stack.rotation.set(show * 0.4, 0, Math.sin(turnOver * Math.PI) * 0.75);
      const e = FILM.w / 2;
      return { low: show * 0.12, tags: [["Poliéster", e - 0.1, 0.03, -0.9, t > 0.7], ["Selo na borda", e - 0.05, 0.05, 1.2, t > 2.4], ["Folha solta", 0.7, 0.05, 0.2, t > 1.9]] };
    }

    if (technique === "velatura") {
      const flip = seg(t, 0.05, 0.95), paste = clamp((t - 1.05) / 0.85), roll = seg(t, 2.05, 2.95), home = seg(t, 3.1, 3.95), firm = seg(t, 2.6, 3);
      doc.shape((x, z) => [x, wave(x, z, 1.7 * (1 - flip * 0.75) * (1 - firm)), z]);
      stack.rotation.z = Math.PI * (flip + home); stack.position.y = 0.05 + (Math.sin(flip * Math.PI) + Math.sin(home * Math.PI)) * 1.15;
      const g = glue[0]!; g.visible = paste > 0.01; g.scale.x = -Math.max(0.01, paste) * (W - 0.02); g.position.set(W / 2 - 0.01, -0.04 * (1 - firm) - 0.006, 0);
      brush.visible = t > 1.02 && t < 2; brush.position.set(-W / 2 + paste * W, 0.08 + seg(t, 1.9, 2) * 1.2 + (1 - seg(t, 1.02, 1.08)) * 1.2, Math.sin(paste * 34) * 1.1); brush.rotation.z = -0.3;
      thinLow.group.visible = t > 2.02; lowTissue.opacity = 0.9;
      // Desenrola sobre o verso: a parte ainda não estendida fica em rolo. A folha está virada, então o alto é y negativo.
      const half = (W + 0.16) / 2, front0 = half - roll * (2 * half);
      thinLow.shape((x, z) => { const d = front0 - x; if (d <= 0) return [x, -0.016 - 0.03 * (1 - firm), z]; const r = 0.15 + d * 0.022, a = d / r; return [front0 - r * Math.sin(a), -0.016 - r * (1 - Math.cos(a)), z]; });
      return { low: 0, tags: home < 0.5
        ? [["Verso da folha", -0.4, -0.02, -1, t > 0.9 && t < 2.1], ["Adesivo", 0.35, -0.02, 0.9, t > 1.5 && t < 2.4], ["Reforço", 0.55, -0.03, 0.3, t > 2.6]]
        : [["Escrita livre", -0.3, 0.02, -1, t > 3.9], ["Reforço por trás do rasgo", 0.72, 0.02, -0.25, t > 3.9]] };
    }

    if (technique === "laminacao") {
      const low = seg(t, 0.05, 0.95), top = seg(t, 1.05, 1.95), hold = putPress(t, 2.05, 2.7, 3.05, 3.6, 0.1), join = seg(t, 2.35, 2.72), show = seg(t, 3.5, 4);
      const gap = (1 - join) * 0.42;
      doc.group.position.y = 0.012 + low * gap; doc.shape((x, z) => [x, wave(x, z, 1.5 * (1 - join)), z]);
      const place = (s: typeof thinLow, k: number, y: number, side: number, material: THREE.MeshStandardMaterial) => { s.group.visible = k > 0.01; s.group.position.set((1 - k) * 3.4 * side, y, 0); s.shape((x, z) => [x, wave(x, z, 0.35 * (1 - join)), z]); material.opacity = 0.86; };
      place(thinLow, low, 0, 1, lowTissue); place(thinTop, top, 0.024 + 2 * gap, -1, topTissue); topTissue.opacity = mix(0.86, 0.42, join);
      glue.forEach((g, i) => { const k = i ? top : low; g.visible = k > 0.4; g.scale.x = W - 0.02; g.position.set(-W / 2 + 0.01 + (1 - k) * 3.4 * (i ? -1 : 1), i ? 0.02 + 2 * gap - 0.05 * (1 - join) : 0.006 + 0.05 * (1 - join), 0); });
      stack.position.y = 0.03 + show * 0.6; stack.rotation.x = show * 0.3;
      const clear = hold < 0.3;
      return { low: Math.min(low, 1 - join) * 0.36, tags: [["Papel fino", -0.5, 0.03 + 2 * gap, -1.1, t > 1.9 && t < 3 && clear], ["Documento", -0.75, 0.02 + gap, 1.25, t > 0.9 && t < 3 && clear], ["Papel fino e adesivo", 0.55, 0, 1.45, t > 0.9 && t < 3 && clear], ["Papel fino por cima", 0.3, 0.03, 1.1, t > 3.9], ["Tudo colado", -0.4, 0.03, -0.9, t > 3.9]] };
    }

    if (technique === "planificacao") {
      const damp = seg(t, 0.15, 0.95), slip = seg(t, 1.02, 1.3), down = putPress(t, 1.35, 1.9, 2.1, 2.6, 0.14), flatten = seg(t, 1.6, 1.9), away = seg(t, 2.35, 2.9);
      const c = mix(mix(2.7, 0.75, damp), 0.001, flatten), start = mix(0.35, 0.7, damp), rough = mix(1, 0.55, damp) * (1 - flatten);
      doc.shape((x, z) => { const s = Math.sign(z), [d, y] = curl(Math.abs(z) - start, c); return [x, y + rough * 0.03 * Math.sin(x * 9 + z * 5) * Math.cos(z * 7), Math.abs(z) > start ? s * (start + d) : z]; });
      rain(t, 0.05, 1, 0xa9d8f0);
      blotLow.visible = slip > 0 && away < 1; blotLow.position.set((1 - slip + away) * 4, 0.02, 0); stack.position.y = 0.05 + slip * 0.02 * (1 - away) + Math.sin(slip * Math.PI) * 0.35 + Math.sin(away * Math.PI) * 0.3;
      blotTop.visible = t > 1.25 && t < 2.6; blotTop.position.set(0, 0.11 + (1 - seg(t, 1.35, 1.85) + seg(t, 2.12, 2.6)) * 2.3, 0);
      return { low: down * 0.1, tags: [["Pontas enroladas", 0.6, 0.35, 1.05, t < 0.3], ["Umidade controlada", 0.5, 0.9, -0.4, t > 0.3 && t < 0.95], ["Mata-borrão", 1.15, 0.05, 1.3, t > 1.9 && t < 2.1], ["Prancha e peso", 0.5, 0.5, 0.1, t > 1.9 && t < 2.1], ["Marca da dobra", 0.7, 0.02, -0.48, t > 2.9]] };
    }

    if (technique === "desacidificacao") {
      const wet = seg(t, 0.3, 0.9) * (1 - seg(t, 1.2, 1.9));
      doc.shape((x, z) => [x, wave(x, z, 0.9), z]); rain(t, 0.05, 1.15, 0xbfe9d8);
      front.roughness = 0.92 - wet * 0.55; back.roughness = front.roughness;
      return { low: 0, tags: [["Escuro e quebradiço", 0.4, 0.05, -1.1, t < 0.2], ["Produto alcalino", 0.5, 0.95, -0.4, t > 0.3 && t < 1.1], ["A cor não volta", -0.35, 0.05, -1.05, t > 2.9], ["O rasgo continua", 0.7, 0.05, -0.25, t > 2.9]] };
    }

    const cover = seg(t, 0.35, 0.95), stop = seg(t, 1.1, 1.75), open = seg(t, 2.05, 2.45), sweep = seg(t, 2.4, 2.95);
    doc.shape((x, z) => [x, wave(x, z, 0.35), z]);
    box.visible = t > 0.3 && t < 2.5; box.position.y = 0.48 + (1 - cover + open) * 2.4;
    const crawl = Math.min(t, 1.15) * 5;
    for (const { bug, x, z, a } of bugs) {
      const heading = a + Math.sin(crawl * 1.3 + a) * 0.7, bx = x + Math.sin(crawl * 0.8 + a) * 0.2, bz = z + Math.cos(crawl * 0.7 + a * 2) * 0.2;
      const pushed = clamp(sweep * 3.4 - 0.2 - (bx + 1.05)) * 2.6;
      bug.visible = pushed < 2.5; bug.position.set(bx + pushed, 0.1 + wave(bx, bz, 0.35) + stop * 0.02, bz); bug.rotation.set(stop * Math.PI, -heading, 0);
    }
    brush.visible = t > 2.4 && t < 3; brush.position.set(-1.3 + sweep * 3.2, 0.1 + (1 - seg(t, 2.4, 2.5) + seg(t, 2.9, 3)) * 1.2, Math.sin(sweep * 16) * 0.9); brush.rotation.z = -0.35;
    return { low: cover * (1 - open) * 0.1, tags: [["Insetos ativos", bugs[1]!.bug.position.x, 0.12, bugs[1]!.bug.position.z, t < 0.6], ["Área isolada", 1.35, 0.9, 0.6, t > 0.9 && t < 1.5], ["Atividade cessou", bugs[1]!.bug.position.x, 0.12, bugs[1]!.bug.position.z, t > 1.75 && t < 2.1], ["Os furos ficam", -0.5, 0.03, -0.72, t > 2.95]] };
  }

  function draw() {
    front.roughness = 0.92; back.roughness = 0.95;
    const { tags, low } = pose(at);
    const el = clamp((0.98 - low * 1.5 + lift) / 1.5) * 1.5, aspect = width / height, reach = Math.max(8.6, 6.9 / Math.min(1, aspect * 0.86));
    camera.aspect = aspect; camera.updateProjectionMatrix();
    camera.position.set(Math.sin(turn + 0.3) * Math.cos(el) * reach, Math.sin(el) * reach, Math.cos(turn + 0.3) * Math.cos(el) * reach); camera.lookAt(0, 0.12, 0.05);
    renderer.render(scene, camera);
    onFrame(tags.map(([text, x, y, z, on]) => {
      const inStack = technique === "encapsulacao" || technique === "velatura" || technique === "laminacao";
      v.set(x, y, z); if (inStack) stack.localToWorld(v); v.project(camera);
      return { text, on, x: (v.x + 1) * width / 2, y: (1 - v.y) * height / 2 };
    }), at);
  }
  function frame(now: number) {
    raf = 0; if (dead) return;
    const dt = Math.min(50, now - last || 16); last = now;
    const moving = at !== target;
    if (moving) { const d = (dt / STEP_MS) * speed; at = Math.abs(target - at) <= d ? target : at + Math.sign(target - at) * d; }
    draw();
    if (at !== target) raf = requestAnimationFrame(frame); else if (moving) onArrive();
  }
  const ask = () => { if (!raf && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  return {
    set(id: TecnicaId) { technique = id; at = target = 0; turn = lift = 0; ask(); },
    /** Vai ao passo. Longe, acelera para chegar no tempo de um passo e meio. */
    to(step: number, instant = false) { target = step; speed = Math.max(1, Math.abs(step - at) / 1.5); if (instant) at = step; ask(); },
    resize(w: number, h: number) { width = Math.max(1, w); height = Math.max(1, h); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(width, height, false); ask(); },
    /** Gira a vista, em radianos. */
    orbit(dx: number, dy: number) { turn = Math.max(-1.4, Math.min(1.4, turn + dx)); lift = Math.max(-0.75, Math.min(0.5, lift + dy)); ask(); },
    dispose() {
      dead = true; cancelAnimationFrame(raf);
      scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); for (const x of [m.material ?? []].flat()) x.dispose(); });
      textures.forEach((x) => x.dispose()); environment.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
export type PaperScene = ReturnType<typeof createPaperScene>;
