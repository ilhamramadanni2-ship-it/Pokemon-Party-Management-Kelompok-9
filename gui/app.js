// ============================================================================
// 1. ROSTER 6 MAKHLUK MITOLOGI · 11 WUJUD EVOLUSI TIAP 10 LEVEL + WEBGL 3D
// ============================================================================
const CHARACTER_ROSTER = [
  {
    key: "naga-abu", label: "Naga Ular Abu Emas", elem: "dark", defaultTipe: "Dragon/Dark",
    color: "#ef4444", accent: "#fbbf24", rim: [1.0, 0.36, 0.26], icon: "🐉",
    forms: [
      "Ash Scale Hatchling", "Gilded Serpent", "Twin-Horn Drake", "Crimson Crest Viper",
      "Obsidian Coil Drake", "Magma Scale Wyrm", "Ruby Armor Serpent", "Crimson Mane Dragon",
      "Imperial Flare Serpent", "Astral Ring Wyrm", "Apex Crimson Sovereign"
    ]
  },
  {
    key: "rubah-sembilan", label: "Rubah Ekor Sembilan", elem: "ice", defaultTipe: "Ice/Cosmic",
    color: "#38bdf8", accent: "#bae6fd", rim: [0.38, 0.86, 1.0], icon: "🦊",
    forms: [
      "Frost Cub Fox", "Frost Twin-Tail", "Astral Three-Tail", "Sapphire Spirit Fox",
      "Mystic Five-Tail", "Glacier Seven-Tail", "Crystal Eight-Tail", "Aurora Nine-Tail",
      "Nebula Empress Kitsune", "Celestial Orbit Kitsune", "Apex Astral Nine-Tail"
    ]
  },
  {
    key: "naga-emas", label: "Naga Emas", elem: "fire", defaultTipe: "Fire/Dragon",
    color: "#f59e0b", accent: "#fef08a", rim: [1.0, 0.80, 0.24], icon: "🔥",
    forms: [
      "Golden Hatchling", "Sun Whisker Drake", "Amber Horn Dragon", "Golden Mane Dragon",
      "Solar Scale Wyrm", "Imperial Crest Dragon", "Celestial Pearl Dragon", "Golden Wing Dragon",
      "Radiant Halo Dragon", "Solar Orb Dragon", "Apex Golden Emperor"
    ]
  },
  {
    key: "kucing-mitologi", label: "Kucing Mitologi", elem: "electric", defaultTipe: "Electric/Light",
    color: "#eab308", accent: "#fde68a", rim: [1.0, 0.76, 0.30], icon: "⚡",
    forms: [
      "Sunbell Kitten", "Amber Crest Cat", "Golden Mane Lynx", "Sacred Crown Lynx",
      "Solar Collar Beast", "Auric Winged Cat", "Temple Guardian Lynx", "Seraph Mane Lynx",
      "Celestial Halo Lynx", "Archon Sun Lynx", "Apex Solar Guardian"
    ]
  },
  {
    key: "phoenix-hijau", label: "Phoenix Hijau Emas", elem: "flying", defaultTipe: "Flying/Grass",
    color: "#22c55e", accent: "#fde047", rim: [0.30, 0.94, 0.56], icon: "🦚",
    forms: [
      "Emerald Chick", "Jade Fledgling", "Crested Sunbird", "Plume Canopy Falcon",
      "Jade Wing Hawk", "Emerald Ribbon Bird", "Gilded Peacock Phoenix", "Sacred Plume Phoenix",
      "Celestial Jade Phoenix", "Solar Crown Phoenix", "Apex Emerald Sovereign"
    ]
  },
  {
    key: "qilin-putih", label: "Qilin Putih Emas", elem: "light", defaultTipe: "Light/Fairy",
    color: "#facc15", accent: "#fef9c3", rim: [1.0, 0.92, 0.66], icon: "✨",
    forms: [
      "Ivory Bell Fawn", "Pearl Horn Kid", "Amber Mane Qilin", "Gilded Scale Qilin",
      "Flame Hoof Qilin", "Sacred Armor Qilin", "Solar Gallop Qilin", "Radiant Cloud Qilin",
      "Orbital Halo Qilin", "Imperial Light Qilin", "Apex Celestial Qilin"
    ]
  }
];

const EVO_STAGE_NAMES = [
  "Baby Form", "Tahap I", "Tahap II", "Mega Y", "Mega X",
  "Gigantamax", "Ascendant", "Guardian", "Mythic", "Overlord", "APEX MAX"
];

function getEvolutionInfo(level, spriteKey = "") {
  const lv = Math.max(1, Math.min(100, parseInt(level, 10) || 1));
  const tier = Math.floor(lv / 10);
  const roman = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][tier];
  const roster = CHARACTER_ROSTER.find((c) => c.key === spriteKey);
  const formTitle = (roster && roster.forms[tier]) ? roster.forms[tier] : EVO_STAGE_NAMES[tier];
  const label = tier === 0
    ? `Tahap 0 · ${formTitle} (Lv.1–9)`
    : (tier === 10 ? `MAX EVO X · ${formTitle} (Lv.100)` : `Evo ${roman} · ${formTitle} (Lv.${tier * 10}+)`);
  return { tier, roman, bodyIdx: tier, formTitle, name: EVO_STAGE_NAMES[tier], label };
}

function detectElementKey(tipe, spriteKey) {
  const bySprite = CHARACTER_ROSTER.find((c) => c.key === spriteKey);
  if (bySprite) return bySprite.elem;
  const t = (tipe || "").toLowerCase();
  if (t.includes("dark") || t.includes("kegelapan") || t.includes("abu")) return "dark";
  if (t.includes("ice") || t.includes("cosmic") || t.includes("rubah")) return "ice";
  if (t.includes("fire") || t.includes("api") || t.includes("emas")) return "fire";
  if (t.includes("elec") || t.includes("kucing") || t.includes("petir")) return "electric";
  if (t.includes("fly") || t.includes("grass") || t.includes("phoenix")) return "flying";
  if (t.includes("light") || t.includes("fairy") || t.includes("qilin")) return "light";
  return "fire";
}

function getElementMeta(elemKey) {
  return CHARACTER_ROSTER.find((c) => c.elem === elemKey) || CHARACTER_ROSTER[0];
}

function inferSpriteKey(poke) {
  if (poke && poke.sprite) {
    const match = CHARACTER_ROSTER.find((c) => c.key === poke.sprite);
    if (match) return match.key;
  }
  const elem = detectElementKey(poke ? poke.tipe : "", "");
  return getElementMeta(elem).key;
}

