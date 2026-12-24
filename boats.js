const fleet = [],
  ropes = [];
const radar = paint(
    256,
    256,
    (c) => {
      c.fillStyle = "#042f35";
      c.fillRect(0, 0, 256, 256);
      c.strokeStyle = "#5effa2";
      c.lineWidth = 2;
      for (let r of [30, 60, 90, 120]) {
        c.beginPath();
        c.arc(128, 128, r, 0, tau);
        c.stroke();
      }
      c.fillStyle = "#28e69777";
      c.beginPath();
      c.moveTo(128, 128);
      c.arc(128, 128, 120, -1.2, -0.4);
      c.fill();
      for (let i = 0; i < 18; i++) c.fillRect(R(20, 235), R(20, 235), 6, 5);
    },
    false,
  ),
  sonar = paint(
    256,
    256,
    (c) => {
      c.fillStyle = "#0a4578";
      c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i++) {
        c.fillStyle = "#ffc734";
        c.fillRect(i, 170 + 25 * sin(i * 0.05), 1, 100);
        c.fillStyle = "#38ffcc";
        c.fillRect(i, 85 + 25 * sin(i * 0.09) + R(-9, 9), 1, R(1, 25));
      }
    },
    false,
  );
const chart = paint(384, 256, (c) => {
  c.fillStyle = "#f4e7bf";
  c.fillRect(0, 0, 384, 256);
  c.fillStyle = "#8dd5cf";
  c.beginPath();
  c.moveTo(0, 0);
  for (let i = 0; i < 384; i++) c.lineTo(i, 120 + 51 * sin(i * 0.044) + R(-12, 12));
  c.lineTo(384, 0);
  c.fill();
  c.fillStyle = "#436272";
  for (let i = 0; i < 100; i++) c.fillText(Math.floor(R(1, 89)), R(0, 375), R(0, 250));
  c.strokeStyle = "#b35244";
  c.beginPath();
  c.moveTo(12, 72);
  c.lineTo(230, 61);
  c.lineTo(328, 106);
  c.stroke();
});
function cabin(g, c) {
  let p = G(g, 0, 0.68, -0.16);
  B(p, 0, 0.044, 0, 1.5, 0.088, 1.8, wood, true);
  B(p, 0, 0.38, 0.87, 1.48, 0.74, 0.065, white, true);
  B(p, 0, 0.38, -0.87, 1.48, 0.74, 0.065, iv, true);
  for (let s of [-1, 1]) {
    for (let z of [-0.86, 0.86, -0.26]) B(p, s * 0.72, 0.83, z, 0.06, 1.65, 0.061, white, true);
    B(p, s * 0.726, 0.35, 0.32, 0.051, 0.68, 1.1, white, true);
    B(p, s * 0.726, 1.12, 0.32, 0.024, 0.86, 1.05, glass);
    B(p, s * 0.734, 0.7, 0.32, 0.04, 0.046, 1.08, ink);
    B(p, s * 0.741, 0.22, 0.31, 0.023, 0.1, 1.07, c);
    if (s < 0) {
      B(p, s * 0.72, 0.38, -0.56, 0.052, 0.75, 0.6, iv);
      B(p, s * 0.72, 1.16, -0.56, 0.02, 0.78, 0.56, glass);
    } else {
      B(p, s * 0.76, 0.8, -0.97, 0.058, 1.56, 0.2, white, true);
      B(p, s * 0.801, 0.88, -0.915, 0.023, 0.21, 0.023, steel);
    }
  }
  for (let z of [-0.87, 0.87]) {
    B(p, 0, 1.17, z, 1.39, 0.81, 0.027, glass);
    B(p, 0, 1.17, z, 0.045, 0.84, 0.045, ink);
    B(p, 0, 0.77, z, 1.45, 0.043, 0.064, ink);
  }
  for (let x of [-0.35, 0.35]) rod(p, [x, 0.81, 0.91], [x + 0.18, 1.24, 0.91], 0.011, ink);
  B(p, 0, 1.64, 0, 1.78, 0.12, 2.08, white, true);
  B(p, 0, 1.72, 0, 1.81, 0.07, 2.11, c, true);
  shimmer(p, 0, 1.575, 0, 1.4, 1.67);
  beam(p, 0.2, 1.52, 0.43, 1.35, 0.32);
  B(p, 0, 0.43, 0.56, 1.29, 0.71, 0.42, 0x50757b, true);
  B(p, 0, 0.8, 0.56, 1.32, 0.065, 0.46, wood, true);
  for (let i = 0; i < 2; i++) {
    let x = i * 0.41 - 0.22;
    B(p, x, 0.986, 0.64, 0.35, 0.29, 0.13, black, true);
    B(p, x, 0.986, 0.569, 0.3, 0.235, 0.008, i ? sonar : radar);
    B(p, x, 0.986, 0.712, 0.29, 0.22, 0.007, i ? sonar : radar);
    for (let j = 0; j < 3; j++) S(p, x + j * 0.06 - 0.06, 0.85, 0.559, 0.016, 0.016, 0.016, j ? glow : red);
  }
  rod(p, [0.26, 0.59, 0.53], [0.26, 0.69, 0.22], 0.042, steel);
  ring(p, 0.26, 0.69, 0.22, 0.193, 0.021, wood);
  for (let i = 0; i < 6; i++)
    rod(
      p,
      [0.26, 0.69, 0.22],
      [0.26 + 0.22 * cos((i * pi) / 3), 0.69 + 0.22 * sin((i * pi) / 3), 0.22],
      0.011,
      steel,
    );
  B(p, -0.42, 0.65, -0.34, 0.5, 0.043, 0.75, wood, true);
  B(p, -0.42, 0.676, -0.25, 0.41, 0.012, 0.42, chart);
  B(p, -0.42, 0.691, -0.05, 0.15, 0.018, 0.032, steel);
  sign(p, -0.29, 1.07, -0.823, 0.39, 0.46, "潮 汐 表|満  06:27|干  12:43|満  18:52");
  Y(p, -0.49, 0.875, -0.6, 0.061, 0.36, 0x2f8386);
  Y(p, -0.49, 1.07, -0.6, 0.064, 0.057, steel);
  Y(p, -0.24, 0.744, -0.52, 0.057, 0.13, iv);
  ring(p, -0.24, 0.81, -0.52, 0.056, 0.006, navy, "y");
  ring(p, -0.17, 0.758, -0.52, 0.033, 0.009, iv);
  let coat = G(p, 0.24, 1.32, -0.75);
  Y(coat, 0, -0.29, 0, 0.19, 0.56, gold, 0.13, 9);
  S(coat, 0, 0.035, 0, 0.123, 0.127, 0.085, gold);
  for (let s of [-1, 1]) rod(coat, [s * 0.11, -0.06, 0], [s * 0.228, -0.4, 0.06], 0.078, gold, 0.056);
  rod(coat, [0, -0.03, 0.14], [0, -0.53, 0.19], 0.008, rust);
  ring(coat, 0, 0.142, 0, 0.052, 0.011, steel);
  sign(p, 0.48, 1.32, 0.831, 0.16, 0.29, "御|守", "#be3330", "#ffe4a0");
  sign(p, -0.48, 1.3, -0.831, 0.24, 0.19, "大漁", "#6cbaba", "#ffffed");
  B(p, -0.48, 1.05, -0.824, 0.24, 0.17, 0.014, chart);
  Y(p, 0, 2.46, -0.39, 0.035, 1.52, iv);
  rod(p, [-0.51, 2.72, -0.39], [0.51, 2.72, -0.39], 0.027, steel);
  Y(p, 0, 2.12, 0.21, 0.24, 0.19, white, 0.23, 20, true);
  S(p, 0, 2.214, 0.21, 0.23, 0.074, 0.23, white);
  B(p, 0, 2.119, 0.442, 0.23, 0.033, 0.01, navy);
  for (let s of [-1, 1]) {
    rod(p, [s * 0.57, 1.77, -0.5], [s * 0.71, 3.03, -0.65], 0.011, ink);
    B(p, s * 0.71, 1.81, 0.33, 0.13, 0.11, 0.17, s < 0 ? red : teal, true);
  }
  S(p, 0, 3.25, -0.39, 0.055, 0.08, 0.055, glow);
  cloth(p, -0.27, 2.97, -0.385, 0.52, 0.26, c);
  for (let s of [-1, 1]) {
    rod(p, [s * 0.78, 0, -1.83], [s * 0.78, 1.52, -1.83], 0.022, steel);
    rod(p, [s * 0.78, 1.52, -1.83], [s * 0.78, 1.64, -0.96], 0.024, steel);
  }
  rod(p, [-0.78, 1.52, -1.83], [0.78, 1.52, -1.83], 0.024, steel);
  B(p, 0, 1.565, -1.42, 1.59, 0.032, 0.86, c).rotation.x = -0.12;
}
function boat(x, z, angle, c, name, has = true, scale = 1) {
  let g = moving(world, x, 0, z);
  g.rotation.y = angle;
  g.scale.setScalar(scale);
  let sections = [
      [-2.34, 0.78, 0.62],
      [-1.86, 0.98, 0.67],
      [-0.75, 1.05, 0.71],
      [0.55, 1.02, 0.74],
      [1.51, 0.81, 0.84],
      [2.15, 0.46, 0.99],
      [2.55, 0.018, 1.13],
    ],
    strips = [
      [-0.48, 0.39, rust],
      [-0.06, 0.75, navy],
      [0.1, 0.86, c],
      [0.23, 0.91, white],
      [0.89, 1, white],
      [1, 1, c],
    ];
  function point(i, j, s) {
    let [z, w, h] = sections[i],
      [y, k] = strips[j];
    return [w * k * s, y > 0.2 ? y * h : y, z];
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      let pts = sections.map((_, i) => point(i, j, s));
      for (let i = 1; i < sections.length; i++)
        quad(g, pts[i - 1], pts[i], point(i, j + 1, s), point(i - 1, j + 1, s), strips[j][2]);
      if (j === 2 || j === 4) tube(g, pts, 0.014, ink);
    }
    let rail = sections.map((_, i) => point(i, 5, s));
    tube(g, rail, 0.048, c);
    tube(
      g,
      rail.slice(3).map(([x, y, z]) => [x, y + 0.34, z]),
      0.019,
      steel,
    );
    for (let [x, y, z] of rail.slice(3)) rod(g, [x, y, z], [x, y + 0.34, z], 0.017, steel);
    for (let zz of [-1.69, -0.68, 0.58, 1.42]) {
      let x = (zz > 1 ? 0.89 : 1.044) * s;
      rod(g, [x, 0.77, zz], [x * 1.06, 0.49, zz], 0.014, wood);
      let f = moving(g, x * 1.06, 0.45, zz);
      tire(f, 0, 0, 0, 0.219, "x");
      anim.push((t) => (f.rotation.z = 0.07 * sin(2.4 * t + zz) + 0.12 * gust(t, x, zz)));
    }
    for (let i = 0; i < 22; i++) {
      let zz = R(-1.6, 0.5);
      S(
        g,
        s * (1.04 - 0.07 * abs(zz)),
        R(0.46, 0.61),
        zz,
        0.009,
        R(0.012, 0.043),
        R(0.008, 0.034),
        rust,
        true,
      );
    }
    let tag = sign(g, s * 1.045, 0.57, 0.02, 0.86, 0.192, name, "#fff8e6", "#194864");
    tag.rotation.y = (s * pi) / 2;
    drips.push([g, s * 1.03, 0.72, 0.62, 0.72]);
  }
  for (let i = 1; i < sections.length; i++) {
    let k = i - 1;
    quad(g, point(k, 5, -1), point(k, 5, 1), point(i, 5, 1), point(i, 5, -1), has ? 0xd8e3d6 : wood);
    quad(g, point(k, 0, -1), point(k, 0, 1), point(i, 0, 1), point(i, 0, -1), rust);
  }
  for (let j = 0; j < 5; j++)
    quad(g, point(0, j, -1), point(0, j, 1), point(0, j + 1, 1), point(0, j + 1, -1), strips[j][2]);
  if (has) {
    cabin(g, c);
    buoyRing(g, 0.803, 1.16, 0.35, 0.285, "x");
    buoyRing(g, -0.81, 1.16, 0.35, 0.285, "x");
    crate(g, 0, 0.7, -1.71, blue);
    bucket(g, 0.51, 0.7, -1.84);
    Y(g, 0, 1.01, 1.65, 0.059, 0.33, steel);
    for (let i = 0; i < 4; i++) ring(g, 0, 0.9 + i * 0.026, 1.65, 0.155, 0.017, wood, "y");
  } else {
    for (let z of [-1.32, 0, 1.14]) B(g, 0, 0.84, z, z > 1 ? 1.54 : 1.88, 0.11, 0.33, iv, true);
    crate(g, 0, 0.72, -0.56, blue);
    buoyRing(g, 0.98, 0.64, 0, 0.26, "x");
    B(g, 0, 0.68, -2.49, 0.46, 0.59, 0.38, navy, true);
    rod(g, [0, 0.7, -2.5], [0, -0.25, -2.5], 0.073, steel);
  }
  fleet.push({ g, x, z, angle });
  return g;
}
boat(-2.4, 3.13, 0, 0x167f9c, "第八 晴丸");
boat(-1.27, -3.09, 0.035, 0xd35831, "みさき丸", true, 0.91);
boat(3.1, -3.19, 0, 0x175294, "潮 風 丸", true, 1.03);
boat(4.14, 7.65, 0.05, teal, "小 春", false, 0.7);
// Sail around the light, turn inside the outer basin, then back down onto the berth.
const sailPath = new T.CatmullRomCurve3(
  [
    [3.1, -3.19],
    [3.1, 0.35],
    [4.9, 3.5],
    [8.9, 3.18],
    [12.9, -0.83],
    [13.83, -5.6],
    [13.62, -10.05],
    [11.92, -12.51],
    [9.36, -13.02],
    [8.35, -11.98],
    [9.37, -10.89],
    [11.58, -11.08],
    [13.44, -10.11],
    [13.86, -8.43],
    [13.73, -3.35],
    [11.74, 0.84],
    [8.53, 1.37],
    [6.12, 0.23],
    [4.32, 0.15],
    [3.22, 1.08],
    [3.1, 1.73],
  ].map(([x, z]) => V(x, 0, z)),
  false,
  "centripetal",
);
sailPath.arcLengthDivisions = 1000;
sailPath.updateArcLengths();
function course(t) {
  if (t <= 38.35 || t >= 58.65) return [3.1, -3.19, 0];
  if (t >= 55.85) return [3.1, mix(1.73, -3.19, sm((t - 55.85) / 2.8)), 0];
  let u = cl((t - 38.35) / 17.5),
    k = 0.095;
  u += 0.027 * Math.sin(tau * u);
  u = (u < k ? (u * u) / (2 * k) : u > 1 - k ? 1 - k - ((1 - u) * (1 - u)) / (2 * k) : u - k / 2) / (1 - k);
  let q = sailPath.getPointAt(u),
    d = sailPath.getPointAt(min(1, u + 0.013)).sub(sailPath.getPointAt(max(0, u - 0.013)));
  return [q.x, q.z, Math.atan2(d.x, d.z) * sm(u / 0.022) * (1 - sm((u - 0.978) / 0.022))];
}

