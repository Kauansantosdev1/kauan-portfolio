import meshUrl from "./kauan-malha.bin?url";
import textureUrl from "./kauan-textura.webp";

/** Trecho do modelo que cabe na altura do canvas, em metros. */
const VIEW = { center: 1.4, span: 1.06 };

const VERTEX = `#version 300 es
in vec4 position;
in vec3 normal;
in vec2 uv;
uniform vec2 look, fit;
uniform float breath, spin;
out vec2 vUv;
out vec3 vNormal, vView, vRest;
flat out float vFrame;

mat3 turn(float yaw, float pitch, float roll) {
  float a = cos(yaw), b = sin(yaw), c = cos(pitch), d = sin(pitch), e = cos(roll), f = sin(roll);
  return mat3(a, 0., -b, 0., 1., 0., b, 0., a) * mat3(1., 0., 0., 0., c, d, 0., -d, c) * mat3(e, f, 0., -f, e, 0., 0., 0., 1.);
}

void main() {
  vUv = uv;
  vFrame = position.w;
  vec3 p = position.xyz / 16000.;
  vRest = p;
  // A cabeça gira a partir do pescoço. O queixo (à frente) acompanha inteiro; o capuz (atrás) fica parado.
  float head = smoothstep(1.26, 1.42, p.y + clamp((p.z - .04) * .8, -.08, .13));
  float chest = smoothstep(.9, 1.2, p.y) * (1. - head);
  vec3 pivot = vec3(0., 1.36, .0);
  mat3 r = turn(look.x * .42 * head, look.y * .2 * head, -look.x * .04 * head);
  p = r * (p - pivot) + pivot;
  vec3 n = r * normal;
  p.y += breath * .0035 * (chest + head);
  p.z += breath * .004 * chest;
  r = turn(look.x * .2 + spin, 0., 0.);
  p = r * p;
  vNormal = r * n;
  float distance = 4.2;
  vView = vec3(0., ${VIEW.center}, distance) - p;
  float w = (distance - p.z) / distance;
  gl_Position = vec4(p.x * fit.x, (p.y - ${VIEW.center}) * fit.y, -p.z * .5 * w, w);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
in vec3 vNormal, vView, vRest;
flat in float vFrame;
uniform sampler2D color;
uniform float blink;
out vec4 result;

void main() {
  vec3 n = normalize(vNormal), v = normalize(vView);
  float facing = max(dot(n, v), 0.);
  vec3 c = texture(color, vUv).rgb;
  // Pálpebras.
  if (blink > .01 && vRest.z > .15) {
    vec2 eye = vec2(vRest.x < 0. ? -.0795 : .0815, 1.5405);
    vec2 q = (vRest.xy - eye) / vec2(.037, .0165);
    float edge = mix(1.2, -.7, blink) + q.x * q.x * .25;
    float inside = smoothstep(1., .85, dot(q, q)) * smoothstep(edge - .1, edge + .1, q.y);
    c = mix(c, mix(vec3(.93, .72, .61), vec3(.3, .17, .13), smoothstep(.3, .0, abs(q.y - edge))), inside);
  }
  // Acerto de cor: pele mais quente e ciano menos estourado.
  c = mix(c, c * vec3(.91, .8, .72), smoothstep(.06, .2, c.r - c.b));
  c = mix(c, c * .8, smoothstep(.15, .4, c.b - c.r));
  c *= .93 + .14 * dot(n, normalize(vec3(.35, .5, .8)));
  if (vFrame > .5) {
    vec3 h = normalize(v + vec3(.3, .7, .6));
    c = vec3(.045, .047, .055) + .55 * pow(max(dot(n, h), 0.), 40.);
  }
  // Contorno ciano, da luz de fundo.
  c += vec3(.05, .5, .62) * pow(1. - facing, 3.5) * .55;
  result = vec4(c, 1.);
}`;

async function loadMesh() {
  const response = await fetch(meshUrl);
  if (!response.ok || !response.body) throw new Error("Falha ao baixar o personagem");
  const data = await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const [vertices, indices] = new Uint32Array(data, 0, 2);
  return { data, vertices, indices };
}

async function loadTexture() {
  const image = new Image();
  image.src = textureUrl;
  await image.decode();
  return image;
}

export type PortraitPose = {
  /** Para onde olhar: -1 a 1 em cada eixo. */
  lookX: number;
  lookY: number;
  /** Giro do corpo inteiro, em radianos. */
  spin: number;
  /** -1 a 1. */
  breath: number;
  /** 0 = olhos abertos, 1 = fechados. */
  blink: number;
};