function getEvolutionImageSrc(spriteKey, tier = 0) {
  const found = CHARACTER_ROSTER.find((s) => s.key === spriteKey) || CHARACTER_ROSTER[0];
  const t = Math.max(0, Math.min(10, parseInt(tier, 10) || 0));
  return `assets/sprites/evo/${found.key}-${t}.png`;
}

// Thumbnail HTML (tetap ringan & tajam untuk kartu grid & quick select)
function renderCreatureVisual(spriteKey, altText = "Creature", tier = 0) {
  const src = getEvolutionImageSrc(spriteKey, tier);
  return `<img src="${src}" alt="${altText}" />`;
}

// ============================================================================
// 1B. WEBGL 3D SCULPTED RELIEF MESH + SPECULAR STUDIO LIGHTING ENGINE
//     Mengubah sprite PNG transparan menjadi objek 3D bervolume nyata yang
//     bisa diputar interaktif (drag/tilt) dan memantulkan cahaya studio!
// ============================================================================
const reliefDepthCache = new Map();

function buildDepthNormalTextureData(img, size = 128) {
  const cv = document.createElement("canvas");
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(img, 0, 0, size, size);
  const px = ctx.getImageData(0, 0, size, size).data;

  const total = size * size;
  const dist = new Float32Array(total);
  const lum = new Float32Array(total);
  const INF = 1e6;

  for (let i = 0; i < total; i++) {
    const a = px[i * 4 + 3];
    dist[i] = a > 20 ? INF : 0;
    const r = px[i * 4] / 255;
    const g = px[i * 4 + 1] / 255;
    const b = px[i * 4 + 2] / 255;
    lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
  }

  // Fast 2-pass Chamfer Distance Transform (memberi ketebalan 3D organik)
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const i = y * size + x;
      if (dist[i] === 0) continue;
      let d = dist[i];
      d = Math.min(d, dist[i - 1] + 1.0);
      d = Math.min(d, dist[i - size] + 1.0);
      d = Math.min(d, dist[i - size - 1] + 1.414);
      d = Math.min(d, dist[i - size + 1] + 1.414);
      dist[i] = d;
    }
  }
  let maxD = 1.0;
  for (let y = size - 2; y >= 1; y--) {
    for (let x = size - 2; x >= 1; x--) {
      const i = y * size + x;
      if (dist[i] === 0) continue;
      let d = dist[i];
      d = Math.min(d, dist[i + 1] + 1.0);
      d = Math.min(d, dist[i + size] + 1.0);
      d = Math.min(d, dist[i + size - 1] + 1.414);
      d = Math.min(d, dist[i + size + 1] + 1.414);
      dist[i] = d;
      if (d < INF * 0.5 && d > maxD) maxD = d;
    }
  }

  const clampMax = Math.max(12.0, maxD * 0.72);
  let heightA = new Float32Array(total);
  let heightB = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    if (dist[i] === 0) {
      heightA[i] = 0;
    } else {
      const u = Math.min(1.0, dist[i] / clampMax);
      const dome = Math.sqrt(Math.max(0.0, 1.0 - (1.0 - u) * (1.0 - u)));
      heightA[i] = dome * 0.84 + lum[i] * 0.16 * u;
    }
  }

  // Smooth 3D inflation 2 passes agar permukaan halus seperti sculpt 3D
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 1; y < size - 1; y++) {
      for (let x = 1; x < size - 1; x++) {
        const i = y * size + x;
        heightB[i] = (
          heightA[i] * 2 +
          heightA[i - 1] + heightA[i + 1] +
          heightA[i - size] + heightA[i + size]
        ) / 6.0;
      }
    }
    const tmp = heightA; heightA = heightB; heightB = tmp;
  }

  const out = new Uint8Array(total * 4);
  const bumpScale = 4.2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const x0 = Math.max(0, x - 1), x1 = Math.min(size - 1, x + 1);
      const y0 = Math.max(0, y - 1), y1 = Math.min(size - 1, y + 1);
      const dzdx = (heightA[y * size + x1] - heightA[y * size + x0]) * bumpScale;
      const dzdy = (heightA[y1 * size + x] - heightA[y0 * size + x]) * bumpScale;
      let nx = -dzdx, ny = dzdy, nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1.0;
      nx /= len; ny /= len; nz /= len;
      const o = i * 4;
      out[o]     = Math.max(0, Math.min(255, Math.round((nx * 0.5 + 0.5) * 255)));
      out[o + 1] = Math.max(0, Math.min(255, Math.round((ny * 0.5 + 0.5) * 255)));
      out[o + 2] = Math.max(0, Math.min(255, Math.round(Math.max(0, nz) * 255)));
      out[o + 3] = Math.max(0, Math.min(255, Math.round(heightA[i] * 255)));
    }
  }
  return out;
}

class Mythic3DReliefController {
  constructor(container, opts = {}) {
    this.container = container;
    this.depthScale = opts.depthScale ?? 0.34;
    this.rimColor = opts.rimColor ?? [1.0, 0.8, 0.3];
    this.currentSrc = "";
    this.yawUser = 0;
    this.pitchUser = 0;
    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.glReady = false;
    this.hasTexture = false;
    this.imgFallback = null;
    this.rafId = null;

    this.initWebGL();
  }

  initWebGL() {
    const canvas = document.createElement("canvas");
    canvas.className = "gl3d-canvas";
    canvas.width = 480;
    canvas.height = 480;
    this.canvas = canvas;
    this.container.innerHTML = "";
    this.container.appendChild(canvas);

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) {
      this.useFallback();
      return;
    }
    this.gl = gl;

