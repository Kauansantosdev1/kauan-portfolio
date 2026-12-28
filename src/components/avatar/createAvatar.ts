import * as THREE from "three";

/** Cores do boneco: mude aqui para trocar pele, cabelo ou roupa. */
const COLORS = {
  skin: "#c78360",
  mouth: "#6b332b",
  lip: "#b8705c",
  hair: "#1a1618",
  eye: "#0b0a0c",
  shirt: "#1b212b",
  piping: "#f3f5f7",
  gold: "#e6ad3a",
  frame: "#111114",
};

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Cabeça de "bloco arredondado": entre uma esfera (2) e um cubo (∞). */
const HEAD = { x: 0.75, y: 1, z: 0.76, n: 2.8 };
const taper = (y: number) => 1 - 0.09 * smoothstep(-y, 0.1, 0.95) - 0.02 * smoothstep(y, 0.4, 0.9);

function squircle(d: THREE.Vector3, n: number) {
  return Math.pow(Math.abs(d.x) ** n + Math.abs(d.y) ** n + Math.abs(d.z) ** n, -1 / n);
}

function headPoint(direction: THREE.Vector3, offset = 0) {
  const d = direction.clone().normalize();
  const k = squircle(d, HEAD.n);
  const y = d.y * k * HEAD.y;
  return V(d.x * k * HEAD.x * taper(y), y, d.z * k * HEAD.z).addScaledVector(d, offset);
}

/** Ponto na frente do rosto a partir de x e y. */
function facePoint(x: number, y: number, offset = 0) {
  const rest = 1 - Math.abs(x / (HEAD.x * taper(y))) ** HEAD.n - Math.abs(y / HEAD.y) ** HEAD.n;
  return V(x, y, HEAD.z * Math.max(0, rest) ** (1 / HEAD.n) + offset);
}

type Sweep = {
  points: THREE.Vector3[];
  width: (t: number) => number;
  /** Espessura; se faltar, a seção é redonda. */
  height?: (t: number) => number;
  /** "Para cima" da seção, em cada ponto. */
  normal?: (p: THREE.Vector3) => THREE.Vector3;
  segments?: number;
  sides?: number;
};

