const H = 1.16,
  D = -2.65;
function weather(base, n, streak = false) {
  let m = paint(512, 512, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      let a = R(0, w),
        b = R(0, h),
        r = i < n * 0.03 ? R(4, 36) : R(0.35, 2.6);
      c.fillStyle = pick(["#35546518", "#314f5711", "#ffffef39", "#b5a38020"]);
      c.beginPath();
      c.ellipse(a, b, r, streak ? r * 3 : r * 0.6, R(-0.2, 0.2), 0, tau);
      c.fill();
    }
    for (let i = 0; i < 45; i++) {
      c.fillStyle = "#45556518";
      c.fillRect(R(0, w), R(0, h), R(0.5, 2), R(2, 25));
    }
  });
  m.roughness = 0.49;
  return m;
}
const cement = weather("#d7d8c5", 6800),
  stone = weather("#919e99", 4400, true),
  tidal = weather("#4c7972", 2900, true),
  darkStone = weather("#366263", 4200),
  rusty = weather("#b56844", 4300, true),
  seaFloor = weather("#559f99", 4500),
  roof = 0x37677c;
B(world, 2, D - 0.14, -2, 28, 0.28, 28, 0x235965, true);
B(world, 2, D - 0.32, -2, 27.87, 0.1, 27.87, 0xd3af69, true);
B(world, 2, D - 0.45, -2, 27.78, 0.18, 27.78, ink, true);
B(world, 2, D, -2, 27.99, 0.07, 27.99, seaFloor);
const land = [
  [-12, -4, -16, 7.8],
  [-12, -11.4, 7.8, 12],
  [-7.3, -4, 7.8, 12],
  [-4, 6, -16, -6],
  [-4, 0.5, 7, 12],
  [6, 11, -8.6, -6],
];
for (let [l, r, a, b] of land) {
  let w = r - l,
    d = b - a,
    x = (l + r) / 2,
    z = (a + b) / 2;
  B(world, x, -0.83, z, w - 0.02, 3.63, d - 0.02, darkStone);
  let nx = Math.ceil(w / 2.55),
    nz = Math.ceil(d / 2.45);
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++)
      B(
        world,
        l + ((i + 0.5) * w) / nx,
        H - 0.094,
        a + ((j + 0.5) * d) / nz,
        w / nx - 0.011,
        0.188,
        d / nz - 0.011,
        cement,
        true,
      );
}
function wall(x, z, L, angle) {
  let g = G(world, x, 0, z);
  g.rotation.y = angle;
  for (let j = 0; j < 6; j++) {
    let start = -L / 2;
    while (start < L / 2 - 0.02) {
      let w = min(L / 2 - start, start === -L / 2 && j % 2 ? 0.88 : R(1.6, 2.2));
      B(
        g,
        start + w / 2,
        0.69 - j * 0.598,
        0,
        w - 0.013,
        0.584,
        0.074,
        j === 0 ? stone : j === 1 ? tidal : darkStone,
        true,
      );
      if (j === 0)
        for (let k of [-0.32, 0.32])
          Y(g, start + w * (0.5 + k), 0.76, 0.041, 0.035, 0.013, ink).rotation.x = pi / 2;
      start += w;
    }
  }
  for (let i = 0; i < L * 12; i++) {
    let x = R(-L / 2, L / 2),
      y = R(-1.53, 0.08),
      r = R(0.015, 0.064);
    S(g, x, y, 0.046, r, r * 1.5, r, pick([iv, steel, 0xc3b896, 0x476b61]), true);
  }
}
wall(-4, 0.5, 13, pi / 2);
wall(1, -6, 10, 0);
wall(8.5, -6, 5, 0);
wall(11, -7.3, 2.6, pi / 2);
wall(8.5, -8.6, 5, pi);
wall(6, -12.3, 7.4, pi / 2);
wall(-1.75, 7, 4.5, pi);
wall(0.5, 9.5, 5, pi / 2);
wall(-11.7, 12, 0.6, 0);
wall(-3.4, 12, 7.8, 0);
wall(-11.4, 9.9, 4.2, pi / 2);
wall(-7.3, 9.9, 4.2, -pi / 2);
wall(-12, -2, 28, -pi / 2);
wall(-3, -16, 18, pi);
function ladder(x, z, rot) {
  let g = G(world, x, 0, z);
  g.rotation.y = rot;
  for (let s of [-1, 1])
    tube(
      g,
      [
        [s * 0.26, -1.35, 0.15],
        [s * 0.26, 1.24, 0.15],
        [s * 0.26, 1.42, 0.06],
        [s * 0.26, 1.4, -0.16],
        [s * 0.26, H, -0.19],
      ],
      0.035,
      rusty,
    );
  for (let i = 0; i < 10; i++)
    rod(g, [-0.26, 1.09 - i * 0.25, 0.15], [0.26, 1.09 - i * 0.25, 0.15], 0.024, rusty);
}
ladder(-4, 4, pi / 2);
ladder(0.5, 10.6, pi / 2);
ladder(4, -6, 0);
const hazard = paint(512, 128, (c, w, h) => {
  c.fillStyle = "#ffbd29";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#243939";
  for (let i = -1; i < 5; i++) {
    c.beginPath();
    c.moveTo(128 * i, 0);
    c.lineTo(128 * i + 63, 0);
    c.lineTo(128 * i + 138, 128);
    c.lineTo(128 * i + 75, 128);
    c.fill();
  }
  for (let i = 0; i < 1200; i++) {
    c.fillStyle = "#c8bc9c88";
    c.fillRect(R(0, w), R(0, h), R(1, 7), R(1, 4));
  }
});
function curb(x, z, rot = 0) {
  let g = G(world, x, H, z);
  g.rotation.y = rot;
  B(g, 0, 0.105, 0, 1.52, 0.21, 0.23, hazard, true);
  for (let s of [-1, 1]) Y(g, s * 0.64, 0.223, 0, 0.042, 0.022, steel);
}
for (let z of [-4.7, -1, 2.25, 5.52]) curb(-4.23, z, pi / 2);
for (let x of [-2.5, 1.3, 5.25, 7.16, 9.15]) curb(x, -6.24);
curb(0.24, 8.45, pi / 2);
curb(-1, 7.24);
function post(x, z, y = H) {
  let g = G(world, x, y, z);
  shadow(g, 0, 0.004, 0, 0.87, 0.7);
  Y(g, 0, 0.05, 0, 0.245, 0.1, black, 0.235, 12, true);
  Y(g, 0, 0.24, 0, 0.125, 0.38, black, 0.155);
  Y(g, 0, 0.45, 0, 0.21, 0.09, black, 0.19, 16, true);
  for (let i = 0; i < 3; i++) ring(g, 0, 0.155 + i * 0.054, 0, 0.155, 0.028, 0xc5864b, "y");
  for (let s of [-1, 1]) Y(g, s * 0.18, 0.11, 0, 0.024, 0.035, steel);
}
for (let z of [-3.45, 0.22, 3.52, 6.55]) post(-4.32, z);
for (let x of [-3.1, -0.45, 2.8, 6.25, 10.55]) post(x, -6.38);
post(0.14, 9.83);
post(-2.75, 7.35);
tube(
  world,
  [
    [0.14, 1.4, 9.83],
    [0.62, 1.19, 9.83],
    [0.69, 0.46, 9.75],
    [0.71, 0, 9.7],
  ],
  0.04,
  wood,
);
tube(
  world,
  [
    [0.71, 0, 9.7],
    [0.73, -0.71, 9.6],
    [0.57, -1.1, 9.52],
  ],
  0.041,
  0x574b38,
);
for (let i = 0; i < 5; i++)
  B(world, 0.5 + (i + 0.5) * 0.32, H - 0.16 * (i + 1) - 0.15, 7.84, 0.32, 0.3, 1.57, cement, true);