    const vsSrc = `
      attribute vec2 aPos;
      attribute vec2 aUv;
      uniform sampler2D uDepthTex;
      uniform float uYaw;
      uniform float uPitch;
      uniform float uDepthScale;
      varying vec2 vUv;
      void main() {
        vUv = aUv;
        float depth = texture2D(uDepthTex, aUv).a;
        vec3 p = vec3(aPos.x * 0.90, aPos.y * 0.90, depth * uDepthScale);
        float cy = cos(uYaw), sy = sin(uYaw);
        vec3 p1 = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
        float cx = cos(uPitch), sx = sin(uPitch);
        vec3 p2 = vec3(p1.x, p1.y * cx - p1.z * sx, p1.y * sx + p1.z * cx);
        float zCam = 2.65;
        float persp = zCam / (zCam - p2.z);
        gl_Position = vec4(p2.x * persp, p2.y * persp, -p2.z * 0.25, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uColorTex;
      uniform sampler2D uDepthTex;
      uniform float uYaw;
      uniform float uPitch;
      uniform vec3 uRimColor;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(uColorTex, vUv);
        if (c.a < 0.03) discard;
        vec4 nd = texture2D(uDepthTex, vUv);
        vec3 n = normalize(vec3(nd.r * 2.0 - 1.0, nd.g * 2.0 - 1.0, max(0.15, nd.b)));
        float cy = cos(uYaw), sy = sin(uYaw);
        vec3 n1 = vec3(n.x * cy + n.z * sy, n.y, -n.x * sy + n.z * cy);
        float cx = cos(uPitch), sx = sin(uPitch);
        vec3 N = normalize(vec3(n1.x, n1.y * cx - n1.z * sx, n1.y * sx + n1.z * cx));

        vec3 L = normalize(vec3(-0.42, 0.58, 0.82));
        vec3 V = vec3(0.0, 0.0, 1.0);
        vec3 H = normalize(L + V);
        float diff = max(dot(N, L), 0.0);
        float spec = pow(max(dot(N, H), 0.0), 26.0) * 0.34;
        float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 2.1) * 0.42;

        vec3 lit = c.rgb * (0.76 + 0.34 * diff) + vec3(1.0, 0.96, 0.90) * spec + uRimColor * fresnel;
        gl_FragColor = vec4(lit * c.a, c.a);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) { this.useFallback(); return; }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { this.useFallback(); return; }
    this.prog = prog;
    gl.useProgram(prog);

    // 64x64 3D subdivided grid mesh
    const N = 64;
    const verts = [];
    const indices = [];
    for (let y = 0; y <= N; y++) {
      const v = y / N;
      const py = 1.0 - v * 2.0;
      for (let x = 0; x <= N; x++) {
        const u = x / N;
        const px = u * 2.0 - 1.0;
        verts.push(px, py, u, v);
      }
    }
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i0 = y * (N + 1) + x;
        const i1 = i0 + 1;
        const i2 = i0 + (N + 1);
        const i3 = i2 + 1;
        indices.push(i0, i2, i1, i1, i2, i3);
      }
    }
    this.indexCount = indices.length;

    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "aPos");
    const aUv = gl.getAttribLocation(prog, "aUv");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);

    this.colorTex = gl.createTexture();
    this.depthTex = gl.createTexture();
    this.uColorTex = gl.getUniformLocation(prog, "uColorTex");
    this.uDepthTex = gl.getUniformLocation(prog, "uDepthTex");
    this.uYaw = gl.getUniformLocation(prog, "uYaw");
    this.uPitch = gl.getUniformLocation(prog, "uPitch");
    this.uDepthScale = gl.getUniformLocation(prog, "uDepthScale");
    this.uRimColor = gl.getUniformLocation(prog, "uRimColor");

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // Drag / hover interaction for rotating creature in 3D space
    canvas.addEventListener("pointerdown", (e) => {
      this.dragging = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    window.addEventListener("pointermove", (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.yawUser = Math.max(-0.68, Math.min(0.68, this.yawUser + dx * 0.01));
      this.pitchUser = Math.max(-0.36, Math.min(0.36, this.pitchUser + dy * 0.01));
    });
    window.addEventListener("pointerup", () => { this.dragging = false; });

    this.glReady = true;
    const renderLoop = (now) => {
      this.drawFrame(now * 0.001);
      this.rafId = requestAnimationFrame(renderLoop);
    };
    this.rafId = requestAnimationFrame(renderLoop);
  }

  useFallback() {
    this.glReady = false;
    this.container.innerHTML = `<img src="${this.currentSrc}" alt="3D Creature" />`;
  }

  setCreature(src, rimColor) {
    this.rimColor = rimColor || this.rimColor;
    if (src === this.currentSrc) return;
    this.currentSrc = src;
    if (!this.glReady) {
      this.container.innerHTML = `<img src="${src}" alt="3D Creature" />`;
      return;
    }

    const img = new Image();
    img.onload = () => {
      if (this.currentSrc !== src) return;
      const gl = this.gl;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.colorTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);

      let depthBytes = reliefDepthCache.get(src);
      if (!depthBytes) {
        depthBytes = buildDepthNormalTextureData(img, 128);
        reliefDepthCache.set(src, depthBytes);
      }
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.depthTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, depthBytes);

      this.hasTexture = true;
    };
    img.src = src;
  }

  drawFrame(t) {
    if (!this.glReady || !this.hasTexture) return;
    if (!this.dragging) {
      this.yawUser *= 0.94;
      this.pitchUser *= 0.94;
    }
    const autoYaw = Math.sin(t * 1.15) * 0.25;
    const autoPitch = Math.cos(t * 0.85) * 0.08;

    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.useProgram(this.prog);
    gl.uniform1i(this.uColorTex, 0);
    gl.uniform1i(this.uDepthTex, 1);
    gl.uniform1f(this.uYaw, autoYaw + this.yawUser);
    gl.uniform1f(this.uPitch, autoPitch + this.pitchUser);
    gl.uniform1f(this.uDepthScale, this.depthScale);
    gl.uniform3fv(this.uRimColor, this.rimColor);
    gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0);
  }
}

let lead3DViewer = null;
let preview3DViewer = null;
let trainer3DViewer = null;

function mountTrainer3DAvatar() {
  const box = document.getElementById("trainerSpriteContainer");
  if (!box) return;
  if (!trainer3DViewer || trainer3DViewer.container !== box) {
    trainer3DViewer = new Mythic3DReliefController(box, {
      depthScale: 0.30,
      rimColor: [0.84, 0.72, 1.0]
    });
  }
  trainer3DViewer.setCreature("assets/sprites/trainer.png?v=2", [0.84, 0.72, 1.0]);
}

// Efek pijakan pedestal ringan agar fokus utama tetap pada transformasi 3D Pokemon
function buildEvolutionLayers(tier, elemKey) {
  if (tier <= 0) return { back: "", front: "" };
  const meta = getElementMeta(elemKey);
  const c1 = meta.color;
  const c2 = meta.accent;
  let backParts = `<ellipse cx="100" cy="176" rx="64" ry="11" fill="none" stroke="${c1}" stroke-width="2" opacity="0.55"/>`;

  if (tier >= 5) {
    backParts += `<ellipse cx="100" cy="176" rx="76" ry="14" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="10 6" opacity="0.75"/>`;
  }
  if (tier >= 10) {
    backParts += `
      <ellipse cx="100" cy="176" rx="86" ry="16" fill="none" stroke="url(#apexGrad)" stroke-width="3" opacity="0.9"/>
      <defs>
        <linearGradient id="apexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
    `;
  }
  return {
    back: backParts ? `<svg viewBox="0 0 200 200">${backParts}</svg>` : "",
    front: ""
  };
}

function buildElementalFxHtml(elemKey, compact = false, tier = 0) {
  const count = (compact ? 4 : 7) + (tier >= 5 ? (compact ? 1 : 3) : 0);
  const positions = [
    [12, 74], [82, 72], [22, 22], [78, 24], [48, 10], [8, 46], [88, 48], [32, 85], [68, 84], [50, 4]
  ];
  let extra = "";
  if (elemKey === "light") extra = `<div class="fx-light-halo"></div>`;
  if (elemKey === "space") extra = `<div class="fx-space-orbit"></div>`;

  let particles = "";
  for (let i = 0; i < count; i++) {
    const [lx, ly] = positions[i % positions.length];
    const delay = (i * 0.25).toFixed(2) + "s";
    let cls = "p-normal";
    let glyph = "✦";

    if (elemKey === "fire")          { cls = "p-fire"; glyph = ""; }
    else if (elemKey === "water")    { cls = "p-water"; glyph = ""; }
    else if (elemKey === "light")    { cls = "p-light"; glyph = (i % 2 === 0 ? "✦" : "☀"); }
    else if (elemKey === "dark")     { cls = "p-dark"; glyph = ""; }
    else if (elemKey === "space")    { cls = "p-space"; glyph = ""; }
    else if (elemKey === "electric") { cls = "p-electric"; glyph = "⚡"; }
    else if (elemKey === "grass")    { cls = "p-leaf"; glyph = "🍃"; }
    else if (elemKey === "ice")      { cls = "p-ice"; glyph = "❄"; }
    else if (elemKey === "fairy")    { cls = "p-fairy"; glyph = (i % 2 === 0 ? "🌸" : "✨"); }
    else if (elemKey === "flying")   { cls = "p-flying"; glyph = ""; }
    else if (elemKey === "steel")    { cls = "p-steel"; glyph = "◆"; }

    particles += `<span class="fx-particle ${cls}" style="left:${lx}%;top:${ly}%;animation-delay:${delay};">${glyph}</span>`;
  }
  return extra + particles;
}

// ============================================================================
// 2. SOUND EFFECTS & REAL .WAV SUARA IMUT POKEMON (AUTO-PLAY DI AWAL)
// ============================================================================
const bgmAudio = document.getElementById("bgmAudio");

// Preload 6 efek suara hewan asli jernih khas setiap karakter mitologi
const CRY_FILE_MAP = {
  fire: "fire.wav",
  electric: "electric.wav",
  flying: "flying.wav",
  light: "light.wav",
  dark: "dark.wav",
  ice: "ice.wav"
};

const CRY_AUDIO_CACHE = {};
Object.keys(CRY_FILE_MAP).forEach((elem) => {
  const a = new Audio(`assets/cries/${CRY_FILE_MAP[elem]}?v=5`);
  a.preload = "auto";
  CRY_AUDIO_CACHE[elem] = a;
});

const SfxEngine = {
  ctx: null,
  enabled: true,
  duckTimer: null,
  currentCryAudio: null,
  async ensureCtxReady() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      try { await this.ctx.resume(); } catch (_) {}
    }
    return this.ctx;
  },
  stopCurrentCry() {
    if (this.currentCryAudio) {
      try {
        this.currentCryAudio.pause();
        this.currentCryAudio.currentTime = 0;
      } catch (_) {}
      this.currentCryAudio = null;
    }
  },
  duckBgm(ms = 750) {
    if (!bgmAudio || bgmAudio.paused) return;
    bgmAudio.volume = 0.10;
    if (this.duckTimer) clearTimeout(this.duckTimer);
    this.duckTimer = setTimeout(() => {
      if (!bgmAudio.paused) bgmAudio.volume = 0.30;
    }, ms);
  },
  async tone(freq, dur, type = "sine", vol = 0.14, delay = 0, endFreq = null) {
    if (!this.enabled) return;
    const ctx = await this.ensureCtxReady();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  },
  playClick()   { this.tone(620, 0.055, "sine", 0.12, 0, 820); },
  playTab()     { this.tone(520, 0.065, "sine", 0.12, 0, 720); },
  playStart()   {
    this.tone(523.25, 0.09, "sine", 0.16, 0.00);
    this.tone(659.25, 0.09, "sine", 0.16, 0.07);
    this.tone(783.99, 0.10, "sine", 0.16, 0.14);
    this.tone(1046.5, 0.22, "sine", 0.18, 0.21);
  },
  playSuccess() {
    this.tone(587.33, 0.08, "sine", 0.14, 0.00);
    this.tone(739.99, 0.08, "sine", 0.14, 0.07);
    this.tone(880.00, 0.16, "sine", 0.15, 0.14);
  },
  playEvolve() {
    this.duckBgm(1000);
    this.tone(440.00, 0.08, "sine", 0.18, 0.00);
    this.tone(554.37, 0.08, "sine", 0.18, 0.07);
    this.tone(659.25, 0.08, "sine", 0.18, 0.14);
    this.tone(880.00, 0.10, "sine", 0.20, 0.21);
    this.tone(1108.7, 0.24, "sine", 0.20, 0.29);
  },
  playError() {
    this.tone(240, 0.10, "triangle", 0.10, 0.00, 190);
    this.tone(180, 0.12, "triangle", 0.10, 0.09, 150);
  },
  // Memutar suara asli khas spesies makhluk (naga emas, naga ular, kucing, rubah, phoenix, qilin)
  playCuteCry(elemKey = "fire") {
    if (!this.enabled) return Promise.resolve(false);
    this.stopCurrentCry();
    this.duckBgm(2200);
    const key = CRY_FILE_MAP[elemKey] ? elemKey : "fire";
    const audio = new Audio(`assets/cries/${CRY_FILE_MAP[key]}?v=5`);
    audio.volume = 0.96;
    this.currentCryAudio = audio;
    return audio.play().then(() => true).catch(() => false);
  }
};

// ============================================================================
// 3. AUDIO CONTROLS (BGM + SFX)
// ============================================================================
let gState = { party: [], pcbox: [], maxParty: 6, maxMoves: 4 };
let pendingAddParams = null;
let lastPreviewTier = 1;

const btnBgmToggle = document.getElementById("btnBgmToggle");
const bgmIcon = document.getElementById("bgmIcon");
const bgmLabel = document.getElementById("bgmLabel");
const btnSfxToggle = document.getElementById("btnSfxToggle");
const sfxIcon = document.getElementById("sfxIcon");
const sfxLabel = document.getElementById("sfxLabel");
let bgmStartedOnce = false;

function updateBgmUI() {
  const playing = !bgmAudio.paused;
  bgmIcon.textContent = playing ? "🎵" : "🔇";
  bgmLabel.textContent = playing ? "BGM: ON" : "BGM: OFF";
  btnBgmToggle.classList.toggle("playing", playing);
}

function tryStartBgm() {
  if (bgmStartedOnce) return;
  bgmAudio.volume = 0.44;
  bgmAudio.play().then(() => {
    bgmStartedOnce = true;
    updateBgmUI();
  }).catch(() => {
    updateBgmUI();
  });
}

btnBgmToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  SfxEngine.playClick();
  bgmStartedOnce = true;
  if (bgmAudio.paused) {
    bgmAudio.volume = 0.44;
    bgmAudio.play().then(updateBgmUI).catch(() => {});
  } else {
    bgmAudio.pause();
    updateBgmUI();
  }
});

btnSfxToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  SfxEngine.enabled = !SfxEngine.enabled;
  sfxIcon.textContent = SfxEngine.enabled ? "🔊" : "🔇";
  sfxLabel.textContent = SfxEngine.enabled ? "SFX: ON" : "SFX: OFF";
  btnSfxToggle.classList.toggle("playing", SfxEngine.enabled);
  if (SfxEngine.enabled) SfxEngine.playClick();
});

// ============================================================================
// 4. API HELPERS
// ============================================================================
async function apiGet(url) {
  const res = await fetch(url);
  return res.json();
}

async function apiPost(url, paramsObj) {
  const body = new URLSearchParams(paramsObj).toString();
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  return res.json();
}

function showToast(msg, isOk = true) {
  if (!msg) return;
  const el = document.getElementById("toastBanner");
  el.textContent = msg;
  el.className = "toast " + (isOk ? "ok" : "err");
}

// ============================================================================
// 5. RENDER LOBBY & MODAL VIEWS (100% 3D PNG + SUARA IMUT)
// ============================================================================
function renderLobbyLead() {
  const shell = document.getElementById("leadElementalWrap");
  const backLayer = document.getElementById("leadEvoBackLayer");
  const frontLayer = document.getElementById("leadEvoFrontLayer");
  const fxLayer = document.getElementById("leadFxLayer");
  const container = document.getElementById("leadSpriteContainer");
  const evoBadge = document.getElementById("leadEvoBadge");
  const elemGlyphEl = document.getElementById("leadElemGlyph");
  const nameEl = document.getElementById("leadNameText");
  const metaEl = document.getElementById("leadMetaText");
  const hpEl = document.getElementById("leadHpText");

  if (gState.party.length === 0) {
    shell.className = "lead-fx-shell";
    backLayer.innerHTML = "";
    frontLayer.innerHTML = "";
    fxLayer.innerHTML = "";
    container.innerHTML = "";
    lead3DViewer = null;
    if (elemGlyphEl) elemGlyphEl.textContent = "✨";
    evoBadge.textContent = "PARTNER · SLOT 1";
    nameEl.textContent = "PARTY KOSONG";
    metaEl.textContent = "Tambahkan makhluk di Creature Management";
    if (hpEl) hpEl.textContent = "HP 0 / 0";
    return;
  }

  const lead = gState.party[0];
  const sprite = inferSpriteKey(lead);
  const elem = detectElementKey(lead.tipe, sprite);
  const meta = getElementMeta(elem);
  const evo = getEvolutionInfo(lead.level, sprite);
  const layers = buildEvolutionLayers(evo.tier, elem);

  shell.className = `lead-fx-shell fx-${elem} evo-tier-${evo.tier}`;
  backLayer.innerHTML = layers.back;
  frontLayer.innerHTML = layers.front;
  fxLayer.innerHTML = buildElementalFxHtml(elem, false, evo.tier);

  if (!lead3DViewer || lead3DViewer.container !== container) {
    lead3DViewer = new Mythic3DReliefController(container, { depthScale: 0.36, rimColor: meta.rim });
  }
  lead3DViewer.setCreature(getEvolutionImageSrc(sprite, evo.tier), meta.rim);

  if (elemGlyphEl) elemGlyphEl.textContent = meta.icon;
  evoBadge.textContent = `PARTNER · SLOT 1 · ${evo.formTitle.toUpperCase()}`;
  nameEl.textContent = `#${lead.idPokemon} ${lead.namaPokemon.toUpperCase()}`;
  metaEl.textContent = `Lv.${lead.level} · ${lead.tipe}`;
  if (hpEl) hpEl.textContent = `HP ${lead.hp} / ${lead.maxHP}`;
}