/** Varre uma seção oval ao longo de uma curva: mechas, cordões, armação dos óculos. */
function sweep({ points, width, height = width, normal = () => V(0, 0, 1), segments = 32, sides = 14 }: Sweep) {
  const curve = new THREE.CatmullRomCurve3(points);
  const position: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const center = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = tangent.clone().cross(normal(center)).normalize();
    const up = side.clone().cross(tangent).normalize();
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const p = center.clone().addScaledVector(side, Math.cos(a) * width(t)).addScaledVector(up, Math.sin(a) * height(t));
      position.push(p.x, p.y, p.z);
      if (i < segments) {
        const a0 = i * sides + j;
        const b0 = i * sides + ((j + 1) % sides);
        index.push(a0, a0 + sides, b0, b0, a0 + sides, b0 + sides);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** Bloco macio, com deformação opcional. */
function softBox(w: number, h: number, d: number, n: number, shape?: (p: THREE.Vector3) => void) {
  const geometry = new THREE.SphereGeometry(1, 64, 48);
  const pos = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    v.multiplyScalar(squircle(v, n)).multiply(V(w, h, d));
    shape?.(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const vinyl = (color: string, roughness = 0.55) =>
  new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.12, clearcoatRoughness: 0.6 });

function createHair() {
  const group = new THREE.Group();
  const material = new THREE.MeshPhysicalMaterial({ color: COLORS.hair, roughness: 0.46, clearcoat: 0.25, clearcoatRoughness: 0.5 });

  // Base: uma malha que começa exatamente na linha do cabelo, para o contorno ficar limpo.
  const stops = [[0, 0.7], [0.5, 0.66], [0.8, 0.42], [0.98, 0.1], [1.22, 0.02], [1.42, 0.2], [1.85, 0.16], [2.15, -0.28], [Math.PI, -0.42]];
  const line = (angle: number) => {
    const i = Math.max(1, stops.findIndex(([a]) => angle <= a));
    const [a0, y0] = stops[i - 1];
    const [a1, y1] = stops[i];
    return lerp(y0, y1, smoothstep(angle, a0, a1));
  };
  const cap = new THREE.PlaneGeometry(1, 1, 180, 48);
  const pos = cap.attributes.position;
  const uv = cap.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const a = (uv.getX(i) - 0.5) * Math.PI * 2;
    const t = uv.getY(i);
    const polar = lerp(Math.asin(line(Math.abs(a))), Math.PI / 2, t);
    const d = V(Math.sin(a) * Math.cos(polar), Math.sin(polar), Math.cos(a) * Math.cos(polar));
    const p = headPoint(d, -0.03 + 0.09 * smoothstep(t, 0, 0.07) + 0.03 * smoothstep(d.y, 0.3, 0.8));
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  cap.computeVertexNormals();
  const capMaterial = material.clone();
  capMaterial.side = THREE.DoubleSide;
  group.add(new THREE.Mesh(cap, capMaterial));

  /** Mecha: pontos em direções da cabeça, com altura acima da superfície. */
  const lock = (path: [number, number, number, number][], width: number, height: number) => {
    const points = path.map(([x, y, z, lift]) => headPoint(V(x, y, z), lift));
    const profile = (t: number) => Math.pow(Math.sin(Math.PI * clamp(0.1 + t * 0.89, 0, 1)), 0.62);
    group.add(
      new THREE.Mesh(
        sweep({
          points,
          width: (t) => 0.004 + width * profile(t),
          height: (t) => 0.004 + height * profile(t),
          normal: (p) => p.clone().multiply(V(1, 0.8, 1)).normalize(),
          segments: 44,
          sides: 18,
        }),
        material,
      ),
    );
  };

  // Repartido quase no meio: o volume sobe da risca e cai em ondas para os dois lados.
  const part = 0.1;
  const rows = 7;
  for (const s of [-1, 1]) {
    for (let i = 0; i < rows; i++) {
      const f = i / (rows - 1); // 0 = atrás, 1 = frente
      const z = lerp(-0.8, 0.72, f);
      const wave = Math.sin(i * 2.1 + s) * 0.022;
      const drop = f > 0.85 ? 0.12 : f > 0.5 ? 0.06 : 0;
      lock(
        [
          [part - s * 0.03, 1, z, 0.06],
          [part + s * 0.2, 1, z * 1.02, 0.15 + f * 0.05 + wave],
          [part + s * 0.48, 0.86, z * 1.04, 0.18 + f * 0.04],
          [s * 0.84, 0.6, z * 0.98, 0.15 + wave],
          [s * 0.98, 0.34 - drop, z * 0.86, 0.13 - wave],
          [s * 0.99, 0.12 - drop, z * 0.74, 0.05 + f * 0.05],
        ],
        0.17,
        0.085,
      );
    }
    // Mecha da frente, que contorna a testa.
    lock([[part, 0.84, 0.72, 0.05], [part + s * 0.18, 0.82, 0.8, 0.13], [s * 0.5, 0.68, 0.78, 0.13], [s * 0.74, 0.42, 0.72, 0.1], [s * 0.88, 0.16, 0.62, 0.05]], 0.1, 0.07);
  }
  // Fios soltos na testa.
  const strand = (points: [number, number, number][]) =>
    group.add(new THREE.Mesh(sweep({ points: points.map(([x, y, o]) => facePoint(x, y, o)), width: (t) => 0.004 + 0.016 * (1 - t) }), material));
  strand([[-0.12, 0.76, 0.07], [-0.13, 0.68, 0.06], [-0.18, 0.59, 0.03], [-0.25, 0.55, 0.015]]);
  strand([[0.06, 0.76, 0.07], [0.05, 0.66, 0.06], [0.09, 0.58, 0.03], [0.17, 0.57, 0.02], [0.2, 0.62, 0.02]]);
  return group;
}

function createGlasses() {
  const group = new THREE.Group();
  const frame = new THREE.MeshPhysicalMaterial({ color: COLORS.frame, roughness: 0.28, clearcoat: 0.8 });
  const wire = new THREE.MeshStandardMaterial({ color: "#5d6168", roughness: 0.35, metalness: 0.8 });
  const z = (x: number) => 0.9 - Math.pow(Math.abs(x), 2) * 0.16;
  const add = (points: THREE.Vector3[], r: (t: number) => number, material: THREE.Material) =>
    group.add(new THREE.Mesh(sweep({ points, width: r, segments: 48, sides: 12 }), material));

  for (const s of [-1, 1]) {
    const p = (x: number, y: number) => V(s * x, y, z(x));
    add([p(0.085, 0.09), p(0.115, 0.15), p(0.3, 0.175), p(0.5, 0.175), p(0.58, 0.155), p(0.585, 0.08)], (t) => 0.016 + 0.012 * Math.sin(Math.PI * t), frame);
    add([p(0.085, 0.09), p(0.11, -0.07), p(0.17, -0.135), p(0.35, -0.145), p(0.52, -0.13), p(0.565, -0.06), p(0.585, 0.08)], () => 0.0075, wire);
    const temple = [p(0.575, 0.13), V(s * 0.71, 0.13, 0.72), V(s * 0.8, 0.12, 0.42), V(s * 0.82, 0.08, 0)];
    group.add(new THREE.Mesh(sweep({ points: temple, width: () => 0.022, normal: () => V(0, 1, 0) }), frame));
  }
  add([V(-0.095, 0.115, 0.9), V(0, 0.135, 0.925), V(0.095, 0.115, 0.9)], () => 0.017, frame);
  return group;
}

function createHead() {
  const head = new THREE.Group();
  const skin = vinyl(COLORS.skin, 0.5);
  const skull = new THREE.SphereGeometry(1, 128, 96);
  const pos = skull.attributes.position;
  const d = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const p = headPoint(d.fromBufferAttribute(pos, i));
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  skull.computeVertexNormals();
  head.add(new THREE.Mesh(skull, skin));

  // Nariz em gota, simples.
  const nose = new THREE.Mesh(
    softBox(0.1, 0.13, 0.12, 2.2, (p) => {
      const t = (p.y + 0.13) / 0.26;
      p.x *= lerp(1.12, 0.5, t);
      p.z *= lerp(1.15, 0.45, t);
    }),
    skin,
  );
  nose.position.copy(facePoint(0, -0.17, 0.015));
  head.add(nose);

  const black = new THREE.MeshPhysicalMaterial({ color: COLORS.eye, roughness: 0.12, clearcoat: 1 });
  const hair = vinyl(COLORS.hair, 0.6);
  const glint = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  const sphere = new THREE.SphereGeometry(1, 40, 32);
  const eyes: THREE.Group[] = [];

  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(softBox(0.1, 0.2, 0.13, 2.3), skin);
    ear.position.set(s * 0.8, -0.08, 0);
    ear.rotation.y = s * -0.3;
    head.add(ear);

    const eye = new THREE.Group();
    eye.position.copy(facePoint(s * 0.32, 0.01, -0.012));
    eye.rotation.y = s * 0.12;
    const ball = new THREE.Mesh(sphere, black);
    ball.scale.set(0.072, 0.1, 0.04);
    const spark = new THREE.Mesh(sphere, glint);
    spark.scale.set(0.02, 0.026, 0.01);
    spark.position.set(0.024, 0.042, 0.034);
    eye.add(ball, spark);
    head.add(eye);
    eyes.push(eye);

    // Sobrancelhas retas e cheias, acima da armação.
    const brow = [0.17, 0.3, 0.44, 0.54].map((x, i) => facePoint(s * x, [0.275, 0.315, 0.325, 0.28][i], 0.008));
    head.add(new THREE.Mesh(sweep({ points: brow, width: (t) => 0.004 + 0.036 * Math.sin(Math.PI * clamp(t, 0, 1)) ** 0.42, height: (t) => 0.003 + 0.015 * Math.sin(Math.PI * clamp(t, 0, 1)) ** 0.42 }), hair));
  }

  // Meio sorriso, puxado para um lado.
  const smile = [-0.17, -0.09, 0, 0.1, 0.19].map((x, i) => facePoint(x, [-0.475, -0.5, -0.506, -0.492, -0.455][i], 0.001));
  head.add(new THREE.Mesh(sweep({ points: smile, width: (t) => 0.005 + 0.013 * Math.sin(Math.PI * t) ** 0.4, height: () => 0.012 }), vinyl(COLORS.mouth, 0.5)));

  const lip = new THREE.Mesh(softBox(0.095, 0.026, 0.02, 2.2), vinyl(COLORS.lip, 0.45));
  lip.position.copy(facePoint(0.005, -0.548, 0));
  head.add(lip);

  head.add(createHair(), createGlasses());
  return { head, eyes, skin };
}

function createArm(parent: THREE.Group, side: number, fabric: THREE.Material, skin: THREE.Material) {
  const shoulder = V(side * 0.66, -1.46, 0);
  const segment = (r0: number, r1: number) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, 1, 40), fabric);
  const ball = (r: number) => new THREE.Mesh(new THREE.SphereGeometry(r, 40, 32), fabric);
  const upper = segment(0.27, 0.23);
  const lower = segment(0.23, 0.2);
  const top = ball(0.27);
  const joint = ball(0.23);
  const end = ball(0.2);
  const cuff = new THREE.Mesh(new THREE.CapsuleGeometry(0.165, 0.07, 10, 36), fabric);
  top.position.copy(shoulder);

  // Mão de luva: palma e polegar, sem dedos separados.
  const hand = new THREE.Group();
  const palm = new THREE.Mesh(softBox(0.15, 0.17, 0.1, 2.5), skin);
  palm.position.y = 0.2;
  const thumb = new THREE.Mesh(softBox(0.055, 0.1, 0.06, 2.2), skin);
  thumb.position.set(-side * 0.15, 0.17, 0.02);
  thumb.rotation.z = side * 0.55;
  hand.add(palm, thumb);
  parent.add(upper, lower, top, joint, end, cuff, hand);

  const up = V(0, 1, 0);
  const between = (mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => {
    const dir = b.clone().sub(a);
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.scale.y = dir.length();
    mesh.quaternion.setFromUnitVectors(up, dir.normalize());
  };
  return (elbow: THREE.Vector3, wrist: THREE.Vector3, tilt: number) => {
    between(upper, shoulder, elbow);
    between(lower, elbow, wrist);
    joint.position.copy(elbow);
    end.position.copy(wrist);
    const dir = wrist.clone().sub(elbow).normalize();
    cuff.quaternion.setFromUnitVectors(up, dir);
    cuff.position.copy(wrist).addScaledVector(dir, 0.13);
    hand.quaternion.copy(cuff.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), tilt));
    hand.position.copy(wrist).addScaledVector(dir, 0.16);
  };
}

