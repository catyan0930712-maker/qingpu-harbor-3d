"use strict";
const T = THREE,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  pi = Math.PI,
  tau = 2 * pi,
  { sin, cos, abs, min, max, sqrt, pow } = Math,
  cl = (x) => max(0, min(1, x)),
  mix = (a, b, t) => a + (b - a) * t,
  sm = (x) => ((x = cl(x)), x * x * (3 - 2 * x)),
  pulse = (t, a, b, c, d) => sm((t - a) / (b - a)) * (1 - sm((t - c) / (d - c)));
let seed = 7143;
function R(a = 0, b = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return mix(a, b, seed / 4294967296);
}
const pick = (a) => a[Math.floor(R(0, a.length))],
  C = (c) => new T.Color(c),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(30, 1, 0.035, 180),
  ren = new T.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
document.body.append(ren.domElement);
ren.shadowMap.enabled = true;
ren.shadowMap.type = T.PCFSoftShadowMap;
ren.localClippingEnabled = true;
const anim = [],
  wet = [],
  ink = 0x294555,
  navy = 0x214c66,
  iv = 0xfff5db,
  white = 0xfafff7,
  red = 0xf14d32,
  blue = 0x1879ae,
  gold = 0xffb62d,
  teal = 0x148784,
  rust = 0xad5131,
  wood = 0xb67549,
  steel = 0x758d93,
  black = 0x20333d,
  glass = new T.MeshPhongMaterial({
    color: 0x89e6f4,
    opacity: 0.16,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    shininess: 80,
  });
const hemi = new T.HemisphereLight(0xd8f1ff, 0xb7d9eb, 1.69),
  sun = new T.DirectionalLight(0xffedc2, 2.08);
scene.add(hemi, sun);
sun.position.set(14, 20, -8);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 0.1, far: 70 });
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.00028;
sun.shadow.normalBias = 0.013;
sun.shadow.radius = 2;
scene.fog = new T.FogExp2(0xd3f1f5, 0.003);
const sky = new T.Mesh(
  new T.SphereGeometry(120, 32, 16),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    vertexShader:
      "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 d;void main(){vec3 q=normalize(d);float a=smoothstep(-.85,.43,q.y+.12*q.x);vec3 c=mix(vec3(.47,.77,.83),vec3(.81,.94,.92),smoothstep(-1.,-.38,q.y));c=mix(c,vec3(.32,.76,.91),smoothstep(-.32,.58,q.y));c+=.046*sin(q.x*4.+q.z*3.)+.024*sin(q.y*25.+q.x*3.);float cloud=sin(q.x*7.+q.z*12.)+.72*sin(q.y*54.+q.x*3.)+.31*sin(q.y*117.+q.z*13.);c=mix(c,vec3(.98,1.,.97),.23*smoothstep(.62,1.3,cloud)*smoothstep(-.6,.05,q.y));c+=.08*pow(max(0.,dot(q,normalize(vec3(-.4,.2,-.8)))),5.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
  }),
);
scene.add(sky);
function put(p, o, x = 0, y = 0, z = 0) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
const G = (p, ...v) => put(p, new T.Group(), ...v),
  world = G(scene),
  mats = new Map();
function mat(c) {
  if (c?.isMaterial) return c;
  if (!mats.has(c))
    mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.78, side: T.DoubleSide }));
  return mats.get(c);
}
const flat = (c, opacity = 1) =>
    new T.MeshBasicMaterial({
      color: c,
      side: T.DoubleSide,
      transparent: opacity < 1,
      opacity,
      depthWrite: opacity >= 1,
    }),
  edgeMat = new T.LineBasicMaterial({ color: 0x203e51, transparent: true, opacity: 0.52, depthWrite: false });
function M(p, g, c, x = 0, y = 0, z = 0, e = false) {
  let o = put(p, new T.Mesh(g, mat(c)), x, y, z);
  o.castShadow = o.receiveShadow = !o.material.transparent;
  if (e) o.add(new T.LineSegments(new T.EdgesGeometry(g, 24), edgeMat));
  return o;
}
const cube = new T.BoxGeometry(),
  ball = new T.SphereGeometry(1, 14, 9),
  ico = new T.DodecahedronGeometry(1),
  unitEdge = new T.EdgesGeometry(cube);