window.playPokemonVoice = function(elemKey) {
  SfxEngine.playCuteCry(elemKey);
};

function renderPartyList(listOverride = null) {
  const list = listOverride || gState.party;
  const grid = document.getElementById("partyGrid");
  if (list.length === 0) {
    grid.innerHTML = `<div class="poke-card">Party kosong atau tidak ada hasil pencarian.</div>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const pct = Math.max(0, Math.min(100, Math.round((p.hp / Math.max(1, p.maxHP)) * 100)));
    const sprite = inferSpriteKey(p);
    const elem = detectElementKey(p.tipe, sprite);
    const meta = getElementMeta(elem);
    const evo = getEvolutionInfo(p.level, sprite);
    const layers = buildEvolutionLayers(evo.tier, elem);
    const movesHtml = (p.moves && p.moves.length > 0)
      ? p.moves.map((m) => `<span class="move-chip">${m.namaMove} (${m.power})</span>`).join("")
      : `<span class="move-chip">Belum ada move</span>`;

    return `
      <article class="poke-card ${p.slot === 1 ? "lead" : ""}">
        <div class="poke-card-top">
          <div class="poke-thumb fx-${elem} evo-tier-${evo.tier}" style="cursor:pointer;" onclick="playPokemonVoice('${elem}')" title="Klik untuk dengar suara imut">
            <div class="evo-back-layer">${layers.back}</div>
            <div class="fx-layer">${buildElementalFxHtml(elem, true, evo.tier)}</div>
            ${renderCreatureVisual(sprite, p.namaPokemon, evo.tier)}
            <div class="evo-front-layer">${layers.front}</div>
          </div>
          <div class="poke-meta">
            <h4>Slot ${p.slot} · #${p.idPokemon} ${p.namaPokemon}</h4>
            <div class="poke-sub-row">
              <span class="elem-pill elem-${elem}">${meta.icon} ${p.tipe}</span>
              <span class="evo-stage-pill">${evo.formTitle}</span>
              <span>Lv.${p.level} · HP ${p.hp}/${p.maxHP}</span>
            </div>
            <div class="hp-bar-bg"><div class="hp-bar-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
        <div class="move-chips">${movesHtml}</div>
        <div class="card-actions">
          <button class="btn-secondary" onclick="playPokemonVoice('${elem}')">🔊 Suara</button>
          ${p.level < 100 ? `<button class="btn-primary" onclick="levelUpPokemon(${p.slot}, 10)">+10 Lv / Evolusi</button>` : ""}
          ${p.slot !== 1 ? `<button class="btn-secondary" onclick="makeLead(${p.slot})">Set Lead</button>` : ""}
          <button class="btn-secondary" onclick="openMovesFor(${p.slot})">Moves (${p.jmlMove}/4)</button>
          <button class="btn-ghost" onclick="depositToBox(${p.slot})">Ke PC Box</button>
          <button class="btn-danger" onclick="deletePokemon(${p.slot})">Release</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderSelectors() {
  const s1 = document.getElementById("swapSlot1");
  const s2 = document.getElementById("swapSlot2");
  const mSel = document.getElementById("movesPokemonSelect");
  const prevMovesSlot = mSel.value;

  const options = gState.party.map(
    (p) => `<option value="${p.slot}">Slot ${p.slot}: #${p.idPokemon} ${p.namaPokemon} (Lv.${p.level})</option>`
  ).join("");

  s1.innerHTML = options;
  s2.innerHTML = options;
  if (gState.party.length >= 2) s2.selectedIndex = 1;

  mSel.innerHTML = options;
  if (prevMovesSlot && gState.party.some((p) => String(p.slot) === prevMovesSlot)) {
    mSel.value = prevMovesSlot;
  }
}

function renderMovesTab() {
  const mSel = document.getElementById("movesPokemonSelect");
  const listEl = document.getElementById("movesList");
  const slot = parseInt(mSel.value, 10);
  const poke = gState.party.find((p) => p.slot === slot);

  if (!poke) {
    listEl.innerHTML = "<p>Party masih kosong.</p>";
    return;
  }
  if (!poke.moves || poke.moves.length === 0) {
    listEl.innerHTML = `<p>${poke.namaPokemon} belum mempelajari move apa pun (0/4).</p>`;
    return;
  }
  listEl.innerHTML = poke.moves.map((m) => `
    <div class="move-item">
      <div>
        <strong>#${m.idMove} ${m.namaMove}</strong>
        <div style="font-size:12px;color:#94a3b8;">${m.tipeMove} · Power ${m.power} · PP ${m.pp}</div>
      </div>
      <button class="btn-danger" onclick="removeMove(${poke.slot}, ${m.idMove})">Hapus</button>
    </div>
  `).join("");
}

function renderPcBox() {
  const grid = document.getElementById("pcBoxGrid");
  if (!gState.pcbox || gState.pcbox.length === 0) {
    grid.innerHTML = `<div class="poke-card">PC Box saat ini kosong.</div>`;
    return;
  }
  grid.innerHTML = gState.pcbox.map((p) => {
    const sprite = inferSpriteKey(p);
    const elem = detectElementKey(p.tipe, sprite);
    const meta = getElementMeta(elem);
    const evo = getEvolutionInfo(p.level, sprite);
    const layers = buildEvolutionLayers(evo.tier, elem);
    return `
      <article class="poke-card">
        <div class="poke-card-top">
          <div class="poke-thumb fx-${elem} evo-tier-${evo.tier}" style="cursor:pointer;" onclick="playPokemonVoice('${elem}')">
            <div class="evo-back-layer">${layers.back}</div>
            <div class="fx-layer">${buildElementalFxHtml(elem, true, evo.tier)}</div>
            ${renderCreatureVisual(sprite, p.namaPokemon, evo.tier)}
            <div class="evo-front-layer">${layers.front}</div>
          </div>
          <div class="poke-meta">
            <h4>Box #${p.slot} · #${p.idPokemon} ${p.namaPokemon}</h4>
            <div class="poke-sub-row">
              <span class="elem-pill elem-${elem}">${meta.icon} ${p.tipe}</span>
              <span class="evo-stage-pill">${evo.formTitle}</span>
              <span>Lv.${p.level} · HP ${p.hp}/${p.maxHP}</span>
            </div>
            <div style="font-size:12px;color:#94a3b8;">Moves: ${p.jmlMove}/4</div>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn-secondary" onclick="playPokemonVoice('${elem}')">🔊 Suara</button>
          <button class="btn-primary" onclick="withdrawFromBox(${p.slot})">Ambil ke Party (Withdraw)</button>
        </div>
      </article>
    `;
  }).join("");
}

function applyState(state, displayToast = false, playEvoSound = false) {
  gState = state;
  document.getElementById("badgeParty").textContent = `Party: ${state.partyCount}/${state.maxParty}`;
  document.getElementById("badgePcBox").textContent = `Reserve Vault: ${state.pcBoxCount}`;
  renderLobbyLead();
  renderSelectors();
  renderPartyList();
  renderMovesTab();
  renderPcBox();
  if (displayToast && state.message) {
    showToast(state.message, state.ok);
    if (!state.ok) SfxEngine.playError();
    else if (playEvoSound && state.message.includes("berevolusi")) SfxEngine.playEvolve();
    else SfxEngine.playSuccess();
  }
}

async function refreshState() {
  const state = await apiGet("/api/state");
  applyState(state, false);
}

// ============================================================================
// 6. ACTIONS
// ============================================================================
window.levelUpPokemon = async function(slot, delta) {
  const state = await apiPost("/api/party/levelup", { slot, delta });
  applyState(state, true, true);
  const p = state.party && state.party.find((x) => x.slot === slot);
  if (p) {
    setTimeout(() => SfxEngine.playCuteCry(detectElementKey(p.tipe, p.sprite)), 320);
  }
};

window.makeLead = async function(slot) {
  SfxEngine.playClick();
  const state = await apiPost("/api/party/swap", { slot1: slot, slot2: 1 });
  applyState(state, true);
  if (state.party && state.party.length > 0) {
    const lead = state.party[0];
    setTimeout(() => SfxEngine.playCuteCry(detectElementKey(lead.tipe, lead.sprite)), 140);
  }
};

window.deletePokemon = async function(slot) {
  SfxEngine.playClick();
  const state = await apiPost("/api/party/delete", { slot });
  applyState(state, true);
};

window.depositToBox = async function(slot) {
  SfxEngine.playClick();
  const state = await apiPost("/api/pcbox/deposit", { slot });
  applyState(state, true);
};

window.withdrawFromBox = async function(index) {
  SfxEngine.playClick();
  const state = await apiPost("/api/pcbox/withdraw", { index });
  applyState(state, true);
};

window.openMovesFor = function(slot) {
  SfxEngine.playTab();
  switchTab("moves");
  document.getElementById("movesPokemonSelect").value = String(slot);
  renderMovesTab();
};

window.removeMove = async function(slot, idMove) {
  SfxEngine.playClick();
  const state = await apiPost("/api/moves/delete", { slot, idMove });
  applyState(state, true);
};

// ============================================================================
// 7. PREVIEW KARAKTER + EVOLUSI TIAP KELIPATAN 10 + EFEK ELEMEN + SUARA IMUT
// ============================================================================
function updateAddPreview(triggerEvoFx = false) {
  const spriteKey = document.getElementById("addSprite").value;
  const id = document.getElementById("addId").value || "?";
  const nama = document.getElementById("addNama").value.trim() || "Pokemon Baru";
  const tipe = document.getElementById("addTipe").value;
  const lvl = Math.max(1, Math.min(100, parseInt(document.getElementById("addLevel").value, 10) || 1));
  const elem = detectElementKey(tipe, spriteKey);
  const meta = getElementMeta(elem);
  const evo = getEvolutionInfo(lvl, spriteKey);
  const layers = buildEvolutionLayers(evo.tier, elem);

  const stageEl = document.getElementById("addPreviewStage");
  stageEl.className = `preview-stage fx-${elem} evo-tier-${evo.tier}`;
  document.getElementById("addPreviewEvoBack").innerHTML = layers.back;
  document.getElementById("addPreviewEvoFront").innerHTML = layers.front;
  document.getElementById("addPreviewFx").innerHTML = buildElementalFxHtml(elem, false, evo.tier);
  const previewBox = document.getElementById("addPreviewSprite");
  if (!preview3DViewer || preview3DViewer.container !== previewBox) {
    preview3DViewer = new Mythic3DReliefController(previewBox, { depthScale: 0.34, rimColor: meta.rim });
  }
  preview3DViewer.setCreature(getEvolutionImageSrc(spriteKey, evo.tier), meta.rim);
  document.getElementById("previewEvoTag").textContent = evo.label;
  document.getElementById("previewName").textContent = nama === "Pokemon Baru" ? meta.label : nama;
  document.getElementById("previewDetails").textContent = `${meta.icon} #${id} · Lv.${lvl} · ${tipe}`;

  document.querySelectorAll(".lvl-pill-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lv === String(lvl));
  });

  if (triggerEvoFx && evo.tier !== lastPreviewTier) {
    stageEl.classList.remove("evo-flash-burst");
    void stageEl.offsetWidth;
    stageEl.classList.add("evo-flash-burst");
    if (evo.tier > lastPreviewTier) {
      SfxEngine.playEvolve();
      setTimeout(() => SfxEngine.playCuteCry(elem), 320);
    } else {
      SfxEngine.playCuteCry(elem);
    }
  }
  lastPreviewTier = evo.tier;

  document.querySelectorAll(".sprite-tile").forEach((tile) => {
    tile.classList.toggle("selected", tile.dataset.key === spriteKey);
  });
}

function initSpriteGrid() {
  const grid = document.getElementById("spriteQuickGrid");
  grid.innerHTML = CHARACTER_ROSTER.map((s) => `
    <button type="button" class="sprite-tile" data-key="${s.key}" title="${s.label} (${s.defaultTipe})">
      ${renderCreatureVisual(s.key, s.label, 0)}
      <span>${s.defaultTipe}</span>
    </button>
  `).join("");

  grid.querySelectorAll(".sprite-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const chosen = CHARACTER_ROSTER.find((c) => c.key === tile.dataset.key);
      document.getElementById("addSprite").value = tile.dataset.key;
      if (chosen) {
        document.getElementById("addTipe").value = chosen.defaultTipe;
        SfxEngine.playCuteCry(chosen.elem);
      } else {
        SfxEngine.playClick();
      }
      updateAddPreview(false);
    });
  });

  document.getElementById("btnPreviewCry").addEventListener("click", () => {
    const spriteKey = document.getElementById("addSprite").value;
    const tipe = document.getElementById("addTipe").value;
    SfxEngine.playCuteCry(detectElementKey(tipe, spriteKey));
  });

  document.getElementById("addTipe").addEventListener("change", () => {
    const elem = detectElementKey(document.getElementById("addTipe").value, "");
    document.getElementById("addSprite").value = getElementMeta(elem).key;
    SfxEngine.playCuteCry(elem);
    updateAddPreview(false);
  });

  const numLevel = document.getElementById("addLevel");
  const sliderLevel = document.getElementById("addLevelSlider");

  numLevel.addEventListener("input", () => {
    const val = Math.max(1, Math.min(100, parseInt(numLevel.value, 10) || 1));
    sliderLevel.value = String(val);
    updateAddPreview(true);
  });
  sliderLevel.addEventListener("input", () => {
    numLevel.value = sliderLevel.value;
    updateAddPreview(true);
  });

  document.querySelectorAll(".lvl-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lv = btn.dataset.lv;
      numLevel.value = lv;
      sliderLevel.value = lv;
      updateAddPreview(true);
    });
  });

  ["addSprite", "addId", "addNama"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => updateAddPreview(false));
    document.getElementById(id).addEventListener("change", () => updateAddPreview(false));
  });
  updateAddPreview(false);
}

