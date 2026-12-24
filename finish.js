// Small fittings, local contact shadows, and hand-painted details.
const groundShadow = shadow(scene, 2, D - 0.57, -2, 53, 53);
groundShadow.material = shade.clone();
groundShadow.material.opacity = 0.58;
const glint = flat(0xfff6c1, 0.82);
for (let [x, z] of [
  [-5.5, -5.7],
  [-6, -5],
  [-5.3, 1.7],
  [4.74, -7],
  [-2.52, 10.72],
  [-3.61, 8.64],
  [-6.94, -3.06],
  [-4.92, -0.94],
])
  shadow(world, x, H + 0.013, z, 2.15, 1.27);
for (let [x, z] of poles) shadow(world, x, H + 0.014, z, 1.2, 1.2);
for (let x of [-2, -1.25, -0.5, 1.6]) shadow(wh, x, 0.105, x > 1 ? 1.28 : 0.08, 1.6, 1.72);
for (let x of [-1.1, 0.44, 1.63]) shadow(wait, x, 0.095, -0.42, 1.62, 1.2);
let pawShadow = shadow(scene, 0, H + 0.012, 0, 1.22, 0.68);
anim.push((t) => {
  pawShadow.position.copy(cat.position);
  pawShadow.position.y += 0.011;
  pawShadow.rotation.z = -cat.rotation.y;
});
for (let i = 0; i < 4; i++) {
  let o = shadow(waterGroup, 0, 0.047, 0, 3.5, 6.3);
  o.renderOrder = 4;
  o.material = shade.clone();
  o.material.opacity = 0.57;
  anim.push((t) => {
    let b = fleet[i].g;
    o.position.set(b.position.x, 0.046, b.position.z);
    o.rotation.set(-pi / 2, b.rotation.y, 0, "YXZ");
    o.scale.setScalar(b.scale.x);
  });
}
function coil(p, x, y, z, r) {
  for (let k = 0; k < 5; k++) {
    let pts = [];
    for (let i = 0; i <= 32; i++) {
      let a = (i * pi) / 16,
        s = r - 0.026 * k + 0.009 * sin(3 * a + k);
      pts.push([x + s * cos(a), y + 0.02 + 0.007 * k, z + s * sin(a)]);
    }
    tube(p, pts, 0.017, 0xc28c52, 36);
  }
  tube(
    p,
    [
      [x + r, y + 0.019, z],
      [x + r + 0.15, y + 0.026, z - 0.11],
      [x + r + 0.3, y + 0.023, z + 0.08],
    ],
    0.016,
    wood,
  );
}
coil(world, -4.91, H, 3.1, 0.29);
coil(world, -2.5, H, 7.71, 0.25);
coil(world, 4.5, H, -6.59, 0.26);
for (let [x, z, a] of [
  [-3.936, 1, pi / 2],
  [-3.936, 5.2, pi / 2],
  [0.575, 9.2, pi / 2],
  [0.575, 11.5, pi / 2],
  [1, -5.93, 0],
  [5, -5.93, 0],
  [-1, 6.93, pi],
]) {
  let g = G(world, x, 0.77, z);
  g.rotation.y = a;
  B(g, 0, 0, 0, 0.23, 0.25, 0.046, rusty, true);
  ring(g, 0, -0.13, 0.068, 0.127, 0.024, black);
  ring(g, 0, 0, 0.045, 0.057, 0.019, rust, "x");
  for (let s of [-1, 1]) Y(g, s * 0.079, 0.079, 0.032, 0.019, 0.028, steel).rotation.x = pi / 2;
}
for (let z of [-2.35, 1.72, 4.55]) {
  tire(world, -3.84, 0.55, z, 0.33, "x");
  tube(
    world,
    [
      [-4.1, 1.19, z - 0.18],
      [-3.88, 1.12, z],
      [-3.83, 0.76, z],
    ],
    0.021,
    wood,
  );
}
// Lobster pots, slatted pallets, drainage channels, mooring ropes and painted berth numbers.
function pot(x, z) {
  let g = G(world, x, H, z);
  shadow(g, 0, 0.006, 0, 1.3, 1.1);
  for (let y of [0.04, 0.22, 0.48]) ring(g, 0, y, 0, 0.41 - y * 0.18, 0.018, ink, "y");
  for (let i = 0; i < 16; i++) {
    let a = (tau * i) / 16;
    rod(g, [0.41 * cos(a), 0.03, 0.41 * sin(a)], [0.32 * cos(a), 0.48, 0.32 * sin(a)], 0.009, teal);
    rod(g, [0.32 * cos(a), 0.48, 0.32 * sin(a)], [0.14 * cos(a), 0.44, 0.14 * sin(a)], 0.008, wood);
  }
  ring(g, 0, 0.44, 0, 0.14, 0.015, wood, "y");
  S(g, 0.36, 0.25, 0, 0.09, 0.09, 0.09, red);
}
pot(-6.17, 5.92);
pot(-6.94, 5.6);
pot(-6.06, 5.02);
for (let [x, z] of [
  [-5.74, 10.81],
  [-6.1, -0.3],
  [-10.59, 2.07],
]) {
  for (let i = -3; i <= 3; i++) B(world, x + i * 0.18, H + 0.11, z, 0.15, 0.067, 0.98, wood, true);
  for (let s of [-1, 1]) B(world, x, H + 0.05, z + s * 0.37, 1.26, 0.098, 0.1, 0x98633c);
  shadow(world, x, H + 0.005, z, 1.8, 1.56);
}
for (let [x, z] of [
  [-3.17, 11.5],
  [-5.96, 3.09],
  [-5.88, -2.44],
  [0.3, -6.83],
  [4.94, -8.64],
]) {
  B(world, x, H + 0.005, z, 0.66, 0.012, 0.38, black, true);
  for (let i = 0; i < 12; i++) B(world, x - 0.303 + 0.055 * i, H + 0.014, z, 0.018, 0.012, 0.34, steel);
}
for (let [x, z, id] of [
  [-4.92, 4.52, "01"],
  [-4.87, -2.25, "02"],
  [2.55, -6.93, "03"],
]) {
  let m = paint(256, 128, (c, w, h) => {
    c.fillStyle = "#fff2bb";
    c.font = "bold 110px Arial";
    c.fillText(id, 46, 103);
    for (let i = 0; i < 740; i++) c.clearRect(R(0, w), R(0, h), R(1, 5), R(1, 4));
  });
  m.transparent = true;
  m.depthWrite = false;
  let o = M(world, new T.PlaneGeometry(0.86, 0.47), m, x, H + 0.014, z);
  o.rotation.x = -pi / 2;
}
for (let i = 0; i < 4; i++) {
  let x = -6.94 + i * 0.78;
  Y(world, x, H + 0.39, 10.98, 0.11, 0.78, teal);
  Y(world, x, H + 0.75, 10.98, 0.12, 0.13, iv);
  if (i > 0)
    tube(
      world,
      [
        [x - 0.78, H + 0.65, 10.98],
        [x - 0.39, H + 0.48, 10.98],
        [x, H + 0.65, 10.98],
      ],
      0.018,
      ink,
    );
}
// Clusters of hydrangeas and coastal weeds soften the transition to the hill.
for (let i = 0; i < 33; i++) {
  let x = i < 18 ? R(-11.7, -7.4) : R(-11.55, -10.87),
    z = i < 18 ? R(-2.9, -1.45) : R(-1.4, 3.3);
  for (let j = 0; j < 6; j++)
    S(
      world,
      x + R(-0.18, 0.18),
      H + R(0.08, 0.32),
      z + R(-0.19, 0.19),
      0.12,
      0.18,
      0.1,
      pick([0x438446, 0x7ca947, 0x367558]),
      true,
    ).rotation.z = R(-1, 1);
  for (let j = 0; j < 3; j++)
    S(
      world,
      x + R(-0.14, 0.14),
      H + R(0.28, 0.52),
      z + R(-0.13, 0.13),
      0.095,
      0.078,
      0.1,
      pick([0xa5b8ff, 0x778ede, 0xb5a5ef, 0xf2f0ff]),
      true,
    );
}
for (let i = 0; i < 150; i++) {
  let x = R(-11.8, -6.8),
    z = R(-11.6, -3),
    y = 1.13 + max(0, 3.12 - 0.72 * Math.hypot(x + 9, z + 8.7));
  S(world, x, y + 0.86, z, 0.19, 0.18, 0.22, pick([0x78ae39, 0xb5cd4d, 0x429951]), true);
}
for (let i = 0; i < 14; i++) {
  let x = R(-11.64, -7.33);
  S(world, x, H + 0.17, -1.29 + R(-0.11, 0.3), 0.33, 0.29, 0.29, stone, true);
}
// Dial graduations, lamps, invoices, cooler hardware and a small catch on ice.
for (let i = 0; i < 33; i++) {
  let a = (i * tau) / 33;
  rod(
    wh,
    [1.61 + 0.176 * cos(a), 0.99 + 0.176 * sin(a), 1.225],
    [1.61 + 0.2 * cos(a), 0.99 + 0.2 * sin(a), 1.225],
    0.0035,
    ink,
  );
}
sign(wh, 1.61, 0.91, 1.228, 0.14, 0.045, "kg");
B(wh, 1.51, 0.99, -0.953, 0.48, 0.036, 0.06, ink, true);
sign(wh, 1.51, 0.71, -0.958, 0.46, 0.21, "製 氷", "#247c94", "#ffffff");
for (let x of [-1.55, 1.55]) {
  rod(wh, [x, 3.47, 0], [x, 3.02, 0], 0.012, ink);
  Y(wh, x, 2.96, 0, 0.23, 0.12, teal, 0.06);
  S(wh, x, 2.89, 0, 0.13, 0.041, 0.13, glow);
}
for (let j = 0; j < 2; j++) {
  crate(wh, -0.37 + j * 0.73, 0.101, 1.48, blue);
  for (let i = 0; i < 14; i++)
    B(wh, R(-0.63, -0.11) + j * 0.73, 0.31, R(1.33, 1.64), 0.055, 0.046, 0.054, frost).rotation.y = R(0, 6);
  for (let i = 0; i < 3; i++) {
    let x = -0.37 + j * 0.73,
      z = 1.36 + i * 0.12;
    S(wh, x, 0.347, z, 0.165, 0.049, 0.05, 0x9cc4ce);
    rod(wh, [x - 0.22, 0.347, z], [x - 0.11, 0.347, z], 0.053, steel, 0.006, 4);
    S(wh, x + 0.113, 0.38, z, 0.011, 0.011, 0.011, ink);
  }
}
for (let x of [-1.71, 1.67]) {
  B(wait, x, 2.26, -1.745, 0.28, 0.11, 0.042, glow, true);
}
sign(wait, 1.53, 1.73, -1.754, 0.58, 0.83, "夏 祭 り|七 月 二 十 日", "#194f73", "#fff2c0");
for (let j = 0; j < 2; j++) {
  let x = j ? 0.25 : -1.33;
  B(wait, x, 0.622, -0.39, 0.36, 0.044, 0.26, j ? navy : rust, true);
  B(wait, x, 0.647, -0.39, 0.33, 0.012, 0.24, iv);
}
for (let [i, { g }] of fleet.entries()) {
  if (i === 3) continue;
  coil(g, -0.4, 0.76, 1.2, 0.19);
  for (let s of [-1, 1]) {
    for (let z of [-1.95, 1.07]) {
      B(g, s * 0.72, z > 0 ? 0.82 : 0.716, z, 0.074, 0.08, 0.21, steel, true);
    }
    for (let j = 0; j < 11; j++) {
      let z = R(-0.65, 0.62);
      S(g, s * 1.036, 0.71, z, 0.012, 0.013, 0.013, glint);
    }
  }
  let photo = paint(256, 180, (c, w, h) => {
    c.fillStyle = "#fff8e7";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#83cbe0";
    c.fillRect(12, 12, 232, 146);
    c.fillStyle = "#277f9d";
    c.fillRect(12, 99, 232, 59);
    c.fillStyle = "#e29361";
    c.beginPath();
    c.ellipse(130, 87, 71, 30, -0.18, 0, tau);
    c.fill();
    c.beginPath();
    c.moveTo(67, 95);
    c.lineTo(29, 73);
    c.lineTo(33, 125);
    c.fill();
    c.fillStyle = "#254153";
    c.fillRect(175, 74, 9, 9);
  });
  B(g, -0.48, 1.73, -0.973, 0.25, 0.18, 0.014, photo);
  B(g, 0.71, 1.5, -0.56, 0.034, 0.035, 0.55, wood);
  B(g, 0.7, 1.55, -0.58, 0.036, 0.051, 0.043, steel);
  for (let j = 0; j < 5; j++)
    rod(g, [-0.59 + j * 0.13, 2.28, -1.86], [-0.59 + j * 0.13, 2.29, -1.18], 0.008, iv);
}
// Diagonal ties and ribs on the shelter, raised hinges and exterior pipework.
for (let [g, w, d, h] of [
  [wh, 5.28, 4.14, 3.58],
  [wait, 4.38, 3.7, 2.77],
]) {
  for (let s of [-1, 1]) {
    rod(g, [s * (w / 2 + 0.12), 0.18, d / 2], [s * (w / 2 + 0.12), h, d / 2], 0.043, teal);
    for (let j = 0; j < 4; j++) B(g, s * (w / 2 + 0.12), 0.37 + j * 0.68, d / 2, 0.16, 0.036, 0.13, steel);
    for (let j = 0; j < 3; j++) B(g, s * (w / 2 + 0.016), 0.51 + j * 0.19, 0, 0.035, 0.027, d, teal);
  }
  rod(g, [-w / 2 - 0.21, h, d / 2 + 0.21], [w / 2 + 0.21, h, d / 2 + 0.21], 0.056, teal);
  B(g, 0, 1.33, -d / 2 - 0.088, w, 0.087, 0.048, teal);
  for (let j = -1; j <= 1; j++) {
    B(g, j * 1.18, 1.83, -d / 2 - 0.1, 0.82, 0.76, 0.055, navy, true);
    B(g, j * 1.18, 1.83, -d / 2 - 0.14, 0.038, 0.76, 0.023, iv);
  }
}