B(world, 2.7, 0.24, 7.84, 1.2, 0.23, 1.58, cement, true);
for (let z of [7.21, 8.47]) Y(world, 2.98, -0.68, z, 0.11, 2.12, tidal);
function tet(x, y, z, s) {
  let g = G(world, x, y, z);
  g.rotation.set(R(-0.9, 0.9), R(0, 6), R(-0.6, 0.6));
  g.scale.setScalar(s);
  for (let a of [
    [0, 1, 0],
    [0.943, -0.333, 0],
    [-0.471, -0.333, 0.817],
    [-0.471, -0.333, -0.817],
  ])
    rod(g, [0, 0, 0], a, 0.42, cement, 0.245, 8);
}
for (let i = 0; i < 18; i++) tet(R(9.35, 11.25), R(-0.32, 0.28), R(-5.48, -4.22), R(0.55, 0.92));
for (let i = 0; i < 9; i++) tet(R(10.4, 11.36), -0.13, R(-8.49, -7.2), 0.63);
function roofG(p, x, y, z, w, d, h, c, tiles = false) {
  let g = G(p, x, y, z),
    len = Math.hypot(d / 2, h);
  for (let s of [-1, 1]) {
    let q = G(g, 0, h / 2, (s * d) / 4);
    q.rotation.x = s * Math.atan2(h, d / 2);
    B(q, 0, 0, 0, w, 0.105, len, c, true);
    for (let i = -w / 2 + 0.03; i < w / 2; i += tiles ? 0.145 : 0.235)
      B(q, i, 0.065, 0, 0.025, 0.045, len + 0.02, c);
    if (tiles) for (let i = -len / 2; i < len / 2; i += 0.18) B(q, 0, 0.076, i, w, 0.023, 0.026, ink);
    B(q, 0, -0.026, (s * len) / 2, w, 0.15, 0.07, c, true);
  }
  rod(g, [-w / 2, h + 0.06, 0], [w / 2, h + 0.06, 0], 0.092, c);
  for (let s of [-1, 1])
    M(
      g,
      geo(
        [
          [s * (w / 2 - 0.18), 0, -d / 2],
          [s * (w / 2 - 0.18), 0, d / 2],
          [s * (w / 2 - 0.18), h, 0],
        ],
        [0, 1, 2],
      ),
      iv,
    );
}
function tree(x, y, z, s) {
  let g = G(world, x, y, z);
  Y(g, 0, s * 0.43, 0, s * 0.089, s * 0.9, 0x68543a, s * 0.052, 7);
  let q = moving(g, 0, s * 0.48, 0);
  for (let i = 0; i < 13; i++) {
    let a = i * 2.4,
      b = R(0.07, 0.41) * s,
      r = R(0.22, 0.39) * s,
      h = R(0.13, 0.63) * s;
    S(
      q,
      cos(a) * b,
      h,
      sin(a) * b,
      r,
      r * 1.04,
      r,
      pick(h > s * 0.39 ? [0x89bf48, 0xb5cd4d, 0x68ab4d, 0x469959] : [0x226d53, 0x398947, 0x549f45]),
      true,
    );
  }
  anim.push((t) => (q.rotation.z = 0.024 * sin(2 * t + x) + gust(t, x, z) * (0.13 + 0.045 * sin(5 * t + z))));
}
for (let [x, y, z, a, b, d] of [
  [-9, 1.05, -8.7, 3.05, 3.4, 3.15],
  [-9.1, 1, -5, 3, 2.25, 3.1],
  [-10, 1, -1, 1.99, 1.48, 2.9],
])
  S(world, x, y, z, a, b, d, 0x7faa52, true);