function createBody(skin: THREE.Material) {
  const body = new THREE.Group();
  const cloth = (color: string) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.82, sheen: 0.4, sheenRoughness: 0.6 });
  const fabric = cloth(COLORS.shirt);
  const piping = cloth(COLORS.piping);
  const front = (x: number, y: number, offset = 0) => {
    const t = Math.abs((y + 2.12) / 0.98);
    return V(x, y, 0.5 * Math.max(0, 1 - Math.abs(x / 0.84) ** 3.4 - t ** 3.4) ** (1 / 3.4) + offset);
  };

  body.add(new THREE.Mesh(softBox(0.84, 0.98, 0.5, 3.4).translate(0, -2.12, 0), fabric));
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.42, 0.42, 48), skin);
  neck.position.y = -0.98;
  body.add(neck);

  // Gola: preta por dentro, com o friso branco.
  const ring = (radius: number, tube: number, y: number, material: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 20, 72), material);
    mesh.rotation.x = Math.PI / 2 + 0.16;
    mesh.position.set(0, y, 0.02);
    body.add(mesh);
  };
  ring(0.43, 0.055, -1.12, fabric);
  ring(0.475, 0.05, -1.18, piping);

  // Vivos brancos da gola até embaixo do braço.
  for (const s of [-1, 1]) {
    const points = [V(s * 0.38, -1.23, 0.28), front(s * 0.44, -1.38, 0.012), front(s * 0.53, -1.6, 0.008), front(s * 0.585, -1.85, 0.006), front(s * 0.6, -2.1, 0.004)];
    body.add(new THREE.Mesh(sweep({ points, width: () => 0.013 }), piping));
  }

  // Corrente dourada por cima da camisa.
  const curve = new THREE.CatmullRomCurve3([
    V(-0.33, -1.22, 0.3), front(-0.31, -1.42, 0.035), front(-0.2, -1.66, 0.035), front(0, -1.8, 0.035), front(0.2, -1.66, 0.035), front(0.31, -1.42, 0.035), V(0.33, -1.22, 0.3),
  ]);
  const total = 52;
  const links = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.02, 0.0075, 10, 20),
    new THREE.MeshStandardMaterial({ color: COLORS.gold, roughness: 0.2, metalness: 1 }),
    total,
  );
  for (let i = 0; i < total; i++) {
    const t = i / (total - 1);
    const q = new THREE.Quaternion().setFromUnitVectors(V(1, 0, 0), curve.getTangentAt(t));
    q.multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), i % 2 ? 1.15 : 0));
    links.setMatrixAt(i, new THREE.Matrix4().compose(curve.getPointAt(t), q, V(1.3, 0.95, 1)));
  }
  body.add(links);
  return { body, fabric };
}