// Rear lane, hillside and the outside channel.
B(world, -3, H + 0.021, -12.56, 17.8, 0.041, 1.85, stone, true);
for (let i = 0; i < 15; i++) B(world, -11.45 + 1.18 * i, H + 0.045, -12.54, 0.53, 0.009, 0.046, iv);
for (let i = 0; i < 27; i++) {
  let x = -11.67 + i * 0.655;
  B(world, x, H + 0.27, -13.69, 0.65, 0.54, 0.26, stone, true);
  if (i % 4 === 0) Y(world, x, H + 0.76, -13.68, 0.038, 0.56, steel);
}
rod(world, [-11.68, H + 0.98, -13.68], [5.38, H + 0.98, -13.68], 0.031, steel);
for (let i = 0; i < 6; i++) {
  let x = -10.46 + i * 2.79,
    h = 2.82 - i * 0.34;
  S(world, x, H, -14.84, 1.53, h, 1.14, 0x689846, true);
  for (let j = 0; j < 6; j++)
    tree(x + R(-0.91, 0.91), H + h * R(0.55, 0.82), R(-15.4, -14.28), R(0.83, 1.32));
}
house(-5.24, 3.59, -14.8, 0.92, 0x3c6282);
house(0.06, 2.98, -14.77, 0.84, 0x865544);
for (let j = 0; j < 6; j++) {
  let x = -10.1 + j * 2.76;
  S(world, x, H + 0.53, -13.97, 0.71, 0.64, 0.35, 0x728f42, true);
  for (let i = 0; i < 12; i++)
    S(
      world,
      x + R(-0.62, 0.62),
      H + R(0.74, 1.07),
      -13.75,
      R(0.06, 0.13),
      0.08,
      0.08,
      pick([iv, 0xb1c7ef, 0xf3b7ac]),
      true,
    );
}
for (let x of [-10.43, -3.72, 4.9]) {
  Y(world, x, H + 2.13, -13.32, 0.097, 4.26, wood, 0.062);
  B(world, x, H + 4.04, -13.32, 0.1, 0.09, 0.96, steel);
  for (let s of [-1, 1]) Y(world, x, H + 4.14, -13.32 + s * 0.39, 0.044, 0.15, iv);
}
for (let [a, b] of [
  [-10.43, -3.72],
  [-3.72, 4.9],
])
  for (let s of [-1, 1])
    tube(
      world,
      [
        [a, H + 4.2, -13.32 + s * 0.39],
        [(a + b) / 2, H + 3.71, -13.32 + s * 0.39],
        [b, H + 4.2, -13.32 + s * 0.39],
      ],
      0.012,
      ink,
    );