for (let i = 0; i < 43; i++) {
  let x = R(-11.42, -6.25),
    z = R(-11.35, -2),
    y = 1.13 + max(0, 3.12 - 0.72 * Math.hypot(x + 9, z + 8.7));
  if (x > -7.4 && z > -5) continue;
  if (z < -6.6) x = min(x, -7.36);
  tree(x, y, z, R(0.77, 1.63));
}
function house(x, y, z, s, c) {
  let g = G(world, x, y, z);
  g.scale.setScalar(s);
  B(g, 0, 0, 0, 2.12, 2.45, 1.7, iv, true);
  roofG(g, 0, 1.25, 0, 2.55, 2.1, 0.74, c, true);
  for (let a of [-0.54, 0.49]) {
    B(g, a, 0.45, 0.86, 0.75, 0.92, 0.06, wood, true);
    B(g, a, 0.45, 0.9, 0.63, 0.78, 0.03, navy);
    B(g, a, 0.45, 0.93, 0.037, 0.78, 0.04, iv);
    B(g, a, 0.45, 0.93, 0.64, 0.03, 0.04, iv);
  }
  B(g, 1.071, 0.42, 0, 0.04, 0.77, 1, navy, true);
  B(g, 0.55, 1.69, -0.3, 0.24, 0.86, 0.27, stone);
  rod(g, [-0.5, 1.6, 0], [-0.5, 2.9, 0], 0.018, steel);
  for (let i = 0; i < 4; i++) rod(g, [-0.81, 2.88 - i * 0.11, 0], [-0.19, 2.88 - i * 0.11, 0], 0.012, steel);
}
house(-9.7, 4.25, -9.85, 1.04, roof);
house(-7.13, 3.48, -8.05, 0.88, 0xb74930);
house(-9.5, 3, -5.05, 0.86, 0x42587c);
function room(x, z, w, d, h) {
  let g = G(world, x, H, z);
  B(g, 0, 0.045, 0, w, 0.09, d, cement);
  B(g, 0, h / 2, -d / 2, w, h, 0.14, iv, true);
  for (let s of [-1, 1]) {
    B(g, (s * w) / 2, h * 0.37, 0, 0.14, h * 0.74, d, iv, true);
    B(g, (s * w) / 2, h * 0.85, 0, 0.055, h * 0.22, d, glass);
    for (let j = -2; j <= 2; j++) B(g, (s * w) / 2, h * 0.85, (j * d) / 4, 0.12, h * 0.28, 0.075, navy);
    B(g, (s * w) / 2, h * 0.12, 0, 0.158, h * 0.22, d, teal);
    B(g, (s * w) / 2, h / 2, d / 2, 0.17, h, 0.18, navy, true);
  }
  B(g, 0, h, 0, w, 0.08, d, iv);
  return g;
}
const wh = room(-3.25, -9.39, 5.28, 4.14, 3.58);
roofG(wh, 0, 3.63, 0, 5.84, 4.72, 0.82, 0x28828b);
B(wh, 0, 3.16, 2.09, 5.25, 0.84, 0.15, iv, true);
sign(wh, 0, 3.18, 2.18, 4.75, 0.69, "晴 浦 漁 業 協 同 組 合", "#f8f4db", "#17536a");
for (let i = 0; i < 10; i++) B(wh, 0, 2.72 - i * 0.077, 2.09, 5.01, 0.075, 0.095, steel, true);
for (let i = 0; i < 3; i++)
  for (let j = 0; j < 2; j++)
    stack(wh, -2.1 + i * 0.74, 0.1, -0.3 + j * 0.61, 2 + ((i + j) % 3), j ? iv : blue);