function wakeAt(t, x, z) {
  let a = 0;
  for (let k = 0; k < 13; k++) {
    let u = t - k * 0.46;
    if (u < 38.5 || u > 58.3) continue;
    let [a0, b] = course(u),
      d = Math.hypot(x - a0, z - b);
    a += Math.exp(-pow((d - 1.65 * k * 0.46) / 0.73, 2)) * (1 - k / 14);
  }
  return min(1, a);
}
for (let [i, anchor, end] of [
  [0, [-4.32, 1.39, 3.52], [-1, 0.76, 0.47]],
  [0, [-4.32, 1.39, 0.22], [-0.8, 0.68, -2.22]],
  [1, [-0.45, 1.39, -6.38], [0.55, 0.67, -2.3]],
  [1, [-3.1, 1.39, -6.38], [-0.57, 0.67, -2.3]],
  [2, [2.8, 1.39, -6.38], [0, 0.67, -2.3]],
  [3, [2.96, 0.49, 8.43], [-1, 0.7, 0.72]],
]) {
  let line = M(scene, new T.BufferGeometry(), 0xc08449);
  ropes.push((t) => {
    let b = fleet[i].g.localToWorld(V(...end)),
      a = V(...anchor),
      k = i === 2 ? 1 - pulse(t, 37.8, 38.35, 58.65, 59.3) : 1;
    b.lerp(a, 1 - k);
    line.visible = k > 0.01;
    if (!line.visible) return;
    let mid = a.clone().lerp(b, 0.5);
    mid.y -= k * (0.26 + 0.06 * sin(2 * t + i));
    line.geometry.dispose();
    line.geometry = new T.TubeGeometry(new T.CatmullRomCurve3([a, mid, b]), 12, 0.024, 6);
  });
}
anim.push((t) => {
  fleet.forEach(({ g, x, z, angle }, i) => {
    if (i === 2) [x, z, angle] = course(t);
    let w = wakeAt(t, x, z),
      f = t * (1.38 + i * 0.17) + i * 2;
    g.position.set(x + 0.029 * sin(f), 0.036 * sin(f) + w * 0.067 * sin(t * 5), z + 0.027 * cos(f));
    g.rotation.set(0.015 * cos(f * 0.7), angle, 0.031 * sin(f * 0.85) + w * 0.054 * cos(5 * t));
  });
  ropes.forEach((fn) => fn(t));
});
for (let [x, z, n] of [
  [1.2, 2.7, "07"],
  [7.8, 6.7, "12"],
  [6.65, -4.58, "03"],
]) {
  let g = moving(world, x, 0, z);
  S(g, 0, 0.09, 0, 0.33, 0.38, 0.33, 0xf57b32);
  ring(g, 0, 0.13, 0, 0.32, 0.023, iv, "y");
  ring(g, 0, 0.51, 0, 0.066, 0.021, steel);
  sign(g, 0, 0.265, 0.288, 0.23, 0.155, n, "#e88a47", "#ffedc6");
  anim.push((t) => {
    g.position.y = 0.041 * sin(t * 2 + x) + wakeAt(t, x, z) * 0.14 * sin(4 * t);
    g.rotation.z = 0.09 * sin(t + x) + 0.18 * wakeAt(t, x, z) * sin(4 * t);
  });
}
let farBoat = moving(world, 0, 0, -15.02);
B(farBoat, 0, 0.09, 0, 1.24, 0.22, 0.4, iv, true);
B(farBoat, 0, 0.31, 0, 0.46, 0.33, 0.33, 0x94baba);
B(farBoat, 0, 0.49, 0, 0.55, 0.06, 0.4, red);
Y(farBoat, 0.06, 0.67, 0, 0.015, 0.51, ink);
anim.push((t) => {
  farBoat.position.x = 10.6 + 3.68 * cos((t - 48) * 0.16);
  farBoat.position.y = 0.027 * sin(2 * t);
});