for (let i = 0; i < 430; i++) {
  let x = R(6.12, 15.91),
    z = R(-15.92, 11.92);
  if (x < 12 && z > -8.7) continue;
  let r = R(0.035, 0.24);
  S(world, x, D + 0.048, z, r, r * 0.63, r * 0.85, pick([0x33817e, 0x8ab29a, 0x577f77, 0x9eb9a1]), true);
}
for (let i = 0; i < 29; i++) {
  let x = R(14.8, 15.71),
    z = R(-15, 11),
    g = moving(world, x, D + 0.06, z);
  for (let j = 0; j < 5; j++) {
    let a = R(-0.24, 0.24),
      h = R(0.19, 0.75);
    tube(
      g,
      [
        [0, 0, 0],
        [a * 0.52, h * 0.5, 0.1],
        [a, h, 0],
      ],
      0.027,
      pick([0x3e935e, 0x14775e]),
      6,
    );
  }
  anim.push((t) => (g.rotation.z = 0.19 * sin(t * 1.6 + z)));
}
for (let i = 0; i < 40; i++) {
  let o = ring(
    world,
    15.24 + 0.25 * sin(i * 0.22),
    D + 0.124,
    3.5 + i * 0.145,
    0.091,
    0.023,
    rust,
    i % 2 ? "x" : "y",
    10,
  );
  o.scale.y = 1.3;
}
tire(world, 15.1, D + 0.2, 3.21, 0.62, "y");
for (let i = 0; i < 12; i++) {
  let x = 6.8 + i * 0.72;
  Y(world, x, 0.65, -15.7, 0.027, 0.54, steel);
  if (i < 11) rod(world, [x, 0.9, -15.7], [x + 0.72, 0.9, -15.7], 0.015, steel);
}
// Warm bounce inside the buildings. Soft luminous panes and suspended specks in shafts.
for (let [x, y, z, power, range] of [
  [-2.39, 3.33, -8.16, 10, 5.4],
  [2.03, 3.25, -8.45, 8, 4.9],
  [-2.22, 2.03, 3.12, 1.6, 1.85],
]) {
  let l = new T.PointLight(0xffe6ac, power, range, 1.6);
  put(scene, l, x, y, z);
  anim.push((t) => (l.intensity = power * (1 - 0.26 * cloud(t, x))));
}
for (let i = 0; i < 34; i++) {
  let x = R(-2.79, -1.41),
    y = R(1.49, 4.17),
    z = R(-10.06, -8.34),
    o = S(scene, x, y, z, 0.008, 0.008, 0.008, glint);
  anim.push((t) => {
    o.position.x = x + 0.068 * sin(t + i);
    o.position.y = y + 0.13 * cos(t * 0.7 + i);
    o.visible = sin(t * 1.4 + i) > 0.05;
  });
}
// Small wakes spread from the passing hull towards walls and moorings.
for (let i = 0; i < 46; i++) {
  let x = i < 25 ? -3.89 : R(6.3, 10.7),
    z = i < 25 ? -5.6 + i * 0.49 : -5.83,
    o = S(waterGroup, x, 0.048, z, 0.07, 0.02, 0.16, frost, true);
  o.renderOrder = 8;
  anim.push((t) => {
    let a = wakeAt(t, x, z);
    o.visible = a > 0.05;
    o.scale.set(0.14 * a, 0.045 * a, 0.24 * a);
    o.position.y = 0.046 + 0.08 * a * abs(sin(t * 5 + i));
  });
}

