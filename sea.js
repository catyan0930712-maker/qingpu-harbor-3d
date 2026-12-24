const keySky = C(0xff00ff);
const timeU = { value: 0 },
  sunU = { value: 1 };
const waterGroup = G(scene),
  mirrors = [0, H].map((y) => ({
    y,
    rt: new T.WebGLRenderTarget(768, 512, { type: T.HalfFloatType }),
    vp: new T.Matrix4(),
    camera: new T.PerspectiveCamera(),
    clip: new T.Plane(V(0, 1, 0), -y + 0.014),
  }));
function reflect(m) {
  let c = m.camera;
  c.projectionMatrix.copy(cam.projectionMatrix);
  c.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  c.position.copy(cam.position);
  c.position.y = 2 * m.y - c.position.y;
  let d = cam.getWorldDirection(V());
  d.y *= -1;
  c.up.set(0, 1, 0).applyQuaternion(cam.quaternion);
  c.up.y *= -1;
  c.lookAt(c.position.clone().add(d));
  c.updateMatrixWorld();
  m.vp.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
  ren.clippingPlanes = [m.clip];
  ren.setRenderTarget(m.rt);
  ren.render(scene, c);
}
function draw() {
  cam.updateMatrixWorld();
  sky.position.copy(cam.position);
  sky.visible = false;
  scene.background = keySky;
  waterGroup.visible = false;
  ren.shadowMap.autoUpdate = false;
  ren.shadowMap.needsUpdate = true;
  reflect(mirrors[0]);
  if (cam.position.y > H) reflect(mirrors[1]);
  ren.clippingPlanes = [];
  ren.setRenderTarget(null);
  scene.background = null;
  sky.visible = true;
  waterGroup.visible = true;
  present();
}
const noiseGL = `
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float band(float x,float a,float b,float c,float d){return smoothstep(a,b,x)*(1.-smoothstep(c,d,x));}
`;
function surface(pool) {
  let m = mirrors[+pool];
  return new T.ShaderMaterial({
    uniforms: { tex: { value: m.rt.texture }, vp: { value: m.vp }, t: timeU, lightK: sunU },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `uniform float t;varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;${pool ? "" : "P.y+=.017*sin(P.x*2.3+t*1.2+sin(P.z*1.9))+.012*sin(P.z*3.7-t*1.6+P.x);"}gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
    fragmentShader: `uniform sampler2D tex;uniform mat4 vp;uniform float t,lightK;varying vec3 P;${noiseGL}
void main(){vec2 p=P.xz;float f=band(mod(t+.31*p.x+.13*p.y+60.,20.),7.,8.6,10.,13.);vec2 q=p*vec2(1.24,4.35);float a=noise2(q+vec2(t*.4,sin(t*.6+p.x)*.64)),b=noise2(q*1.95-vec2(t*.53,t*.76)),n=a*.64+b*.36;float fine=noise2(q*4.+t);float k=n+.12*(fine-.5)*(1.+f*2.);
vec4 ref=vp*vec4(P,1.);vec2 uv=ref.xy/ref.w*.5+.5;uv+=vec2(b-.5,floor(k*9.)/9.-.43)*vec2(.012,.048)*${pool ? ".22" : "1."};vec3 r=texture2D(tex,clamp(uv,.001,.999)).rgb;
float l=dot(r,vec3(.21,.69,.10));float fres=pow(1.-abs(normalize(cameraPosition-P).y),2.);
float sky=step(.16,r.r-r.g)*step(.16,r.b-r.g);r=mix(r,vec3(.69,.89,.94),sky);vec3 c;float alpha;
${
  pool
    ? `c=mix(vec3(.35,.59,.69),r,.87);alpha=.81;if(k>.8)c+=.17;`
    : `
float wall=min(abs(p.x+4.),abs(p.y+6.));float nearWall=1.-smoothstep(.05,1.5,wall+.32*n);
vec3 base=mix(vec3(.008,.33,.40),vec3(.046,.67,.60),.51+.36*sin(p.x*.51+p.y*.33)+.16*floor(4.*n)/4.);
base=mix(base,vec3(.012,.15,.22),nearWall*.76);
vec3 paint=l<.12?vec3(.012,.13,.19):l<.29?vec3(.018,.29,.34):l<.52?vec3(.10,.54,.54):vec3(.66,.91,.85);
if(r.r>r.g*1.45)paint=mix(paint,r,.6);

float reflectK=mix(.81,.065+.19*fres,sky);c=mix(base,paint,reflectK);
if(k>.69)c+=vec3(.05,.095,.088);if(k<.34)c*=.88;if(k>.797&&sky>.5)c+=vec3(.22,.26,.21);
float foam=(1.-smoothstep(.06,.45,wall))*step(.53,k);
foam=max(foam,(1.-smoothstep(.35,1.45,length((p-vec2(10.34,-5.1))*vec2(.64,1.))))*step(.46,k));
c=mix(c,vec3(.8,1.,.96),foam*.94);
float glitter=step(.815,k+.06*fine)*smoothstep(.27,.72,noise2(p*.7+t*.17));c=mix(c,vec3(1.,.99,.74),glitter*lightK);
alpha=clamp(.60+reflectK*.33+glitter+foam,.65,1.);`
}
c*=.80+.20*lightK;gl_FragColor=vec4(c,alpha);
#include <colorspace_fragment>
}`,
  });
}
const seaMat = surface(false),
  poolMat = surface(true);
function seaRect(l, r, a, b) {
  let o = M(
    waterGroup,
    new T.PlaneGeometry(r - l, b - a, Math.ceil((r - l) * 9), Math.ceil((b - a) * 9)),
    seaMat,
    (l + r) / 2,
    0,
    (a + b) / 2,
  );
  o.rotation.x = -pi / 2;
  o.renderOrder = 3;
}
seaRect(-11.4, -7.3, 10.65, 12);
seaRect(-4, 16, -6, 7);
seaRect(0.5, 16, 7, 12);
seaRect(6, 16, -16, -8.6);
seaRect(11, 16, -8.6, -6);
const section = new T.ShaderMaterial({
  transparent: true,
  side: T.DoubleSide,
  depthWrite: false,
  uniforms: { t: timeU },
  vertexShader:
    "varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",
  fragmentShader: `varying vec3 P;uniform float t;${noiseGL}void main(){float y=clamp(-P.y/2.65,0.,1.);float n=noise2(vec2((P.x+P.z)*2.+.5*sin(P.y*2.+t),P.y*.7+t*.17));vec3 c=mix(vec3(.04,.75,.66),vec3(.008,.17,.27),y);c+=.12*n*(1.-y);if(y<.012)c+=.44;gl_FragColor=vec4(c,.34+.23*y);
#include <colorspace_fragment>
}`,
});
for (let [x, z, a, b] of [
  [-11.4, 12, -7.3, 12],
  [0.5, 12, 16, 12],
  [16, 12, 16, -16],
  [16, -16, 6, -16],
]) {
  quad(waterGroup, [x, D, z], [a, D, b], [a, 0, b], [x, 0, z], section).renderOrder = 5;
  rod(world, [x, 0, z], [a, 0, b], 0.013, frost);
}
const puddles = [
  [-1.5, 10.07, 1.38, 0.37, H],
  [-2.49, 7.86, 0.91, 0.33, H],
  [-5.68, 4.24, 1.15, 0.47, H],
  [-4.95, -3.36, 0.47, 0.91, H],
  [1.17, -7.05, 1.22, 0.31, H],
  [-2.79, -8.09, 1.41, 0.55, H + 0.09],
  [-6.4, 9.2, 0.71, 1.46, H],
  [-0.39, 8.91, 0.24, 0.52, H],
];
for (let [x, z, w, d, y] of puddles) {
  let v = [[x, y + 0.009, z]],
    idx = [];
  for (let i = 0; i < 80; i++) {
    let a = (tau * i) / 80,
      r = 1 + 0.1 * sin(5 * a + x) + 0.06 * sin(11 * a) + R(-0.04, 0.04);
    v.push([x + w * r * cos(a), y + 0.009, z + d * r * sin(a)]);
    idx.push(0, 1 + i, 1 + ((i + 1) % 80));
  }
  M(waterGroup, geo(v, idx), poolMat).renderOrder = 2;
}
for (let i = 0; i < 760; i++) {
  let x = R(-3.95, 11.92),
    z = R(-5.95, 11.93),
    r = R(0.028, 0.22);
  if (x < 0.6 && z > 7) continue;
  S(
    world,
    x,
    D + 0.052,
    z,
    r,
    r * 0.55,
    r * 0.72,
    pick([0x347e79, 0x73b4a4, 0x6f9d8c, 0x9fbaa2, 0x336d70]),
    true,
  );
}
tire(world, 5.5, D + 0.19, 11.12, 0.62, "y");
tire(world, 10.99, D + 0.24, 4.12, 0.65, "y");
for (let i = 0; i < 38; i++) {
  let a = i * 0.14;
  let o = ring(
    world,
    3.5 + a,
    D + 0.13,
    11.32 + 0.28 * sin(a * 1.6),
    0.093,
    0.024,
    0x4b5446,
    i % 2 ? "y" : "z",
    10,
  );
  o.scale.x = 1.37;
}
for (let i = 0; i < 76; i++) {
  let x = R(0.81, 11.69),
    z = i < 26 ? R(10.86, 11.8) : R(-5, 11.5);
  if (i > 50) x = 11.57;
  let g = moving(world, x, D + 0.04, z);
  for (let j = 0; j < 6; j++) {
    let a = R(-0.25, 0.25),
      h = R(0.2, 0.88);
    tube(
      g,
      [
        [0, 0, 0],
        [a * 0.6, h * 0.45, 0.05],
        [a, h * 0.77, 0],
        [a + 0.08, h, 0.02],
      ],
      R(0.015, 0.034),
      pick([0x248660, 0x459844, 0x116c59]),
      7,
    );
  }
  anim.push((t) => (g.rotation.z = 0.14 * sin(t * 1.5 + x + z)));
}
for (let i = 0; i < 26; i++) {
  let g = moving(world, -3.94, R(-1.9, -0.4), R(-5.8, 6.9));
  for (let j = 0; j < 3; j++)
    tube(
      g,
      [
        [0, 0, 0],
        [0.12, 0.2, j * 0.05],
        [0.18, 0.46, j * 0.08],
      ],
      0.03,
      teal,
    );
  anim.push((t) => (g.rotation.x = 0.24 * sin(t + i)));
}
const shoal = [];
for (let i = 0; i < 48; i++) {
  let g = moving(world),
    col = pick([0x15596b, 0x226f83, 0xf5b85a, 0x98dfc5]);
  S(g, 0, 0, 0, 0.143, 0.055, 0.047, col, true);
  Y(g, -0.151, 0, 0, 0.07, 0.097, col, 0.004, 4).rotation.z = -pi / 2;
  S(g, 0.083, 0.013, 0.038, 0.011, 0.011, 0.011, black);
  shoal.push(g);
}
let startled = -99;
anim.push((t) => {
  let a = pulse(t - startled, 0, 0.5, 1, 3.6);
  shoal.forEach((g, i) => {
    let q = i < 25,
      u = t * 0.46 + i * 0.075,
      b = i * 2.4;
    g.position.set(
      (q ? 6.4 : 10.65) + cos(u) * (q ? 2.18 : 0.57) + 0.43 * sin(b) + a * 0.81 * sin(b),
      -1.22 + 0.42 * sin(b * 3) + 0.17 * sin(2 * u) + a * 0.31 * cos(b),
      (q ? 10.79 : 3.3) + sin(u) * (q ? 0.56 : 2.62) + 0.28 * cos(b) + a * 0.54 * cos(b),
    );
    g.rotation.y =
      Math.atan2(-cos(u) * (q ? 0.56 : 2.62), -sin(u) * (q ? 2.18 : 0.57)) + 0.13 * sin(10 * t + i);
  });
});
function circles(N) {
  let v = [];
  for (let j = 0; j < 24; j++) for (let a of [j, j + 1]) v.push(cos((a * tau) / 24), 0, sin((a * tau) / 24));
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
  for (let i = 0; i < N; i++) {
    let p = i < 20 ? puddles[i % puddles.length] : null,
      x = p ? p[0] + R(-0.42, 0.42) * p[2] : R(-3.9, 11.9),
      z = p ? p[1] + R(-0.42, 0.42) * p[3] : R(-5.96, 11.9);
    if (!p && x < 0.5 && z > 7) continue;
    let q = G(waterGroup, x, p ? p[4] + 0.018 : 0.032, z),
      m = new T.LineBasicMaterial({ color: 0xe8fffc, transparent: true, depthWrite: false }),
      phase = R(),
      rate = R(0.45, 0.94);
    for (let k of [1, 0.62]) {
      let o = new T.LineSegments(g, m);
      o.scale.setScalar(k);
      o.renderOrder = 7;
      q.add(o);
    }
    anim.push((t) => {
      let u = (t * rate + phase) % 1;
      q.scale.setScalar(0.017 + u * (p ? 0.16 : 0.29));
      m.opacity = 0.55 * (1 - u) * (0.45 + 0.55 * sunU.value);
    });
  }
}
circles(144);
const rainGeo = new T.BufferGeometry(),
  drops = Array.from({ length: 1450 }, () => [R(-12, 16), R(-16, 12), R(), R(6, 10), R(0.1, 0.29)]),
  rainPos = new T.Float32BufferAttribute(new Float32Array(drops.length * 6), 3);
rainGeo.setAttribute("position", rainPos);
let rain = new T.LineSegments(
  rainGeo,
  new T.LineBasicMaterial({ color: 0xfff7bf, transparent: true, opacity: 0.59, depthWrite: false }),
);
rain.frustumCulled = false;
rain.renderOrder = 9;
scene.add(rain);
function lull(t) {
  return pulse(t, 12, 15, 22, 26);
}
anim.push((t) => {
  let count = Math.floor(870 + 260 * sin(t * 0.49) - 545 * lull(t));
  rainGeo.setDrawRange(0, count * 2);
  for (let i = 0; i < count; i++) {
    let [x, z, a, v, h] = drops[i],
      y = 10 * ((a + 100 - (t * v) / 10) % 1),
      s = 0.33 + 0.46 * gust(t, x, z);
    x += s * (y - 5);
    if (
      x > 16 ||
      x < -12 ||
      (x > -5.9 && x < 4.9 && z < -7.23 && z > -11.6 && y < 4.8) ||
      land.some(([l, r, b, d]) => x > l && x < r && z > b && z < d && y < H)
    ) {
      y = -2.79;
      h = 0;
    }
    rainPos.setXYZ(2 * i, x, y, z);
    rainPos.setXYZ(2 * i + 1, x + h * s, y + h, z + 0.035 * h);
  }
  rainPos.needsUpdate = true;
  rain.material.opacity = 0.48 + 0.32 * sunU.value;
});
const bow = G(scene, 5.8, 0.7, -3.7);
for (let i = 0; i < 6; i++) {
  let m = flat([0xff8d80, 0xffcb71, 0xfff7a2, 0x8be6ab, 0x87ccff, 0xb3a7ff][i], 0.08);
  M(bow, new T.TorusGeometry(5.2 - i * 0.062, 0.044, 5, 72, pi), m);
  anim.push((t) => (m.opacity = 0.078 * pulse(t, 15, 17, 20, 23)));
}
bow.rotation.y = 0.32;
const trail = [];
for (let i = 0; i < 120; i++) {
  let o = S(waterGroup, 0, 0, 0, 0.12, 0.014, 0.08, frost, true);
  o.renderOrder = 8;
  trail.push(o);
}
anim.push((t) => {
  for (let i = 0; i < trail.length; i++) {
    let age = (i * 0.041 + t) % 3.6,
      u = t - age,
      o = trail[i];
    o.visible = u > 38.5 && u < 58.2;
    if (!o.visible) continue;
    let [x, z, a] = course(u),
      stern = u > 56 ? 1.7 : -1.97,
      s = (i % 2 ? 1 : -1) * (0.54 + age * 0.55 + 0.16 * sin(i * 21));
    o.position.set(x + stern * sin(a) + s * cos(a), 0.05, z + stern * cos(a) - s * sin(a));
    o.scale.set(0.21 * (1 - age / 3.6), 0.014, 0.12 * (1 - age / 3.6));
    if (o.position.x > 15.94 || o.position.z < -15.8) o.visible = false;
  }
});
for (let i = 0; i < 65; i++) {
  let x = R(9.09, 11.59),
    z = R(-5.96, -3.75),
    o = S(waterGroup, x, 0.037, z, 0.12, 0.02, 0.07, frost, true);
  o.renderOrder = 8;
  anim.push((t) => {
    let a = 0.51 + 0.48 * sin(t * 1.65 + x * 4 + z * 3) + 0.5 * wakeAt(t, x, z);
    o.scale.set(0.123 * a, 0.018, 0.061 * a);
    o.position.z = z + 0.11 * sin(t + x);
  });
}
for (let [p, x, y, z, h] of drips) {
  let o = S(scene, 0, 0, 0, 0.017, 0.03, 0.017, frost),
    phase = R(),
    rate = R(0.28, 0.69),
    bead = S(p, x, y, z, 0.021, 0.024, 0.021, glow);
  anim.push((t) => {
    let u = (phase + t * rate) % 1;
    o.visible = u < 0.22;
    if (o.visible) {
      o.position.copy(p.localToWorld(V(x, y, z)));
      o.position.y -= h * pow(u / 0.22, 2);
    }
  });
}
function movingLight() {
  let all = new Set();
  world.traverse((o) => {
    if (o.material?.isMeshStandardMaterial) all.add(o.material);
  });
  for (let m of all) {
    m.onBeforeCompile = (s) => {
      s.uniforms.harborT = timeU;
      s.vertexShader =
        "varying vec3 wharfP;\n" +
        s.vertexShader.replace(
          "#include <project_vertex>",
          "#include <project_vertex>\nwharfP=(modelMatrix*vec4(transformed,1.)).xyz;",
        );
      s.fragmentShader =
        "varying vec3 wharfP;uniform float harborT;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `float ct=harborT-.23*wharfP.x-.09*wharfP.z;float cc=smoothstep(30.,34.,ct)*(1.-smoothstep(36.,41.,ct));outgoingLight*=mix(vec3(1.),vec3(.66,.77,.86),cc);if(wharfP.y<-.04){float w=sin(wharfP.x*7.+sin(wharfP.z*4.+harborT)+harborT)+cos(wharfP.z*8.+sin(wharfP.x*5.-harborT));outgoingLight=mix(outgoingLight*vec3(.46,.91,.95),vec3(.01,.25,.27),.25)+vec3(.08,.19,.13)*smoothstep(1.68,1.86,w);}
#include <opaque_fragment>`,
        );
    };
  }
}
