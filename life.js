const cat = moving(world),
  fur = 0xd88a42,
  belly = 0xffe9c2;
S(cat, 0, 0.24, 0, 0.35, 0.19, 0.175, fur);
S(cat, 0.1, 0.18, 0, 0.21, 0.12, 0.17, belly);
let head = moving(cat, 0.27, 0.39, 0);
S(head, 0, 0, 0, 0.199, 0.19, 0.211, fur);
for (let s of [-1, 1]) {
  Y(head, 0, 0.165, s * 0.126, 0.105, 0.19, fur, 0.007, 4);
  Y(head, 0.055, 0.17, s * 0.126, 0.057, 0.128, 0xdf8d79, 0.005, 4);
  S(head, 0.164, 0.025, s * 0.092, 0.026, 0.039, 0.027, black);
  S(head, 0.183, 0.039, s * 0.096, 0.008, 0.009, 0.008, white);
  S(head, 0.168, -0.063, s * 0.055, 0.067, 0.056, 0.064, belly);
  for (let j = -1; j <= 1; j++)
    rod(head, [0.2, -0.064, s * 0.07], [0.213, -0.046 + j * 0.03, s * 0.262], 0.0035, iv);
}
S(head, 0.226, -0.035, 0, 0.017, 0.013, 0.021, 0x9d5047);
for (let z of [-0.06, 0, 0.06]) rod(head, [0.1, 0.148, z], [0.142, 0.108, z], 0.013, 0x905331);
let legs = [];
for (let s of [-1, 1])
  for (let k of [-1, 1]) {
    let g = moving(cat, s * 0.19, 0.21, k * 0.1);
    Y(g, 0, -0.07, 0, 0.057, 0.18, fur);
    S(g, 0.022, -0.15, 0, 0.076, 0.055, 0.055, belly);
    legs.push(g);
  }
let tail = moving(cat, -0.27, 0.23, 0);
tube(
  tail,
  [
    [0, 0, 0],
    [-0.22, 0.06, 0],
    [-0.34, 0.25, 0.06],
    [-0.3, 0.39, 0.11],
  ],
  0.046,
  fur,
);
S(tail, -0.3, 0.39, 0.11, 0.047, 0.047, 0.047, belly);
let cycle = 0;
anim.push((t) => {
  let u = sm((t - 13) / 4) * (1 - sm((t - 22) / 2.8)),
    walk = (t > 13 && t < 17) || (t > 22 && t < 24.8),
    back = t > 21.55 && t < 25.3;
  cat.position.set(
    -8.78 + 3.25 * u,
    H + 0.004 + 0.31 * (1 - sm((u - 0.26) / 0.25)),
    6.93 +
      u * (0.39 + 0.21 * sin(cycle * 2.4)) +
      0.17 * sin(u * pi * 2) +
      0.09 * sin(cycle * 1.7) * sin(pi * u),
  );
  cat.rotation.y = -0.15 + pi * sm((t - 21.48) / 0.76) - pi * sm((t - 24.84) / 0.63);
  cat.scale.y = 0.66 + 0.34 * sm(u * 4);
  head.rotation.z = 0.12 + 0.24 * pulse(t - startled, 0, 0.32, 1.45, 2.5) + 0.045 * sin(2 * t);
  head.rotation.y = -0.42 - 0.26 * sin(t * 1.41);
  tail.rotation.x = 0.32 * sin(2 * t);
  legs.forEach(
    (g, i) => (g.rotation.z = walk ? 0.55 * sin(t * (back ? 17 : 11) + (i === 0 || i === 3 ? 0 : pi)) : 0.38),
  );
});
const gulls = [];
function gull() {
  let g = moving(world);
  S(g, 0, 0, 0, 0.18, 0.105, 0.094, white);
  S(g, 0.14, 0.086, 0, 0.084, 0.082, 0.078, white);
  rod(g, [0.195, 0.08, 0], [0.32, 0.071, 0], 0.032, gold, 0.004);
  let wings = [];
  for (let s of [-1, 1]) {
    S(g, 0.172, 0.107, s * 0.063, 0.013, 0.013, 0.013, black);
    rod(g, [0, -0.067, s * 0.034], [0.012, -0.151, s * 0.034], 0.011, 0xdf8b35);
    rod(g, [0.012, -0.151, s * 0.034], [0.065, -0.15, s * 0.034], 0.011, 0xdf8b35);
    let a = moving(g, 0, 0.044, s * 0.056);
    M(
      a,
      geo(
        [
          [0.08, 0, 0],
          [-0.13, 0, 0],
          [-0.1, 0.08, s * 0.27],
          [0.052, 0.1, s * 0.23],
          [-0.25, 0, s * 0.56],
          [-0.15, 0.046, s * 0.38],
        ],
        [0, 1, 2, 0, 2, 3, 2, 3, 5, 3, 4, 5],
      ),
      0xc6dbe5,
    );
    M(
      a,
      geo(
        [
          [-0.15, 0.046, s * 0.38],
          [-0.25, 0, s * 0.56],
          [-0.052, 0.065, s * 0.355],
        ],
        [0, 1, 2],
      ),
      ink,
    );
    wings.push(a);
  }
  return { g, wings };
}
for (let i = 0; i < 7; i++) gulls.push(gull());
anim.push((t) =>
  gulls.forEach(({ g, wings }, i) => {
    let a = t * (0.39 + i * 0.016) + i * 0.92,
      x = 1 + 6.4 * cos(a),
      z = 1 + 5.4 * sin(a),
      y = 4.87 + i * 0.24 + sin(1.5 * a) - 3.86 * pulse((t + 3 * i) % 30, 2, 5, 7, 10),
      perch =
        i === 0
          ? 1 - pulse(t, 9.13, 11.56, 52, 55)
          : i === 1
            ? pulse(t, 20, 23, 28, 30)
            : i === 2
              ? pulse(t, 29, 32, 39, 41)
              : 0;
    perch *= 1 - pulse(t - startled, 0, 0.64, 2.1, 4);
    let pos = i === 0 ? [0.14, 1.8, 9.83] : i === 1 ? [-2.4, 2.64, 3.12] : [6.8, 0.19, 5.8];
    g.position.set(mix(x, pos[0], perch), mix(y, pos[1], perch), mix(z, pos[2], perch));
    g.rotation.y = mix(Math.atan2(-cos(a), -sin(a)), -0.75 + 0.2 * sin(2 * t), perch);
    for (let j = 0; j < 2; j++) {
      let w = wings[j];
      w.rotation.x =
        (j ? 1 : -1) * mix(0.17 + 0.51 * sin(9 * t + i) * (0.55 + 0.45 * sin(t * 2)), 1.13, perch);
      w.rotation.y = (j ? -1 : 1) * perch * 1.34;
      w.scale.z = 1 - perch * 0.63;
    }
  }),
);
let mistM = new T.MeshBasicMaterial({
  map: texture(256, 96, (c) => {
    c.scale(1, 0.375);
    let g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "#e2ffff77");
    g.addColorStop(1, "#e2ffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  }),
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
});
for (let i = 0; i < 3; i++) {
  let o = M(scene, new T.PlaneGeometry(5.6, 1.3), mistM, 8, 0.56, -14.9 + i * 0.31);
  anim.push((t) => (o.position.x = 10.78 + 1.24 * sin(t * 0.14 + i * 2)));
}