B(wh, 1.51, 0.59, -1.35, 1.7, 1, 0.76, white, true);
B(wh, 1.51, 1.12, -1.35, 1.8, 0.12, 0.81, steel, true);
sign(
  wh,
  0.17,
  1.89,
  -1.988,
  2,
  1.15,
  "本日 の 競り   06:30|鯛    1,280    鯵    390|鰹       850    鯖    520",
  "#214d46",
  "#fff6d5",
);
for (let i = 0; i < 4; i++) {
  Y(wh, -2 + i * 0.27, 1.64, -1.79, 0.103, 0.4, gold);
  B(wh, -2 + i * 0.27, 1.46, -1.7, 0.2, 0.16, 0.35, gold, true);
}
B(wh, 1.61, 0.23, 1.28, 0.8, 0.25, 0.69, teal, true);
Y(wh, 1.61, 0.65, 1.13, 0.045, 0.9, steel);
Y(wh, 1.61, 0.99, 1.13, 0.26, 0.14, red).rotation.x = pi / 2;
Y(wh, 1.61, 0.99, 1.21, 0.227, 0.02, iv).rotation.x = pi / 2;
rod(wh, [1.61, 0.99, 1.23], [1.74, 1.11, 1.23], 0.014, black);
B(wh, 1.61, 0.4, 1.28, 0.83, 0.05, 0.7, steel);
for (let i = 0; i < 24; i++) {
  let q = B(wh, R(-0.52, 1.19), 0.14, R(0.3, 2), 0.09, 0.09, 0.11, frost);
  q.rotation.y = R(0, 6);
}
for (let i = 0; i < 3; i++) beam(wh, 1.2, 3.23, i * 0.77 - 0.67, 3.08, 0.54);
shimmer(wh, 0, 3.53, 0, 4.8, 3.7);
const wait = room(2.59, -9.48, 4.38, 3.7, 2.77);
roofG(wait, 0, 2.82, 0, 4.92, 4.32, 0.57, 0xcb593c, true);
B(wait, 0, 1.29, 1.86, 4.29, 2.48, 0.036, glass);
for (let x of [-2, -0.7, 0.7, 2]) B(wait, x, 1.34, 1.89, 0.068, 2.68, 0.07, teal, true);
B(wait, 0, 2.4, 1.9, 4.4, 0.07, 0.08, teal);
sign(wait, 0, 2.71, 2.02, 2.87, 0.46, "晴浦港  •  待合所", "#126b7a", "#fff6cc");
for (let x of [-1.13, 0.47]) {
  for (let j = 0; j < 4; j++) B(wait, x, 0.53, -0.61 + j * 0.12, 1.44, 0.07, 0.1, wood, true);
  for (let j = 0; j < 3; j++) B(wait, x, 0.75 + j * 0.14, -0.65, 1.44, 0.114, 0.055, wood, true);
  for (let s of [-1, 1]) B(wait, x + s * 0.56, 0.34, -0.41, 0.073, 0.51, 0.39, ink);
}
sign(
  wait,
  -1,
  1.65,
  -1.76,
  1.38,
  1.06,
  "連 絡 船   時 刻 表|07:10    09:30    11:00|13:20    15:45    17:50|最終便     19:10",
  "#f4e2bc",
  "#315066",
);
let clock = G(wait, 0.55, 2.05, -1.71);
clock.rotation.z = 0.13;
Y(clock, 0, 0, 0, 0.325, 0.08, wood).rotation.x = pi / 2;
Y(clock, 0, 0, 0.05, 0.29, 0.045, iv).rotation.x = pi / 2;
for (let i = 0; i < 12; i++)
  S(clock, 0.244 * cos((i * pi) / 6), 0.244 * sin((i * pi) / 6), 0.08, 0.016, 0.016, 0.01, ink);