/** Personagem 3D, desenhado direto em WebGL para não carregar uma biblioteca inteira. */
export async function createPortrait(canvas: HTMLCanvasElement) {
  const [mesh, image] = await Promise.all([loadMesh(), loadTexture()]);
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) throw new Error("WebGL2 indisponível");

  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Falha ao montar o personagem");
  gl.useProgram(program);

  // Arquivo: cabeçalho, posições, normais, coordenadas da textura e índices, em blocos seguidos.
  const { data, vertices, indices } = mesh;
  const indexStart = 8 + vertices * 16;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(data, 8, vertices * 16), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(data, indexStart), gl.STATIC_DRAW);
  for (const [name, size, type, normalized, stride, offset] of [
    ["position", 4, gl.SHORT, false, 8, 0],
    ["normal", 3, gl.BYTE, true, 4, vertices * 8],
    ["uv", 2, gl.UNSIGNED_SHORT, true, 4, vertices * 12],
  ] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, type, normalized, stride, offset);
  }

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.enable(gl.DEPTH_TEST);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = { look: uniform("look"), spin: uniform("spin"), breath: uniform("breath"), blink: uniform("blink"), fit: uniform("fit") };

  return {
    resize(width: number, height: number) {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.fit, (2 / VIEW.span) * (height / width), 2 / VIEW.span);
    },
    render({ lookX, lookY, spin, breath, blink }: PortraitPose) {
      gl.uniform2f(at.look, lookX, lookY);
      gl.uniform1f(at.spin, spin);
      gl.uniform1f(at.breath, breath);
      gl.uniform1f(at.blink, blink);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indices, gl.UNSIGNED_SHORT, 0);
    },
    dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

const REST: PortraitPose = { lookX: 0, lookY: 0, spin: 0, breath: 0, blink: 0 };

/** Liga o personagem à tela: segue o mouse ou o dedo, respira, pisca e gira ao arrastar. Só desenha quando está visível. */
export async function startPortrait(canvas: HTMLCanvasElement) {
  const portrait = await createPortrait(canvas);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = { x: 0, y: 0, at: -Infinity };
  let x = 0;
  let y = 0;
  let frame = 0;
  let last = 0;
  let nextBlink = performance.now() + 1800;
  let spin = 0;
  let speed = 0;
  let grabbed: number | null = null;
  let releasedAt = 0;

  const follow = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / (window.innerWidth * 0.45)));
    target.y = Math.max(-1, Math.min(1, (event.clientY - box.top - box.height * 0.25) / (window.innerHeight * 0.55)));
    target.at = performance.now();
  };
  const grab = (event: PointerEvent) => {
    grabbed = event.clientX;
    speed = 0;
  };
  const drag = (event: PointerEvent) => {
    if (grabbed === null) return;
    speed = (event.clientX - grabbed) * 0.009;
    spin += speed;
    grabbed = event.clientX;
  };
  const release = () => {
    if (grabbed === null) return;
    grabbed = null;
    releasedAt = performance.now();
  };
  const draw = (now: number) => {
    const step = Math.min(now - last, 60);
    last = now;
    // Sem interação há alguns segundos, ele olha em volta devagar.
    const idle = now - target.at > 3500;
    const goalX = idle ? Math.sin(now / 2300) * 0.55 : target.x;
    const goalY = idle ? Math.sin(now / 3100) * 0.25 : target.y;
    const ease = 1 - Math.exp(-step / (idle ? 420 : 130));
    x += (goalX - x) * ease;
    y += (goalY - y) * ease;
    if (grabbed === null) {
      spin += speed;
      speed *= Math.exp(-step / 260);
      // Depois de solto, volta a ficar de frente pelo caminho mais curto.
      if (now - releasedAt > 900) spin += (Math.round(spin / (Math.PI * 2)) * Math.PI * 2 - spin) * (1 - Math.exp(-step / 420));
    }
    const closing = now - nextBlink;
    if (closing > 190) nextBlink = now + 2200 + Math.random() * 3200;
    const blink = closing > 0 && closing < 190 ? Math.sin((closing / 190) * Math.PI) : 0;
    portrait.render({ lookX: x, lookY: y, spin, breath: Math.sin(now / 900), blink });
    frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(() => {
    portrait.resize(canvas.clientWidth, canvas.clientHeight);
    portrait.render({ ...REST, lookX: x, lookY: y, spin });
  });
  resize.observe(canvas);
  const visible = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting && !still) frame = requestAnimationFrame(draw);
  });
  visible.observe(canvas);
  if (!still) {
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("pointerdown", follow, { passive: true });
    canvas.addEventListener("pointerdown", grab);
    window.addEventListener("pointermove", drag, { passive: true });
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  }
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    visible.disconnect();
    window.removeEventListener("pointermove", follow);
    window.removeEventListener("pointerdown", follow);
    canvas.removeEventListener("pointerdown", grab);
    window.removeEventListener("pointermove", drag);
    window.removeEventListener("pointerup", release);
    window.removeEventListener("pointercancel", release);
    portrait.dispose();
  };
}