// ============================================================================
// 8. MODAL, TABS, & EVENT WIRING
// ============================================================================
function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".tab-content").forEach((c) => c.classList.toggle("active", c.id === "tab-" + tabName));
}

document.getElementById("btnOpenManagement").addEventListener("click", () => {
  SfxEngine.playClick();
  tryStartBgm();
  document.getElementById("mgmtModal").classList.remove("hidden");
  refreshState();
});

document.getElementById("btnCloseManagement").addEventListener("click", () => {
  SfxEngine.playClick();
  document.getElementById("mgmtModal").classList.add("hidden");
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    SfxEngine.playTab();
    switchTab(btn.dataset.tab);
  });
});

document.getElementById("btnSwap").addEventListener("click", async () => {
  SfxEngine.playClick();
  const slot1 = document.getElementById("swapSlot1").value;
  const slot2 = document.getElementById("swapSlot2").value;
  const state = await apiPost("/api/party/swap", { slot1, slot2 });
  applyState(state, true);
});

document.getElementById("btnSortDesc").addEventListener("click", async () => {
  SfxEngine.playClick();
  const state = await apiPost("/api/party/sort", { order: "desc" });
  applyState(state, true);
});

document.getElementById("btnSortAsc").addEventListener("click", async () => {
  SfxEngine.playClick();
  const state = await apiPost("/api/party/sort", { order: "asc" });
  applyState(state, true);
});