rod(clock, [0, 0, 0.09], [0.14, -0.09, 0.09], 0.016, ink);
rod(clock, [0, 0, 0.09], [-0.18, 0.11, 0.09], 0.011, ink);
B(wait, 1.62, 0.41, -0.82, 0.76, 0.67, 0.76, wood, true);
B(wait, 1.61, 0.94, -0.8, 0.58, 0.32, 0.21, 0xa34729, true);
Y(wait, 1.5, 0.94, -0.68, 0.12, 0.03, black).rotation.x = pi / 2;
for (let i = 0; i < 2; i++) S(wait, 1.73 + i * 0.1, 0.92, -0.68, 0.03, 0.03, 0.02, iv);
rod(wait, [1.85, 1, -0.8], [1.48, 1.69, -0.8], 0.01, steel);
Y(wait, 1.7, 0.94, -1.11, 0.12, 0.38, iv);
ring(wait, 1.82, 1, -1.11, 0.1, 0.018, steel);
Y(wait, 1.74, 0.34, 1, 0.2, 0.49, rust, 0.28);
for (let i = 0; i < 16; i++)
  S(
    wait,
    1.74 + R(-0.26, 0.26),
    R(0.57, 1.14),
    1 + R(-0.19, 0.19),
    0.09,
    0.21,
    0.07,
    pick([0x48933b, 0x81b544]),
    true,
  ).rotation.z = R(-1, 1);
function lighthouse(x, z) {
  let g = G(world, x, H, z);
  Y(g, 0, 0.18, 0, 1.02, 0.36, cement, 0.99, 12, true);
  for (let i = 0; i < 4; i++)
    Y(
      g,
      0,
      0.36 + 0.96 * (i + 0.5),
      0,
      0.81 - i * 0.062,
      0.96,
      i % 2 ? red : iv,
      0.81 - (i + 1) * 0.062,
      20,
      true,
    );
  B(g, 0, 1, 0.765, 0.51, 1.22, 0.1, navy, true);
  B(g, 0.08, 1.18, 0.823, 0.27, 0.31, 0.02, 0x91d4e2);
  for (let y of [2.22, 3.59]) {
    B(g, 0, y, 0.7, 0.28, 0.41, 0.035, navy, true);
    B(g, 0, y, 0.724, 0.23, 0.026, 0.01, iv);
  }
  Y(g, 0, 4.23, 0, 0.91, 0.17, red, 0.91, 24, true);
  ring(g, 0, 4.65, 0, 0.86, 0.025, red, "y");
  for (let i = 0; i < 12; i++)
    rod(
      g,
      [0.86 * cos((i * pi) / 6), 4.26, 0.86 * sin((i * pi) / 6)],
      [0.86 * cos((i * pi) / 6), 4.65, 0.86 * sin((i * pi) / 6)],
      0.018,
      red,
    );
  Y(g, 0, 4.81, 0, 0.46, 1, glass);
  for (let i = 0; i < 8; i++) Y(g, 0.46 * cos((i * pi) / 4), 4.81, 0.46 * sin((i * pi) / 4), 0.027, 1, red);
  let light = flat(0xffcf60);
  Y(g, 0, 4.82, 0, 0.26, 0.59, light);
  Y(g, 0, 5.43, 0, 0.66, 0.35, red, 0.065, 16, true);
  Y(g, 0, 5.8, 0, 0.026, 0.48, red);
  S(g, 0, 5.65, 0, 0.09, 0.09, 0.09, gold);
  let halo = moving(g, 0, 4.83, 0),
    m = flat(0xffe386, 0.12);
  S(halo, 0, 0, 0, 0.72, 0.72, 0.72, m);
  anim.push((t) => {
    let a = pulse(t, 37.3, 38.2, 39.6, 40.8);
    light.color.set(0xffb339).lerp(C(0xffffe5), a);
    m.opacity = a * 0.24;
    halo.visible = a > 0.001;
  });
}
lighthouse(9.4, -7.32);
for (let i = 0; i < 15; i++) {
  B(world, 6.33 + i * 0.62, 0.08, -15.64, 0.61, 0.61, 0.4, 0x95b5b6, true);
  B(world, 6.33 + i * 0.62, 0.4, -15.76, 0.61, 0.22, 0.13, 0xb5ced0);
}
Y(world, 15.01, 0.86, -15.63, 0.13, 0.95, teal, 0.095);
S(world, 15.01, 1.36, -15.63, 0.086, 0.086, 0.086, glow);
const drips = [];
function lamp(x, z) {
  let g = G(world, x, H, z);
  Y(g, 0, 0.23, 0, 0.17, 0.46, teal, 0.12);
  Y(g, 0, 2.25, 0, 0.076, 4.45, ink, 0.047);
  tube(
    g,
    [
      [0, 3.64, 0],
      [0.1, 4.02, 0],
      [0.55, 4.08, 0],
      [0.7, 3.87, 0],
    ],
    0.04,
    ink,
  );
  Y(g, 0.7, 3.83, 0, 0.32, 0.17, teal, 0.08);
  ring(g, 0.7, 3.75, 0, 0.32, 0.027, ink, "y");
  S(g, 0.7, 3.73, 0, 0.14, 0.11, 0.14, glow);
  drips.push([g, 0.99, 3.74, 0, 3.68]);
  B(g, 0, 4.31, 0, 0.85, 0.065, 0.07, wood);
  for (let s of [-1, 1]) Y(g, s * 0.34, 4.39, 0, 0.052, 0.16, iv);
}
const poles = [
  [-8, 10],
  [-7.3, 2.2],
  [-6, -6.8],
  [5.55, -7.43],
];
poles.forEach((a) => lamp(...a));
for (let i = 1; i < poles.length; i++)
  for (let s of [-0.34, 0.34]) {
    let [x, z] = poles[i - 1],
      [a, b] = poles[i];
    tube(
      world,
      [
        [x + s, 5.58, z],
        [(x + a) / 2 + s, 4.85 + (s + 0.34) * 0.23, (z + b) / 2],
        [a + s, 5.58, b],
      ],
      0.014,
      ink,
    );
  }