export type AvatarPose = {
  /** Para onde olhar: -1 a 1 em cada eixo. */
  lookX: number;
  lookY: number;
  /** 0 = parado, 1 = acenando. */
  wave: number;
  /** Sem movimento contínuo ("reduzir movimento"). */
  still: boolean;
};

/** Boneco do Kauan em estilo toy art. Tudo é geometria feita em código, sem arquivo de modelo. */
export function createAvatar() {
  const group = new THREE.Group();
  const { head, eyes, skin } = createHead();
  const { body, fabric } = createBody(skin);
  const arms = [-1, 1].map((side) => createArm(body, side, fabric, skin));
  group.add(body, head);
  group.traverse((object) => {
    if (object instanceof THREE.Mesh) object.castShadow = object.receiveShadow = true;
  });

  const update = (time: number, { lookX, lookY, wave, still }: AvatarPose) => {
    const t = still ? 0 : time;
    const breath = Math.sin(t * 1.7) * 0.012;
    body.position.y = 0.12 + breath * 0.5;
    head.position.y = breath;
    head.rotation.set(lookY * 0.22, lookX * 0.5, -lookX * 0.04 + wave * 0.08);
    const cycle = t % 4.4;
    const blink = !still && cycle > 4.24 ? Math.abs((cycle - 4.32) / 0.08) : 1;
    eyes.forEach((eye) => (eye.scale.y = clamp(blink, 0.08, 1)));

    arms.forEach((place, i) => {
      const s = i ? 1 : -1;
      const w = i ? 0 : smoothstep(wave, 0, 1);
      const sway = Math.sin(t * 8) * w;
      place(
        V(s * lerp(0.98, 1.2, w), lerp(-2.08, -1.72, w), lerp(0.02, 0.18, w)),
        V(s * lerp(1.1, 1.34, w) + sway * 0.1, lerp(-2.66, -1.12, w), lerp(0.14, 0.34, w)),
        -sway * 0.2,
      );
    });
  };

  const dispose = () =>
    group.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
  return { group, update, dispose };
}