document.getElementById("btnSearch").addEventListener("click", async () => {
  SfxEngine.playClick();
  const q = document.getElementById("searchInput").value.trim();
  const res = await apiGet("/api/search?q=" + encodeURIComponent(q));
  renderPartyList(res.results);
});

document.getElementById("btnResetSearch").addEventListener("click", () => {
  SfxEngine.playClick();
  document.getElementById("searchInput").value = "";
  renderPartyList();
});

document.getElementById("movesPokemonSelect").addEventListener("change", () => {
  SfxEngine.playClick();
  renderMovesTab();
});

document.getElementById("addPokemonForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const params = {
    id: document.getElementById("addId").value,
    nama: document.getElementById("addNama").value.trim(),
    tipe: document.getElementById("addTipe").value.trim(),
    level: document.getElementById("addLevel").value,
    maxHP: document.getElementById("addMaxHp").value,
    hp: document.getElementById("addHp").value,
    pos: document.getElementById("addPos").value,
    sprite: document.getElementById("addSprite").value,
    moveId: document.getElementById("addMoveId").value,
    moveNama: document.getElementById("addMoveNama").value.trim(),
    moveTipe: document.getElementById("addMoveTipe").value.trim(),
    movePower: document.getElementById("addMovePower").value,
    movePP: document.getElementById("addMovePP").value,
    toBox: "0"
  };

  const state = await apiPost("/api/party/add", params);
  if (state.full) {
    SfxEngine.playError();
    pendingAddParams = params;
    document.getElementById("fullConfirmModal").classList.remove("hidden");
    return;
  }
  applyState(state, true);
  if (state.ok) {
    setTimeout(() => SfxEngine.playCuteCry(detectElementKey(params.tipe, params.sprite)), 250);
    document.getElementById("addNama").value = "";
    document.getElementById("addId").value = String(parseInt(params.id, 10) + 1);
    updateAddPreview(false);
    switchTab("party");
  }
});