// A pair of tapered foam ribbons, sampled from prior stern positions.
for (let side of [-1, 1]) {
  const n = 74,
    pts = new Float32Array(n * 6),
    uv = [],
    idx = [];
  for (let j = 0; j < n; j++) {
    uv.push(0, j / (n - 1), 1, j / (n - 1));
    if (j) idx.push(2 * j - 2, 2 * j - 1, 2 * j, 2 * j, 2 * j - 1, 2 * j + 1);
  }
  let g = new T.BufferGeometry(),
    attr = new T.BufferAttribute(pts, 3);
  g.setAttribute("position", attr);
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  let m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { t: timeU },
    vertexShader:
      "varying vec2 U;varying vec3 P;void main(){U=uv;P=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 U;varying vec3 P;uniform float t;${noiseGL}void main(){if(P.x>15.98||P.y<0.||P.z< -15.36)discard;float n=noise2(P.xz*12.+t*.9)*.6+noise2(P.xz*29.-t)*.4;float a=1.-abs(U.x*2.-1.);float k=smoothstep(.48,.60,n+.4*a-.26*U.y);gl_FragColor=vec4(mix(vec3(.28,.9,.83),vec3(.96,1.,1.),k),(.23*a+.77*k)*(1.-U.y));
#include <colorspace_fragment>
}`,
  });
  let o = M(waterGroup, g, m);
  o.frustumCulled = false;
  o.renderOrder = 7;
  anim.push((t) => {
    o.visible = t > 38.6 && t < 61;
    if (!o.visible) return;
    for (let j = 0; j < n; j++) {
      let u = j / (n - 1),
        v = t - 2.64 * u,
        [x, z, a] = course(v),
        reverse = v >= 55.86,
        h = v < 38.55 || v > 58.47 || abs(v - 55.86) < 0.12 ? -0.04 : 0.049;
      for (let i = 0; i < 2; i++) {
        let r = side * (0.77 + u * 1.6 + (i - 0.5) * (0.54 + u * 0.86) + 0.06 * sin(32 * u + 3 * t)),
          b = reverse ? 1.14 : -1.69;
        attr.setXYZ(j * 2 + i, x + b * sin(a) + r * cos(a), h, z + b * cos(a) - r * sin(a));
      }
    }
    attr.needsUpdate = true;
  });
}
// Tabby markings and folded wing coverts remain visible at portrait distance.
for (let s of [-1, 1]) {
  for (let i = 0; i < 3; i++)
    tube(
      cat,
      [
        [-0.17 + i * 0.113, 0.407, 0],
        [-0.17 + i * 0.113, 0.38, s * 0.105],
        [-0.16 + i * 0.113, 0.29, s * 0.163],
      ],
      0.014,
      0xac5e2a,
      7,
    );
  for (let i = 0; i < 2; i++)
    rod(
      head,
      [0.07, 0.018 - i * 0.054, s * 0.185],
      [0.127, 0.002 - i * 0.05, s * 0.154],
      0.013,
      0xa55b29,
      0.004,
    );
  S(head, 0.095, 0.072, s * 0.127, 0.037, 0.014, 0.031, belly);
  for (let i = 0; i < 3; i++)
    S(head, 0.225, -0.054 - 0.012 * i, s * (0.041 + i * 0.009), 0.0038, 0.0038, 0.0038, wood);
}
for (let i = 0; i < gulls.length; i++) {
  let g = gulls[i].g,
    q = moving(g);
  for (let s of [-1, 1]) {
    S(q, -0.047, 0.015, s * 0.067, 0.154, 0.073, 0.045, 0xc6d7df);
    S(q, -0.159, 0.018, s * 0.067, 0.066, 0.036, 0.032, ink);
  }
  anim.push(() => (q.visible = gulls[i].wings[0].scale.z < 0.58));
}
// Ink at depth breaks, gentle contact shading, warm highlight diffusion and paper grain.
const finalRT = new T.WebGLRenderTarget(2, 2, {
    type: T.HalfFloatType,
    samples: 4,
    depthTexture: new T.DepthTexture(2, 2, T.UnsignedIntType),
  }),
  screenScene = new T.Scene(),
  screenCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const finishMat = new T.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: {
    rgb: { value: finalRT.texture },
    dep: { value: finalRT.depthTexture },
    pixel: { value: new T.Vector2() },
    scalePx: { value: 1 },
  },
  vertexShader: "varying vec2 U;void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `
uniform sampler2D rgb,dep;uniform vec2 pixel;uniform float scalePx;varying vec2 U;
float z(vec2 p){return .035/(1.-texture2D(dep,p).r*(1.-.035/180.));}
void main(){
 vec3 c=texture2D(rgb,U).rgb;float d=z(U),edge=0.,ao=0.;vec3 glow=vec3(0.);
 for(int i=0;i<4;i++){
 float a=float(i)*.785398;vec2 v=vec2(cos(a),sin(a))*pixel*scalePx;
 float a1=z(U+v),a2=z(U-v);float gap=max(a1-d,a2-d)/max(1.,d);
 edge=max(edge,smoothstep(.009,.038,gap)*smoothstep(.003,.018,abs(a1+a2-2.*d)/max(1.,d)));
 for(int j=0;j<2;j++){vec2 k=v*(j==0?3.:9.);float p=(d-z(U+k))/d,q=(d-z(U-k))/d;float h=max(p,q);ao+=smoothstep(.001,.018,p+q)*(1.-smoothstep(.025,.16,h));}
 vec3 l=texture2D(rgb,U+v*4.).rgb,r=texture2D(rgb,U-v*4.).rgb;glow+=max(l-.72,0.)+max(r-.72,0.);
 }
 if(d<115.){c*=1.-.031*ao;c=mix(c,c*vec3(.34,.46,.58)+vec3(.009,.016,.021),edge*.45);}
 c+=glow*.014*vec3(1.,.93,.72);c=c*vec3(1.032,1.012,1.012)+vec3(.004,.009,.013);
 c=mix(c,vec3(dot(c,vec3(.24,.65,.11))),-.048);c*=1.-.075*dot(U-.5,U-.5);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));c+=(grain-.5)*.007;
 gl_FragColor=vec4(max(c,0.),1.);
 #include <colorspace_fragment>
}`,
});
screenScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), finishMat));
function present() {
  let w = ren.domElement.width,
    h = ren.domElement.height;
  if (finalRT.width !== w || finalRT.height !== h) finalRT.setSize(w, h);
  finishMat.uniforms.pixel.value.set(1 / w, 1 / h);
  finishMat.uniforms.scalePx.value = max(0.72, h / 1220);
  ren.setRenderTarget(finalRT);
  ren.render(scene, cam);
  ren.setRenderTarget(null);
  ren.render(screenScene, screenCam);
}

// Hand-weathered cement, with fine aggregate and occasional branching hairlines.
for (let m of [cement, stone, tidal, darkStone]) {
  let c = m.map.image.getContext("2d"),
    im = c.getImageData(0, 0, 512, 512),
    d = im.data,
    avg = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 3; j++) avg[j] += d[i + j] / 262144;
  for (let y = 0; y < 512; y++)
    for (let x = 0; x < 512; x++) {
      let i = (y * 512 + x) * 4,
        n = R(-7, 7) + 1.7 * sin(x * 0.049 + sin(y * 0.056)) + 1.9 * cos(y * 0.067 + x * 0.042);
      for (let j = 0; j < 3; j++) d[i + j] = mix(avg[j], d[i + j], 0.31) + n;
    }
  c.putImageData(im, 0, 0);
  for (let i = 0; i < 4900; i++) {
    c.fillStyle = pick(["#254c562a", "#fffbea5c", "#6d746640"]);
    c.fillRect(R(0, 512), R(0, 512), R(0.3, 2), R(0.3, 2));
  }
  for (let i = 0; i < 3; i++) {
    let x = R(0, 512),
      y = R(0, 512);
    c.beginPath();
    c.moveTo(x, y);
    for (let k = 0; k < 12; k++) {
      x += R(-2, 7);
      y += R(-6, 2);
      c.lineTo(x, y);
    }
    c.strokeStyle = "#364e5538";
    c.lineWidth = 0.75;
    c.stroke();
  }
  m.map.needsUpdate = true;
}
cement.roughness = 0.33;
for (let j = 0; j < 3; j++) {
  let pts = [];
  for (let i = 0; i <= 22; i++) {
    let u = i / 22,
      x = -10.62 + 2.89 * u,
      y = 3.46 - 0.45 * sin(pi * u) - j * 0.29,
      z = 0.5 + j * 0.014;
    pts.push([x, y, z]);
    if (j === 0 && i % 2 === 0) S(world, x, y, z, 0.086, 0.11, 0.086, i % 4 ? iv : red);
  }
  tube(world, pts, 0.014, wood, 25);
}
for (let i = 0; i < 13; i++) {
  let x = -11.25 + i * 0.31;
  S(world, x, -0.03, 11.39 + R(-0.21, 0.21), 0.14, 0.022, 0.054, frost, true);
}
for (let i = 0; i < 12; i++) {
  let a = (i * tau) / 12;
  S(world, 9.4 + 0.254 * cos(a), H + 4.82, -7.32 + 0.254 * sin(a), 0.014, 0.22, 0.014, glow);
}
const flareMap = texture(128, 128, (c) => {
  let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#fffed6ff");
  g.addColorStop(0.16, "#ffe28ca8");
  g.addColorStop(0.52, "#ffbe4544");
  g.addColorStop(1, "#ffc65d00");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});
let flash = put(
  scene,
  new T.Sprite(
    new T.SpriteMaterial({
      map: flareMap,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  ),
  9.69,
  H + 4.81,
  -7.05,
);
flash.scale.set(2.63, 2.63, 1);
anim.push((t) => (flash.material.opacity = pulse(t, 37.3, 38.2, 39.6, 40.8)));
for (let [x, z] of [
  [-7.19, 10.41],
  [-7.18, 11.59],
  [-11.55, 11.69],
]) {
  Y(world, x, H + 0.19, z, 0.062, 0.38, gold);
  Y(world, x, H + 0.26, z, 0.064, 0.093, black);
}
// Fine stranded mooring rope and small brass fittings.
for (let [x, z] of [
  [0.14, 9.83],
  [-4.32, 3.52],
  [-4.32, 0.22],
  [-0.45, -6.38],
  [2.8, -6.38],
]) {
  for (let j = 0; j < 3; j++) {
    let pts = [];
    for (let i = 0; i <= 128; i++) {
      let a = (tau * i) / 128,
        r = 0.156 + 0.025 * cos(24 * a);
      pts.push([x + r * cos(a), H + 0.155 + j * 0.054 + 0.025 * sin(24 * a), z + r * sin(a)]);
    }
    tube(world, pts, 0.006, 0xe2ad64, 150);
  }
}
for (let i = 0; i < 2; i++) {
  let g = G(world, -1.4 + i * 0.07, H + 0.17, 8.57 + i * 0.91);
  g.rotation.y = -0.13;
  for (let x of [-0.49, 0.23, 0.57]) {
    B(g, x, 0.012, 0.16, 0.061, 0.091, 0.029, steel, true);
    B(g, x, 0.016, 0.179, 0.034, 0.052, 0.012, gold);
  }
}