function vend(x, z) {
  let g = G(world, x, H, z);
  g.rotation.y = 0.47;
  B(g, 0, 1, 0, 1.15, 2, 0.79, red, true);
  B(g, 0, 1.39, 0.406, 1.01, 0.96, 0.035, flat(0xd7fafa), true);
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 7; i++) {
      let x = i * 0.138 - 0.414,
        y = 1.13 + j * 0.292;
      Y(g, x, y, 0.45, 0.044, 0.16, pick([red, blue, gold, teal, iv]));
      Y(g, x, y + 0.092, 0.45, 0.029, 0.028, white);
      S(g, x, y - 0.113, 0.469, 0.023, 0.013, 0.01, blue);
    }
    B(g, 0, 1.01 + j * 0.292, 0.46, 1, 0.025, 0.075, iv);
  }
  B(g, 0, 0.29, 0.412, 0.74, 0.21, 0.04, black, true);
  B(g, 0.33, 0.72, 0.425, 0.25, 0.25, 0.06, ink);
  sign(g, -0.18, 0.67, 0.44, 0.56, 0.23, "ラムネ", "#da3328", "#ffffff");
  for (let s of [-1, 1]) Y(g, s * 0.7, 1.23, -0.34, 0.036, 2.46, rusty);
  B(g, 0, 2.31, 0.06, 1.65, 0.08, 1.35, rusty, true).rotation.x = 0.13;
  for (let i = 0; i < 12; i++)
    B(g, -0.77 + i * 0.14, 2.36, 0.06, 0.022, 0.038, 1.35, rusty).rotation.x = 0.13;
}
vend(-6.94, -3.06);
for (let [x, z, n, c] of [
  [-5.5, -5.7, 3, blue],
  [-6.23, -5.65, 4, iv],
  [-5.62, -4.98, 2, iv],
  [-5.24, 1.7, 2, blue],
  [-5.9, 1.77, 1, iv],
  [4.74, -7, 2, blue],
  [-2.2, 10.72, 2, iv],
  [-2.9, 10.7, 2, blue],
])
  stack(world, x, H, z, n, c);
