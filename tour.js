bake(world);
movingLight();
let W = 0,
  HH = 0,
  aspect = 1;
function resize() {
  let w = innerWidth,
    h = innerHeight;
  if (w === W && h === HH) return;
  W = w;
  HH = h;
  aspect = w / h;
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 3840 / w, 2160 / h));
  ren.setSize(w, h);
  cam.aspect = aspect;
  cam.updateProjectionMatrix();
  for (let m of mirrors) {
    let k = Math.min(1, 1440 / w) * (m.y ? 0.53 : 0.83);
    m.rt.setSize(Math.max(16, Math.round(w * k)), Math.max(16, Math.round(h * k)));
  }
}
resize();
let focus = V(2, -0.79, -2),
  yaw = 0.6,
  pitch = 0.525,
  dist = 67,
  drag = null,
  seconds = 0,
  exporting = false,
  preview = false,
  rate = 30,
  last = performance.now(),
  saved = null;
function aim(a, b, f = 30) {
  cam.fov = f;
  cam.updateProjectionMatrix();
  cam.position.copy(a);
  cam.up.set(0, 1, 0);
  cam.lookAt(b);
  cam.updateMatrixWorld();
}
function orbit() {
  let d = dist * Math.max(1, 1.24 / aspect);
  aim(focus.clone().add(V(d * cos(pitch) * sin(yaw), d * sin(pitch), d * cos(pitch) * cos(yaw))), focus);
}
let paused = false,
  lastZoom = -1e4;
const pickRay = new T.Raycaster();
let canvas = ren.domElement;
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (exporting) return;
  preview = false;
  drag = [e.clientX, e.clientY, e.button || e.shiftKey];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointerup = canvas.onpointercancel = () => (drag = null);