document.getElementById("btnConfirmToBox").addEventListener("click", async () => {
  SfxEngine.playClick();
  document.getElementById("fullConfirmModal").classList.add("hidden");
  if (!pendingAddParams) return;
  pendingAddParams.toBox = "1";
  const state = await apiPost("/api/party/add", pendingAddParams);
  pendingAddParams = null;
  applyState(state, true);
  if (state.ok) switchTab("pcbox");
});

document.getElementById("btnCancelToBox").addEventListener("click", () => {
  SfxEngine.playClick();
  pendingAddParams = null;
  document.getElementById("fullConfirmModal").classList.add("hidden");
});

document.getElementById("addMoveForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const slot = document.getElementById("movesPokemonSelect").value;
  const state = await apiPost("/api/moves/add", {
    slot,
    idMove: document.getElementById("mId").value,
    namaMove: document.getElementById("mNama").value.trim(),
    tipeMove: document.getElementById("mTipe").value.trim(),
    power: document.getElementById("mPower").value,
    pp: document.getElementById("mPP").value
  });
  applyState(state, true);
  if (state.ok) {
    document.getElementById("mNama").value = "";
  }
});

// ============================================================================
// 9. LOADING SCREEN: MYTHIC CREATURE ARENA + PARTIKEL CAHAYA + TOMBOL START
// ============================================================================
let loadingSparklesRaf = null;
function drawScenicParkCanvas() {
  const canvas = document.getElementById("loadingScenicCanvas");
  if (!canvas || loadingSparklesRaf) return;
  const ctx = canvas.getContext("2d");
  const sparks = Array.from({ length: 28 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: 0.25 + ((i * 41) % 60) / 100,
    r: 1.5 + (i % 3) * 1.1,
    sp: 0.0004 + (i % 4) * 0.00025,
    ph: i * 0.65
  }));

  function frame(now) {
    const screen = document.getElementById("loadingScreen");
    if (!screen || screen.classList.contains("hidden")) {
      loadingSparklesRaf = null;
      return;
    }
    const w = (canvas.width = canvas.clientWidth || window.innerWidth);
    const h = (canvas.height = canvas.clientHeight || window.innerHeight);
    ctx.clearRect(0, 0, w, h);
    const t = now * 0.001;
    sparks.forEach((s) => {
      const py = ((s.y - t * s.sp) % 0.85 + 0.85) % 0.85 + 0.08;
      const px = s.x + Math.sin(t + s.ph) * 0.015;
      const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.ph));
      const grd = ctx.createRadialGradient(px * w, py * h, 0, px * w, py * h, s.r * 3.5);
      grd.addColorStop(0, `rgba(254, 249, 195, ${alpha})`);
      grd.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(px * w, py * h, s.r * 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
    loadingSparklesRaf = requestAnimationFrame(frame);
  }
  loadingSparklesRaf = requestAnimationFrame(frame);
}