function bucket(p, x, y, z) {
  Y(p, x, y + 0.21, z, 0.15, 0.42, steel, 0.21, 16, true);
  Y(p, x, y + 0.42, z, 0.186, 0.012, navy);
  ring(p, x, y + 0.39, z, 0.21, 0.016, steel);
}
bucket(world, -6.05, H, -2.51);
bucket(world, -2.14, H, 9.91);
for (let i = 0; i < 2; i++) {
  let g = G(world, -6.57 + i * 0.36, H, -2.12);
  g.rotation.z = 0.19 + i * 0.13;
  Y(g, 0, 0.9, 0, 0.027, 1.8, wood);
  ring(g, 0, 2, 0, 0.27, 0.018, steel);
  for (let j = -2; j <= 2; j++)
    tube(
      g,
      [
        [j * 0.08, 2.18, 0],
        [j * 0.05, 1.94, -0.24],
        [j * 0.08, 1.82, 0],
      ],
      0.009,
      navy,
    );
}
function cloth(p, x, y, z, w, h, col, net = false) {
  let g = moving(p, x, y, z),
    mat0 = net
      ? new T.MeshStandardMaterial({
          side: T.DoubleSide,
          transparent: true,
          depthWrite: false,
          map: texture(512, 256, (c) => {
            c.strokeStyle = "#154e57";
            c.lineWidth = 2;
            for (let i = -256; i < 800; i += 13) {
              c.beginPath();
              c.moveTo(i, 0);
              c.lineTo(i + 180, 256);
              c.moveTo(i, 0);
              c.lineTo(i - 180, 256);
              c.stroke();
            }
          }),
        })
      : mat(col),
    o = M(g, new T.PlaneGeometry(w, h, 24, 12), mat0),
    at = o.geometry.attributes.position;
  g.userData.loose = true;
  anim.push((t) => {
    let f = gust(t, x, z);
    for (let i = 0; i < at.count; i++) {
      let u = at.getX(i) / w + 0.5,
        v = 0.5 - at.getY(i) / h;
      at.setZ(i, (net ? v : u) * (0.1 + f * 0.28) * sin(4 * t + u * 7 + v * 2) + f * 0.25 * (net ? v : u));
    }
    at.needsUpdate = true;
    o.geometry.computeVertexNormals();
  });
  return g;
}
for (let x of [-10.7, -7.64]) Y(world, x, H + 1.24, 0.42, 0.052, 2.48, rusty);
rod(world, [-10.7, 3.6, 0.42], [-7.64, 3.6, 0.42], 0.05, rusty);
cloth(world, -9.17, 2.58, 0.42, 3, 1.95, teal, true);
for (let i = 0; i < 18; i++) S(world, -10.59 + i * 0.168, 3.56, 0.45, 0.075, 0.09, 0.075, i % 3 ? gold : red);
function wind(x, z) {
  let g = G(world, x, H, z);
  Y(g, 0, 2, 0, 0.046, 4, steel);
  let q = moving(g, 0, 3.87, 0);
  for (let i = 0; i < 6; i++)
    rod(
      q,
      [-i * 0.21, 0, 0],
      [-(i + 1) * 0.21, 0, 0],
      0.22 - i * 0.023,
      i % 2 ? iv : red,
      0.22 - (i + 1) * 0.023,
      14,
    );
  anim.push((t) => {
    q.rotation.z = 0.34 + 0.08 * sin(2.6 * t) - 0.31 * gust(t, x, z);
    q.rotation.y = 0.2 * sin(t * 1.7) + gust(t, x, z) * 0.33;
  });
}
wind(-5.03, 6.34);
function crane(x, z) {
  let g = G(world, x, H, z);
  Y(g, 0, 0.15, 0, 0.43, 0.3, rusty, 0.37, 12, true);
  Y(g, 0, 1.35, 0, 0.15, 2.5, gold, 0.1);
  rod(g, [0, 1.48, 0], [1.78, 3.05, 0], 0.088, gold);
  rod(g, [0, 2.6, 0], [1.78, 3.05, 0], 0.024, ink);
  rod(g, [1.78, 3.05, 0], [1.78, 1.7, 0], 0.014, black);
  ring(g, 1.78, 1.61, 0, 0.087, 0.023, rust);
  for (let s of [-1, 1]) Y(g, 0, 1, s * 0.19, 0.245, 0.045, rusty).rotation.x = pi / 2;
  for (let i = 0; i < 9; i++) ring(g, 0, 1, -0.16 + i * 0.04, 0.16, 0.022, wood);
  rod(g, [0, 1, 0.23], [0, 1.26, 0.23], 0.027, ink);
  rod(g, [0, 1.26, 0.23], [0, 1.26, 0.46], 0.036, wood);
}
crane(-4.92, -0.94);
let notice = G(world, -3.61, H, 8.64);
notice.rotation.y = 0.66;
for (let s of [-1, 1]) Y(notice, s * 0.69, 0.87, 0, 0.043, 1.74, rusty);
B(notice, 0, 1.4, 0, 1.76, 0.94, 0.07, iv, true);
sign(notice, 0, 1.4, 0.041, 1.75, 0.93, "晴 浦 港|注意落水  ・  転落注意", "#f4e4b7", "#ac4529");
function caseBox(x, z, angle) {
  let g = G(world, x, H + 0.17, z);
  g.rotation.y = angle;
  shadow(g, 0, -0.163, 0, 1.9, 0.88);
  let sh = new T.Shape();
  sh.moveTo(-0.84, 0);
  sh.bezierCurveTo(-0.85, 0.36, -0.39, 0.36, -0.22, 0.23);
  sh.bezierCurveTo(0.08, 0.35, 0.12, 0.11, 0.74, 0.13);
  sh.quadraticCurveTo(0.98, 0, 0.74, -0.13);
  sh.bezierCurveTo(0.12, -0.11, 0.08, -0.35, -0.22, -0.23);
  sh.bezierCurveTo(-0.39, -0.36, -0.85, -0.36, -0.84, 0);
  let geo = new T.ExtrudeGeometry(sh, {
    depth: 0.22,
    bevelSize: 0.035,
    bevelThickness: 0.037,
    bevelSegments: 3,
  });
  let o = M(g, geo, 0xb4c4cd, 0, -0.115, 0, true);
  o.rotation.x = -pi / 2;
  let pts = sh.getPoints(55).map((v) => [v.x, 0.01, -v.y]);
  tube(g, pts, 0.019, ink, 95);
  tube(
    g,
    [
      [-0.22, 0, 0.28],
      [-0.21, 0, 0.39],
      [0.05, 0, 0.39],
      [0.06, 0, 0.245],
    ],
    0.024,
    black,
  );
  for (let x of [-0.53, 0.17, 0.55]) B(g, x, 0.144, 0, 0.024, 0.015, 0.22, steel);
}
caseBox(-1.4, 8.57, -0.13);
caseBox(-1.33, 9.48, -0.13);
let umb = G(world, -0.15, H + 0.65, 7.59);
umb.rotation.set(0.48, 0, -0.8);
let canopy = new T.MeshPhongMaterial({
  color: 0xb4edff,
  transparent: true,
  opacity: 0.28,
  side: T.DoubleSide,
  depthWrite: false,
  shininess: 120,
});
M(umb, new T.SphereGeometry(0.84, 32, 9, 0, tau, 0, 1.21), canopy);
for (let i = 0; i < 8; i++) {
  let a = (i * pi) / 4,
    pts = [];
  for (let j = 0; j <= 7; j++) {
    let b = (1.21 * j) / 7;
    pts.push([0.84 * sin(b) * cos(a), 0.84 * cos(b), 0.84 * sin(b) * sin(a)]);
  }
  tube(umb, pts, 0.011, steel);
  S(umb, ...pts[7], 0.028, 0.028, 0.028, glow);
  if (i % 2 === 0) drips.push([umb, ...pts[7], 0.66]);
}
ring(umb, 0, 0.296, 0, 0.786, 0.012, iv, "y");
tube(
  umb,
  [
    [0, 0.96, 0],
    [0, -0.42, 0],
    [0.1, -0.51, 0],
    [0.2, -0.42, 0],
  ],
  0.019,
  ink,
);
for (let i = 0; i < 68; i++) {
  let a = R(0, tau),
    b = R(0.18, 1.2);
  S(umb, 0.845 * sin(b) * cos(a), 0.845 * cos(b), 0.845 * sin(b) * sin(a), 0.011, 0.014, 0.011, frost);
}
// Slipway and inverted clinker dinghy, propped above the wet ground.
let slip = G(world, -9.35, H, 6.9);
B(slip, 0, 0.15, -1.46, 4.05, 0.32, 4.73, stone, true);
for (let x of [-1.46, 1.46]) B(slip, x, 0.326, -1.46, 0.12, 0.09, 4.73, rusty);
let ramp = G(world, -9.35, H + 0.31, 7.8);
ramp.rotation.x = Math.atan2(2.16, 4.2);
let rl = Math.hypot(2.16, 4.2);
B(ramp, 0, -0.12, rl / 2, 4.06, 0.24, rl, stone, true);
for (let x of [-1.46, 1.46]) B(ramp, x, 0.024, rl / 2, 0.12, 0.075, rl, rusty);
for (let i = 0; i < 20; i++) B(ramp, 0, 0.005, i * 0.23, 2.73, 0.014, 0.033, tidal);
B(world, -9.35, -0.62, 7.79, 4.08, 4.12, 0.04, stone);
B(world, -9.35, -1.72, 11.97, 4.08, 1.88, 0.04, tidal);
let skiff = G(world, -9.25, H + 0.88, 6.8);
for (let z of [-1.27, 1.1]) for (let s of [-1, 1]) B(skiff, s * 0.53, -0.27, z, 0.15, 0.63, 0.16, wood, true);
for (let s of [-1, 1])
  for (let j = 0; j < 6; j++) {
    let pts = [];
    for (let i = 0; i <= 14; i++) {
      let u = i / 14;
      pts.push([
        s * (0.93 - 0.143 * j) * pow(max(0.002, sin(pi * u)), 0.52),
        j * 0.102 + 0.14 * pow(2 * u - 1, 2),
        4.32 * (u - 0.5),
      ]);
    }
    for (let i = 1; i < pts.length; i++) {
      let a = pts[i - 1],
        b = pts[i],
        up = (q) => [q[0] * max(0, 1 - 0.146 / (0.93 - 0.143 * j)), q[1] + 0.116, q[2]];
      quad(skiff, a, b, up(b), up(a), j === 0 ? teal : j % 2 ? wood : 0xcd8852);
    }
    tube(skiff, pts, 0.014, 0x62452f);
  }
rod(skiff, [0, 0.64, -2.1], [0, 0.64, 2.1], 0.048, wood);
