import colorUrl from "./kauan.webp";
import reliefUrl from "./kauan-relevo.png";

/** Tamanho da arte, em pixels. As medidas do rosto abaixo usam a mesma escala. */
const ART = { width: 632, height: 926 };
export const PORTRAIT_RATIO = ART.width / ART.height;

const COLUMNS = 158;
const ROWS = 230;

const VERTEX = `#version 300 es
in vec2 uv;
uniform sampler2D relief;
uniform vec2 look;
uniform float breath, fit;
out vec2 vUv;
const vec2 art = vec2(${ART.width}., ${ART.height}.);

vec3 turn(vec3 p, vec3 pivot, float yaw, float pitch, float roll) {
  p -= pivot;
  float c = cos(roll), s = sin(roll);
  p.xy = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  c = cos(pitch); s = sin(pitch);
  p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z);
  c = cos(yaw); s = sin(yaw);
  p.xz = vec2(c * p.x + s * p.z, c * p.z - s * p.x);
  return p + pivot;
}

void main() {
  vUv = uv;
  float depth = textureLod(relief, uv, 0.).r * 210. - 130.;
  vec3 p = vec3(uv * art, depth);
  // A cabeça gira a partir do pescoço; o peso evita qualquer emenda.
  float head = 1. - smoothstep(225., 350., p.y);
  float chest = smoothstep(930., 420., p.y);
  p = turn(p, vec3(306., 262., -45.), look.x * .19 * head, -look.y * .09 * head, look.x * .02 * head);
  p.y -= breath * (2.4 * chest + 1.2 * head);
  p.x += (p.x - 306.) * breath * .006 * chest * (1. - head);
  p = turn(p, vec3(306., 620., -60.), look.x * .15, 0., 0.);
  float w = 1. - p.z / 2600.;
  vec2 ndc = vec2(p.x - art.x * .5, art.y * .5 - p.y) / art.y * 2.;
  // Aproxima a partir da base, para a cintura ficar presa ao rodapé.
  ndc = vec2(ndc.x, ndc.y + 1.);
  gl_Position = vec4(ndc.x * fit, ndc.y - w, -p.z / 600. * w, w);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D color;
uniform float blink;
out vec4 result;
const vec2 art = vec2(${ART.width}., ${ART.height}.);

void main() {
  vec4 c = texture(color, vUv);
  vec2 p = vUv * art;
  // Pálpebras: pele puxada de baixo do olho, com a linha dos cílios na borda.
  for (int i = 0; i < 2; i++) {
    vec2 eye = i == 0 ? vec2(279., 156.) : vec2(347., 158.);
    vec2 q = (p - eye) / vec2(19., 9.5);
    float lid = mix(-1.15, .75, blink);
    float inside = smoothstep(1., .82, dot(q, q)) * smoothstep(lid + .12, lid - .05, q.y - q.x * q.x * -.25) * step(.01, blink);
    vec4 skin = texture(color, vec2(p.x, eye.y + 16. + q.y * 2.) / art);
    float lash = smoothstep(.3, .0, abs(q.y + q.x * q.x * .25 - lid));
    c.rgb = mix(c.rgb, skin.rgb * mix(.94, .3, lash), inside);
  }
  c.a *= smoothstep(1., .9, vUv.y);
  if (c.a < .01) discard;
  result = vec4(c.rgb * c.a, c.a);
}`;

const loadImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });

export type PortraitPose = {
  /** Para onde olhar: -1 a 1 em cada eixo. */
  lookX: number;
  lookY: number;
  /** -1 a 1. */
  breath: number;
  /** 0 = olhos abertos, 1 = fechados. */
  blink: number;
};

/** Personagem em relevo: a arte cobre uma malha deslocada pela profundidade. Sem biblioteca 3D. */
export async function createPortrait(canvas: HTMLCanvasElement) {
  const [color, relief] = await Promise.all([loadImage(colorUrl), loadImage(reliefUrl)]);
  const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true });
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

  const uv = new Float32Array((COLUMNS + 1) * (ROWS + 1) * 2);
  const index = new Uint16Array(COLUMNS * ROWS * 6);
  for (let y = 0, i = 0, k = 0; y <= ROWS; y++)
    for (let x = 0; x <= COLUMNS; x++) {
      uv[i++] = x / COLUMNS;
      uv[i++] = y / ROWS;
      if (x === COLUMNS || y === ROWS) continue;
      const a = y * (COLUMNS + 1) + x;
      const b = a + COLUMNS + 1;
      index.set([a, b, a + 1, a + 1, b, b + 1], k);
      k += 6;
    }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  [color, relief].forEach((image, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, unit ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR);
    if (!unit) gl.generateMipmap(gl.TEXTURE_2D);
  });
  gl.uniform1i(uniform("color"), 0);
  gl.uniform1i(uniform("relief"), 1);
  const at = { look: uniform("look"), breath: uniform("breath"), blink: uniform("blink"), fit: uniform("fit") };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);

  return {
    resize(width: number, height: number) {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(at.fit, height / width);
    },
    render({ lookX, lookY, breath, blink }: PortraitPose) {
      gl.uniform2f(at.look, lookX, lookY);
      gl.uniform1f(at.breath, breath);
      gl.uniform1f(at.blink, blink);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

const REST = { lookX: 0, lookY: 0, breath: 0, blink: 0 };

/** Liga o personagem à tela: segue o mouse ou o dedo, respira e pisca. Só desenha quando está visível. */
export async function startPortrait(canvas: HTMLCanvasElement) {
  const portrait = await createPortrait(canvas);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = { x: 0, y: 0, at: -Infinity };
  let x = 0;
  let y = 0;
  let frame = 0;
  let last = 0;
  let nextBlink = 1800;

  const follow = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / (window.innerWidth * 0.45)));
    target.y = Math.max(-1, Math.min(1, (event.clientY - box.top - box.height * 0.25) / (window.innerHeight * 0.55)));
    target.at = performance.now();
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
    const closing = now - nextBlink;
    if (closing > 190) nextBlink = now + 2200 + Math.random() * 3200;
    const blink = closing > 0 && closing < 190 ? Math.sin((closing / 190) * Math.PI) : 0;
    portrait.render({ lookX: x, lookY: y, breath: Math.sin(now / 900), blink });
    frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(() => {
    portrait.resize(canvas.clientWidth, canvas.clientHeight);
    portrait.render({ ...REST, lookX: x, lookY: y });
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
  }
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    visible.disconnect();
    window.removeEventListener("pointermove", follow);
    window.removeEventListener("pointerdown", follow);
    portrait.dispose();
  };
}