function initLoadingScreen() {
  const screenEl = document.getElementById("loadingScreen");
  const qp = new URLSearchParams(window.location.search);
  if (qp.get("lobby") === "1") {
    screenEl.classList.add("hidden");
    const openTab = qp.get("tab");
    if (openTab) {
      document.getElementById("mgmtModal").classList.remove("hidden");
      switchTab(openTab);
    }
    return;
  }
  drawScenicParkCanvas();
  window.addEventListener("resize", drawScenicParkCanvas);

  const fillEl = document.getElementById("loadingProgressFill");
  const pctEl = document.getElementById("loadingPercentText");
  const statusEl = document.getElementById("loadingStatusText");
  const barBox = document.getElementById("loadingBarBox");
  const btnStart = document.getElementById("btnStartGame");

  // Tidak memutar suara Pokemon di Loading Screen maupun saat masuk Home/Lobby
  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + 4);
    fillEl.style.width = progress + "%";
    pctEl.textContent = progress + "%";
    if (progress >= 40 && progress < 80) {
      statusEl.textContent = "Menyiapkan Karakter 3D & Efek Elemen...";
    } else if (progress >= 80 && progress < 100) {
      statusEl.textContent = "Menghubungkan ke Arena Lobby...";
    }
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        barBox.classList.add("hidden");
        btnStart.classList.remove("hidden");
      }, 220);
    }
  }, 55);

  btnStart.addEventListener("click", () => {
    SfxEngine.stopCurrentCry();
    SfxEngine.playStart();
    setTimeout(() => tryStartBgm(), 260);

    screenEl.classList.add("fade-out");
    setTimeout(() => {
      screenEl.classList.add("hidden");
    }, 560);
  });
}

// Init
initLoadingScreen();
mountTrainer3DAvatar();
initSpriteGrid();
refreshState();