function B(p, x, y, z, w, h, d, c, e = false) {
  let o = M(p, cube, c, x, y, z);
  o.scale.set(w, h, d);
  if (e) o.add(new T.LineSegments(unitEdge, edgeMat));
  return o;
}
function S(p, x, y, z, a, b, d, c, low = false) {
  let o = M(p, low ? ico : ball, c, x, y, z);
  o.scale.set(a, b, d);
  return o;
}
function Y(p, x, y, z, r, h, c, rt = r, n = 16, e = false) {
  return M(p, new T.CylinderGeometry(rt, r, h, n), c, x, y, z, e);
}
function rod(p, a, b, r, c, r2 = r, n = 8) {
  a = V(...a);
  b = V(...b);
  let v = b.clone().sub(a),
    o = Y(p, ...a.addScaledVector(v, 0.5).toArray(), r, v.length(), c, r2, n);
  o.quaternion.setFromUnitVectors(V(0, 1), v.normalize());
  return o;
}
function ring(p, x, y, z, r, t, c, axis = "z", n = 24) {
  let o = M(p, new T.TorusGeometry(r, t, 7, n), c, x, y, z);
  if (axis == "y") o.rotation.x = pi / 2;
  if (axis == "x") o.rotation.y = pi / 2;
  return o;
}
function tube(p, pts, r, c, n = 18) {
  return M(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((q) => V(...q))), n, r, 6), c);
}
function geo(v, idx, uv) {
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(v.flat(), 3));
  if (idx) g.setIndex(idx);
  if (uv) g.setAttribute("uv", new T.Float32BufferAttribute(uv.flat(), 2));
  g.computeVertexNormals();
  return g;
}
function quad(p, a, b, c, d, m) {
  return M(
    p,
    geo(
      [a, b, c, d],
      [0, 1, 2, 0, 2, 3],
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ],
    ),
    m,
  );
}
function texture(w, h, draw) {
  let a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  draw(a.getContext("2d"), w, h);
  let t = new T.CanvasTexture(a);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function paint(w, h, draw, lit = true) {
  let opt = { map: texture(w, h, draw), side: T.DoubleSide };
  return lit ? new T.MeshStandardMaterial(opt) : new T.MeshBasicMaterial(opt);
}
function sign(p, x, y, z, w, h, lines, bg = "#fff9df", fg = "#175568", size = 0) {
  let W = 512,
    H = Math.max(48, Math.round((W * h) / w)),
    s = lines.split("|"),
    m = paint(W, H, (c) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = fg;
      c.lineWidth = 4;
      c.strokeRect(7, 7, W - 14, H - 14);
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font =
        "bold " +
        (size || Math.min(H / (s.length + 0.5), (455 / Math.max(...s.map((q) => q.length))) * 1.22)) +
        'px "Yu Gothic", "Microsoft YaHei",sans-serif';
      s.forEach((l, i) => c.fillText(l, W / 2, (H * (i + 0.5)) / s.length, 462));
      for (let i = 0; i < 600; i++) {
        c.fillStyle = "#ffefc933";
        c.fillRect(R(0, W), R(0, H), R(1, 6), R(1, 3));
      }
    });
  return M(p, new T.PlaneGeometry(w, h), m, x, y, z);
}
const shade = new T.MeshBasicMaterial({
  map: texture(128, 128, (c) => {
    let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#10364a99");
    g.addColorStop(1, "#10364a00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  }),
  transparent: true,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2,
});
function shadow(p, x, y, z, w, d) {
  let o = M(p, new T.PlaneGeometry(w, d), shade, x, y, z);
  o.rotation.x = -pi / 2;
  return o;
}
// Bake fixed subassemblies in local coordinates. Moving groups keep their own transforms.
function moving(p, ...v) {
  let g = G(p, ...v);
  g.userData.mobile = true;
  return g;
}
const vc = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.76, side: T.DoubleSide });
function bake(root) {
  root.updateWorldMatrix(true, true);
  let inv = root.matrixWorld.clone().invert(),
    sets = new Map(),
    remove = [];
  function collect(o) {
    if (o.userData.loose) return;
    if (o !== root && o.userData.mobile) {
      bake(o);
      return;
    }
    if (o.isMesh || o.isLineSegments) {
      let m = o.material,
        plain = m.isMeshStandardMaterial && !m.map && !m.transparent && m !== vc && !m.userData.unique,
        key = plain ? vc : m;
      if (!sets.has(key)) sets.set(key, { v: [], n: [], u: [], c: [], i: [], line: o.isLineSegments });
      let a = sets.get(key),
        g = o.geometry,
        at = g.attributes,
        k = a.v.length / 3,
        mm = inv.clone().multiply(o.matrixWorld),
        nm = new T.Matrix3().getNormalMatrix(mm),
        q = V();
      for (let i = 0; i < at.position.count; i++) {
        q.fromBufferAttribute(at.position, i).applyMatrix4(mm);
        a.v.push(q.x, q.y, q.z);
        if (at.normal) {
          q.fromBufferAttribute(at.normal, i).applyNormalMatrix(nm);
          a.n.push(q.x, q.y, q.z);
        }
        if (m.map) a.u.push(at.uv?.getX(i) || 0, at.uv?.getY(i) || 0);
        if (plain) a.c.push(m.color.r, m.color.g, m.color.b);
      }
      for (let i = 0; i < (g.index?.count || at.position.count); i++)
        a.i.push(k + (g.index ? g.index.getX(i) : i));
      remove.push(o);
    }
    o.children.forEach(collect);
  }
  collect(root);
  for (let o of remove) o.removeFromParent();
  for (let [m, a] of sets) {
    let g = new T.BufferGeometry();
    for (let [key, val, n] of [
      ["position", a.v, 3],
      ["normal", a.n, 3],
      ["uv", a.u, 2],
      ["color", a.c, 3],
    ])
      if (val.length) g.setAttribute(key, new T.Float32BufferAttribute(val, n));
    g.setIndex(a.i);
    if (a.line) root.add(new T.LineSegments(g, m));
    else M(root, g, m);
  }
}
const gust = (t, x, z) => pulse((t + 60 + 0.31 * x + 0.13 * z) % 20, 7, 8.6, 10, 13),
  cloud = (t, x = 0) => pulse(t, 30 + x * 0.23, 34 + x * 0.23, 36 + x * 0.23, 41 + x * 0.23);
const glow = flat(0xfff7ad),
  frost = flat(0xeaffff, 0.68);
function tire(p, x, y, z, r, axis = "z") {
  ring(p, x, y, z, r * 0.73, r * 0.27, black, axis);
  ring(p, x, y, z, r * 0.76, r * 0.195, 0x39484e, axis);
}
function buoyRing(p, x, y, z, r, axis = "z") {
  let g = G(p, x, y, z);
  if (axis == "x") g.rotation.y = pi / 2;
  ring(g, 0, 0, 0, r * 0.79, r * 0.21, red);
  ring(g, 0, 0, 0, r * 1.09, r * 0.027, iv);
  for (let i = 0; i < 4; i++) {
    let o = M(g, new T.TorusGeometry(r * 0.79, r * 0.22, 9, 5, 0.37), white);
    o.rotation.z = (i * pi) / 2 - 0.185;
  }
}
function crate(p, x, y, z, c = blue, w = 0.67) {
  let g = G(p, x, y, z);
  g.scale.setScalar(w / 0.67);
  B(g, 0, 0.035, 0, 0.64, 0.07, 0.44, c);
  for (let s of [-1, 1])
    for (let [a, b, d, f] of [
      [0, s * 0.215, 0.67, 0.035],
      [s * 0.315, 0, 0.04, 0.46],
    ]) {
      B(g, a, 0.16, b, d, 0.23, f, c);
      B(g, a, 0.285, b, d + 0.035, 0.045, f + 0.025, c, true);
    }
  for (let i = -3; i <= 3; i++)
    for (let s of [-1, 1]) B(g, i * 0.08, 0.17, s * 0.235, 0.012, 0.19, 0.009, c === blue ? 0x0a567f : steel);
  return g;
}
function stack(p, x, y, z, n, c) {
  for (let i = 0; i < n; i++) crate(p, x + R(-0.03, 0.03), y + i * 0.296, z, c).rotation.y = R(-0.09, 0.09);
}
function beam(p, x, y, z, h, dx) {
  let m = flat(0xffe79c, 0.06),
    o = Y(p, x, y - h / 2, z, 0.43, h, m, 0.23, 12);
  o.rotation.z = dx;
  anim.push((t) => (m.opacity = 0.056 * (1 - cloud(t, x) * 0.91) * (0.9 + 0.1 * sin(t))));
}
function shimmer(p, x, y, z, w, d) {
  let m = new T.MeshBasicMaterial({
    map: texture(256, 256, (c) => {
      for (let i = 0; i < 150; i++) {
        c.fillStyle = "#c1ffff83";
        c.beginPath();
        c.ellipse(R(0, 256), R(0, 256), R(3, 21), R(0.6, 2), R(-0.35, 0.35), 0, tau);
        c.fill();
      }
    }),
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  });
  let o = M(p, new T.PlaneGeometry(w, d), m, x, y, z);
  o.rotation.x = pi / 2;
  m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  anim.push((t) => {
    m.map.offset.set(0.15 * sin(t), t * 0.07);
    m.opacity = 0.6 + 0.22 * sin(2 * t);
  });
}