canvas.onpointermove = (e) => {
  if (!drag || exporting) return;
  let dx = e.clientX - drag[0],
    dy = e.clientY - drag[1];
  drag[0] = e.clientX;
  drag[1] = e.clientY;
  if (drag[2]) {
    let k = ((dist * 0.54) / HH) * Math.max(1, 1.24 / aspect);
    focus
      .addScaledVector(V(1, 0, 0).applyQuaternion(cam.quaternion), -dx * k)
      .addScaledVector(V(0, 1, 0).applyQuaternion(cam.quaternion), dy * k);
  } else {
    yaw -= dx * 0.006;
    pitch = max(-0.34, min(1.49, pitch + dy * 0.005));
  }
};
canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (exporting) return;
    preview = false;
    orbit();
    let stamp = performance.now();
    if (e.deltaY < 0 && stamp - lastZoom > 320) {
      pickRay.setFromCamera(new T.Vector2((e.clientX / W) * 2 - 1, 1 - (e.clientY / HH) * 2), cam);
      let hit = pickRay
        .intersectObject(world, true)
        .find((h) => h.object.isMesh && !h.object.material.transparent);
      if (hit) {
        let dir = cam.getWorldDirection(V()),
          depth = hit.point.clone().sub(cam.position).dot(dir);
        focus.copy(cam.position).addScaledVector(dir, depth);
        dist = depth / Math.max(1, 1.24 / aspect);
      }
    }
    lastZoom = stamp;
    let old = dist;
    dist = max(1.12, min(112, dist * Math.exp(Math.sign(e.deltaY) * 0.115)));
    if (dist < old) {
      let q = V((e.clientX / W) * 2 - 1, 1 - (e.clientY / HH) * 2, 0)
          .unproject(cam)
          .sub(cam.position)
          .normalize(),
        d = cam.getWorldDirection(V()),
        p = cam.position.clone().addScaledVector(q, cam.position.distanceTo(focus) / max(0.1, q.dot(d)));
      focus.lerp(p, 1 - dist / old);
      if (dist < 17 && (old >= 17 || seconds - startled > 4)) startled = seconds;
    }
  },
  { passive: false },
);
function reset() {
  focus.set(2, -0.79, -2);
  yaw = 0.6;
  pitch = 0.525;
  dist = 67;
  preview = false;
}
canvas.ondblclick = () => {
  if (!exporting) reset();
};
onkeydown = (e) => {
  if (exporting) return;
  if (e.code === "KeyP") paused = !paused;
  if (/^[1-8]$/.test(e.key)) {
    let i = [1, 3, 4, 6, 7, 8, 9, 10][+e.key - 1],
      t = [6, 12, 15, 25.6, 28.5, 31.7, 37, 39][+e.key - 1];
    preview = false;
    seconds = t;
    startled = t;
    render(t, true);
    let q = cam.getWorldDirection(V()),
      target = i === 4 ? cat.position.clone().add(V(0.14, 0.25, 0)) : V(...shots[i][3]);
    let len = Math.max(0.7, target.sub(cam.position).dot(q));
    focus.copy(cam.position).addScaledVector(q, len);
    yaw = Math.atan2(-q.x, -q.z);
    pitch = Math.asin(-q.y);
    dist = (len * Math.tan((cam.fov * pi) / 360)) / Math.tan(pi / 12) / Math.max(1, 1.24 / aspect);
    startled = t;
  }
  if (e.code === "Space") {
    e.preventDefault();
    preview = !preview;
    paused = false;
    seconds = 0;
    cycle = 0;
    startled = -99;
  }
  if (e.key === "Escape" || e.key === "Home") reset();
};
// Shot times in seconds. Every channel is sampled from absolute scene time.
const shots = [
  [0, [39, 34, 47], [23, 18, 31], [2, -0.79, -2], [-1, 1.5, -1], 30],
  [5, [9, 5, 10], [6.2, 3.4, 5.6], [-1, 1.6, 1], [-1.65, 1.53, 1.7], 33],
  [8, [2.36, 2.56, 11.58], [1.58, 2.36, 11.08], [0.14, 1.86, 9.83], [0.14, 2.09, 9.83], 30],
  [10, [4.3, 3.9, 12.6], [3.4, 2.94, 11.67], [-1, 1.55, 8.43], [-0.95, 1.56, 8.54], 33],
  [14, [-5.4, 2.1, 9.7], [-3.68, 2.03, 9.67], [-8, 1.67, 7], [-5.1, 1.58, 7.5], 36],
  [18, [12, 7.8, 15], [10, 6.8, 14], [2, 2.2, -3.1], [2.8, 2.1, -3.8], 34],
  [22, [1.12, 2.37, 4.22], [-1.17, 1.91, 2.29], [-2.41, 1.56, 3.22], [-2.43, 1.55, 3.37], 44],
  [26, [-3.55, 2.89, -3.37], [-2.91, 2.45, -5.68], [-3.26, 2.56, -8.1], [-3.21, 2.46, -9.22], 42],
  [30, [0.84, 2.66, -5.37], [3.57, 2.51, -5.87], [2.23, 2.45, -9.33], [2.73, 2.45, -9.44], 37],
  [34, [8.1, 1.85, 18.4], [6.74, -0.96, 16.2], [6.3, -0.66, 10.65], [6.2, -1.59, 10.85], 35],
  [38, [16, 7.4, 1.6], [15.48, 5.8, 0.47], [9.22, 3.58, -7.1], [9.57, 3.58, -7.3], 42],
  [42, [22, 11, 12], [24, 14, -1], [9, 1, 0], [11, 1, -10], 36],
  [49, [25, 14, -1], [17, 13, 17], [11, 1, -10], [3.1, 1, 1.5], 35],
  [56, [23, 18, 31], [39, 34, 47], [-0.65, 1.3, -1], [2, -0.79, -2], 30],
];
function tour(t) {
  let i = shots.findLastIndex((s) => s[0] <= t),
    [a, p, q, r, s, f] = shots[i],
    b = shots[i + 1]?.[0] || 60,
    u = cl((t - a) / (b - a));
  u = mix(u, sm(u), 0.48);
  let eye = V(...p).lerp(V(...q), u),
    target = V(...r).lerp(V(...s), u);
  if (i === 4) {
    target.copy(cat.position).add(V(0.14, 0.25, 0));
    eye.copy(target).add(V(2.13 + 0.18 * u, 0.57, 1.88 - 0.61 * u));
  }
  if (i === 11 || i === 12) {
    let [x, z] = course(t);
    target.lerp(V(x, 1, z), 0.72);
  }
  if (aspect < 1.38)
    eye
      .sub(target)
      .multiplyScalar(1.38 / aspect)
      .add(target);
  aim(eye, target, f);
}
function render(t, film) {
  resize();
  if (!film) orbit();
  else startled = t >= 35.5 ? 35.5 : t >= 13.8 ? 13.8 : -99;
  timeU.value = t;
  sunU.value = 1 - cloud(t) * 0.53;
  sun.intensity = 2.55 * sunU.value;
  for (let fn of anim) fn(t);
  if (film) tour(t);
  let gaze = pulse(t - startled, 0, 0.34, 1.25, 2.5);
  if (gaze > 0) {
    let look = cam.position.clone().sub(cat.position);
    head.rotation.y = mix(
      head.rotation.y,
      Math.max(-1.18, Math.min(1.18, Math.atan2(-look.z, look.x) - cat.rotation.y)),
      gaze,
    );
  }
  draw();
}
function live(now) {
  let dt = min(0.35, (now - last) / 1000);
  last = now;
  if (!exporting) {
    if (!paused) seconds += dt;
    if (seconds >= 60) {
      seconds %= 60;
      cycle++;
      startled = -99;
      if (preview) preview = false;
    }
    render(seconds, preview);
  }
  requestAnimationFrame(live);
}
window.videoExport = {
  runs: ["tour"],
  async begin(id, { fps = 30 } = {}) {
    if (id !== "tour" || !Number.isFinite(fps) || fps <= 0) throw Error("tour / fps");
    if (!exporting) saved = { seconds, preview, cycle, startled, paused };
    exporting = true;
    cycle = 0;
    startled = -99;
    rate = fps;
    await document.fonts.ready;
    render(0, true);
    return { frames: Math.round(60 * fps) };
  },
  async frame(i) {
    if (!exporting || !Number.isInteger(i) || i < 0 || i >= Math.round(60 * rate)) throw RangeError("frame");
    render(i / rate, true);
  },
  end() {
    if (!exporting) return;
    ({ seconds, preview, cycle, startled, paused } = saved);
    exporting = false;
    last = performance.now();
    render(seconds, preview);
  },
};
render(0, false);
requestAnimationFrame(live);
