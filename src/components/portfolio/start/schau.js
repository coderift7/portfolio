// One large procedural object per trade. Everything around it is plain HTML.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), V = (x, y, z) => new T.Vector3(x, y, z), V2 = (x, y) => new T.Vector2(x, y);
const rng = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const back = t => { t = cl(t); const c = 1.3; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const M = (color, o = {}) => new T.MeshPhysicalMaterial({color, roughness: .5, ...o});
function add(g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
const lathe = (p, n = 72) => new T.LatheGeometry(new T.SplineCurve(p.map(q => V2(...q))).getPoints(p.length * 7), n);
const turned = (p, n = 72) => new T.LatheGeometry(p.map(q => V2(...q)), n);
function paint(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
function wood(a, b, s) { return paint(512, 512, (c, w, h) => { const r = rng(s); c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; for (let i = 0; i < 95; i++) { c.globalAlpha = .08 + r() * .22; c.lineWidth = .6 + r() * 3; const y = r() * h, k = r() * 9; c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x / 90 + k) * 7 + Math.sin(x / 31 + k * 2) * 1.6); c.stroke(); } }); }
// tube with changing radius along a curve; colour callback gets (t, angle)
function rope(curve, n, m, rad, col) {
  const F = curve.computeFrenetFrames(n), P = [], C = [], I = [], c = new T.Color();
  for (let i = 0; i <= n; i++) { const t = i / n, o = curve.getPointAt(t), r = rad(t); for (let j = 0; j <= m; j++) { const a = j / m * TAU, d = F.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); P.push(o.x + d.x * r, o.y + d.y * r, o.z + d.z * r); col(c, t, d, o); C.push(c.r, c.g, c.b); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const STEEL = () => M('#d5dadd', {metalness: 1, roughness: .2}), DARK = () => M('#2b3033', {metalness: .8, roughness: .38});

/* ---------- the six objects, about 2.6 units tall, looking towards +z ---------- */
const BAU = {
  cafe() {
    const g = new T.Group(), por = M('#fbf7ef', {roughness: .16, clearcoat: 1, clearcoatRoughness: .1, side: T.DoubleSide}), rim = M('#b4512e', {roughness: .25, clearcoat: 1});
    add(g, lathe([[0, 0], [.62, .01], [.95, .07], [1.36, .2], [1.45, .27], [1.41, .29], [1.1, .2], [.68, .12], [0, .11]]), por); add(g, new T.TorusGeometry(1.445, .017, 8, 90), rim, 0, .276, 0, Math.PI / 2);
    add(g, lathe([[0, .14], [.36, .14], [.42, .19], [.5, .3], [.78, .62], [.92, 1.02], [.945, 1.28], [.915, 1.3], [.885, 1.27], [.86, 1.02], [.7, .62], [.4, .34], [0, .3]]), por); add(g, new T.TorusGeometry(.93, .019, 8, 80), rim, 0, 1.292, 0, Math.PI / 2);
    const h = new T.CatmullRomCurve3([V(.86, 1.08, 0), V(1.14, 1.16, 0), V(1.4, 1.02, 0), V(1.36, .72, 0), V(1.08, .52, 0), V(.72, .5, 0)]); add(g, new T.TubeGeometry(h, 40, .075, 12), por);
    const art = paint(512, 512, (c, w) => { const m = w / 2, q = c.createRadialGradient(m, m, 20, m, m, m); q.addColorStop(0, '#b06f3a'); q.addColorStop(.8, '#8a4d22'); q.addColorStop(1, '#5e3114'); c.fillStyle = q; c.fillRect(0, 0, w, w); const herz = (y, k, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(m, y + 78 * k); c.bezierCurveTo(m - 150 * k, y - 10 * k, m - 92 * k, y - 96 * k, m, y - 38 * k); c.bezierCurveTo(m + 92 * k, y - 96 * k, m + 150 * k, y - 10 * k, m, y + 78 * k); c.fill(); };
      for (const [y, k] of [[318, 1.32], [228, .98], [158, .62]]) { herz(y + 5, k * 1.1, '#94582a'); herz(y, k, '#fbeed8'); } });
    add(g, new T.CircleGeometry(.885, 64), M('#fff', {map: art, roughness: .32}), 0, 1.17, 0, -Math.PI / 2, 0, .35);
    const spoon = new T.Group(); add(spoon, new T.SphereGeometry(.19, 24, 14).scale(1.35, .3, .85), STEEL()); add(spoon, new RoundedBoxGeometry(1.15, .035, .075, 3, .015), STEEL(), .78, .03, 0); spoon.position.set(-.25, .32, 1.12); spoon.rotation.set(0, .28, .04); g.add(spoon);
    const dampf = [], tex = paint(64, 256, (c, w, h) => { for (let i = 0; i < 130; i++) { const t = i / 130, x = w / 2 + Math.sin(t * 7) * 11, r = 7 + t * 10, q = c.createRadialGradient(x, h - t * h, 0, x, h - t * h, r); q.addColorStop(0, `rgba(255,255,255,${.1 * Math.sin(Math.PI * t)})`); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); } });
    for (let i = 0; i < 3; i++) { const m = new T.Mesh(new T.PlaneGeometry(.55, 1.6), new T.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, side: T.DoubleSide})); m.position.set(-.35 + i * .35, 1.9, .1 * i); g.add(m); dampf.push(m); }
    g.userData.tick = t => dampf.forEach((m, i) => { const q = (t * .22 + i * .37) % 1; m.position.y = 1.65 + q * .75; m.material.opacity = Math.sin(Math.PI * q) * .8; m.scale.x = (i % 2 ? 1 : -1) * (.8 + q * .5); });
    const o = new T.Group(); g.rotation.x = .62; g.position.y = -.75; o.add(g); o.userData.dreh = g; o.userData.tick = g.userData.tick; return o;
  },
  baeckerei() {
    const g = new T.Group(), P = [[-.8, -.5, .3], [-.5, -.16, .32], [-.15, .1, .26], [.15, .34, .13], [.46, .74, 0], [.95, .9, 0], [1.36, .5, 0], [1.33, -.2, 0], [.88, -.8, 0], [0, -1.06, .02], [-.88, -.8, 0], [-1.33, -.2, 0], [-1.36, .5, 0], [-.95, .9, 0], [-.46, .74, 0], [-.15, .34, .3], [.15, .1, .4], [.5, -.16, .33], [.8, -.5, .3]].map(p => V(...p));
    const cu = new T.CatmullRomCurve3(P), rad = t => .115 + .2 * Math.pow(Math.sin(Math.PI * cl(t * 1.04 - .02)), 1.7), A = new T.Color('#7d3208'), B = new T.Color('#c26a1c'), H = new T.Color('#f0cd8e'), D = new T.Color('#5c2204');
    const geo = rope(cu, 260, 26, rad, (c, t, d, o) => { const n = .5 + .5 * Math.sin(o.x * 9 + d.y * 5) * Math.sin(o.y * 7 + d.x * 4); c.copy(A).lerp(B, cl(.25 + d.z * .45 + n * .3)); if (d.z < -.2) c.lerp(D, .5); const s = Math.abs(t - .5) < .115 ? cl(1.5 - Math.abs(d.y * .9 + .12 - Math.sin(t * 60) * .05) * 5) * cl(d.z * 3) * cl((.115 - Math.abs(t - .5)) * 26) : 0; c.lerp(H, s); });
    add(g, geo, M('#fff', {vertexColors: true, roughness: .34, clearcoat: .7, clearcoatRoughness: .3, side: T.DoubleSide}));
    for (const e of [0, 1]) add(g, new T.SphereGeometry(rad(e) * 1.02, 18, 12), M('#a3530f', {roughness: .35, clearcoat: .7}), ...cu.getPointAt(e).toArray());
    const r = rng(9), n = 105, s = new T.InstancedMesh(new T.BoxGeometry(.062, .05, .055), M('#fffdf6', {roughness: .3}), n), m = new T.Object3D(); s.castShadow = true;
    for (let i = 0; i < n; i++) { const t = .03 + r() * .94, f = Math.floor(t * 100) / 100, o = cu.getPointAt(f), tg = cu.getTangentAt(f), side = V(-tg.y, tg.x, 0).normalize(), a = (r() - .5) * 1.7, R = rad(f) * 1.0; m.position.copy(o).addScaledVector(side, Math.sin(a) * R).add(V(0, 0, Math.cos(a) * R)); m.rotation.set(r() * 6, r() * 6, r() * 6); m.scale.setScalar(Math.abs(t - .5) < .1 ? .001 : .7 + r() * .7); m.updateMatrix(); s.setMatrixAt(i, m.matrix); } g.add(s);
    g.scale.setScalar(1.02); g.rotation.x = -.12; const o = new T.Group(); o.add(g); return o;
  },
  friseur() {
    const o = new T.Group(), g = new T.Group(), st = STEEL(), gold = M('#d9a441', {metalness: 1, roughness: .22}), hs = [];
    for (const s of [1, -1]) {
      const h = new T.Group(), sh = new T.Shape(); sh.moveTo(-.1 * s, -.15); sh.lineTo(.13 * s, -.1); sh.quadraticCurveTo(.2 * s, .7, .03 * s, 1.95); sh.lineTo(-.02 * s, 1.93); sh.quadraticCurveTo(-.05 * s, .8, -.1 * s, -.15);
      add(h, new T.ExtrudeGeometry(sh, {depth: .045, bevelEnabled: true, bevelSize: .014, bevelThickness: .018, bevelSegments: 3, curveSegments: 24}), st, 0, 0, s > 0 ? .02 : -.075);
      const sc = new T.CatmullRomCurve3([V(0, -.05, 0), V(-.13 * s, -.45, 0), V(-.24 * s, -.8, 0), V(-.34 * s, -1.05, 0)]); add(h, new T.TubeGeometry(sc, 24, .078, 12), st, 0, 0, s > 0 ? .03 : -.03);
      add(h, new T.TorusGeometry(.31, .072, 16, 48).scale(.88, 1.12, 1), gold, -.42 * s, -1.38, s > 0 ? .03 : -.03, 0, 0, -.2 * s); g.add(h); hs.push([h, s]);
    }
    add(g, new T.CylinderGeometry(.11, .11, .24, 28), gold, 0, 0, 0, Math.PI / 2); add(g, new T.BoxGeometry(.15, .022, .03), DARK(), 0, 0, .12, 0, 0, .6);
    const k = new T.Group(), hm = M('#1f2430', {roughness: .3, clearcoat: 1}); add(k, new RoundedBoxGeometry(2.5, .22, .09, 4, .04), hm); for (let i = 0; i < 44; i++) add(k, new T.BoxGeometry(i < 24 ? .026 : .017, .44, .05), hm, -1.2 + i * (i < 24 ? .056 : .0555), -.3, 0); k.position.set(.55, -.35, -.3); k.rotation.z = -1.02; o.add(k);
    g.rotation.z = .5; g.position.set(-.05, -.02, .12); g.scale.setScalar(.95); o.add(g); o.userData.k = .86;
    o.userData.tick = (t, a) => { const q = .19 + .035 * Math.sin(t * 1.3) - .16 * a * Math.abs(Math.sin(a * 9.5)); hs.forEach(([h, s]) => h.rotation.z = -q * s); }; return o;
  },
  schreiner() {
    const o = new T.Group(), g = new T.Group(), w1 = M('#fff', {map: wood('#c98d4e', '#7b4316', 3), roughness: .45, clearcoat: .35}), w2 = M('#fff', {map: wood('#8c4a22', '#4a1f0a', 7), roughness: .35, clearcoat: .6}), w3 = M('#fff', {map: wood('#ecc88e', '#b98242', 11), roughness: .7});
    add(g, new RoundedBoxGeometry(3.5, .2, 1.25, 3, .03), w3, 0, -.75, 0);
    const b = new T.Group(), sh = new T.Shape(); sh.moveTo(-1.2, 0); sh.lineTo(1.2, 0); sh.lineTo(1.2, .42); sh.quadraticCurveTo(1.12, .56, .9, .56); sh.lineTo(.28, .56); sh.lineTo(.06, .12); sh.lineTo(-.05, .12); sh.lineTo(-.28, .56); sh.lineTo(-.95, .56); sh.quadraticCurveTo(-1.2, .54, -1.2, .3); sh.lineTo(-1.2, 0);
    add(b, new T.ExtrudeGeometry(sh, {depth: .62, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3}), w1, 0, 0, -.31);
    add(b, new RoundedBoxGeometry(.05, 1.12, .46, 3, .012), STEEL(), -.22, .55, 0, 0, 0, .46); add(b, new RoundedBoxGeometry(.16, .62, .46, 3, .03), w2, -.06, .47, 0, 0, 0, .42);
    add(b, lathe([[0, 0], [.13, 0], [.1, .12], [.09, .22], [.17, .36], [.18, .47], [.1, .57], [0, .58]], 40), w2, .82, .55, 0);
    const hs = new T.Shape(); hs.moveTo(-.2, 0); hs.lineTo(.2, 0); hs.quadraticCurveTo(.12, .3, .1, .5); hs.quadraticCurveTo(.12, .72, .02, .84); hs.quadraticCurveTo(-.14, .9, -.24, .74); hs.quadraticCurveTo(-.1, .5, -.2, 0); add(b, new T.ExtrudeGeometry(hs, {depth: .12, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 4}), w2, -.82, .55, -.06);
    const n = 170, P = [], U = [], I = []; for (let i = 0; i <= n; i++) { const t = i / n, a = -.7 + t * 13, R = .11 + .3 * (1 - t), cx = .22 + .16 * Math.min(1, t * 4), cy = .66 + .32 * Math.min(1, t * 3); for (const z of [-.2, .2]) { P.push(cx + Math.cos(a) * R + (t < .06 ? (t - .06) * 2 : 0), cy + Math.sin(a) * R - (t < .06 ? (.06 - t) * 6 : 0), z + t * .2); U.push(t * 3, z + .5); } if (i < n) { const q = i * 2; I.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); } }
    const cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); cg.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); cg.setIndex(I); cg.computeVertexNormals(); add(b, cg, M('#ffe9c4', {map: w3.map, side: T.DoubleSide, roughness: .6}));
    b.position.y = -.64; g.add(b); g.rotation.set(.5, -.5, 0); g.scale.setScalar(.92); o.add(g); o.userData.dreh = g; o.userData.tick = (t, a) => { b.position.x = .1 * Math.sin(t * .8) + .45 * Math.sin(a * TAU); }; return o;
  },
  werkstatt() {
    const o = new T.Group(), g = new T.Group(), gum = M('#1b1c1e', {roughness: .82}), alu = M('#cfd4d8', {metalness: 1, roughness: .24});
    add(g, turned([[.93, -.33], [1.05, -.4], [1.27, -.41], [1.4, -.36], [1.45, -.26], [1.455, 0], [1.45, .26], [1.4, .36], [1.27, .41], [1.05, .4], [.93, .33]], 110), gum, 0, 0, 0, Math.PI / 2);
    const m = new T.Object3D(), pr = new T.InstancedMesh(new RoundedBoxGeometry(.075, .05, .155, 2, .012), gum, 54 * 4); for (let i = 0; i < 54; i++) for (let k = 0; k < 4; k++) { const a = (i + (k % 2) * .5) / 54 * TAU; m.position.set(Math.cos(a) * 1.465, Math.sin(a) * 1.465, -.27 + k * .18); m.rotation.set(0, 0, a + Math.PI / 2); m.updateMatrix(); pr.setMatrixAt(i * 4 + k, m.matrix); } pr.castShadow = true; g.add(pr);
    add(g, new T.TorusGeometry(1.2, .012, 6, 90), M('#5b5f63', {roughness: .7}), 0, 0, .415);
    add(g, turned([[.97, .36], [.98, .33], [.9, .28], [.86, .1], [.86, -.3], [.94, -.34]], 90), M('#aeb4b9', {metalness: 1, roughness: .3, side: T.DoubleSide}), 0, 0, 0, Math.PI / 2); add(g, new T.TorusGeometry(.95, .032, 12, 90), alu, 0, 0, .34);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const sh = new T.Shape(); sh.moveTo(-.055, .12); sh.lineTo(.055, .12); sh.quadraticCurveTo(.045, .5, .06, .93); sh.lineTo(-.06, .93); sh.quadraticCurveTo(-.045, .5, -.055, .12); const q = add(g, new T.ExtrudeGeometry(sh, {depth: .07, bevelEnabled: true, bevelSize: .022, bevelThickness: .035, bevelSegments: 3}), alu, 0, 0, .2); q.rotation.z = i / 5 * TAU + s * .15; q.rotation.x = 0; }
    add(g, new T.CylinderGeometry(.25, .3, .14, 40), alu, 0, 0, .27, Math.PI / 2); add(g, new T.CylinderGeometry(.115, .125, .06, 32), M('#d8342a', {roughness: .25, clearcoat: 1}), 0, 0, .36, Math.PI / 2); for (let i = 0; i < 5; i++) add(g, new T.CylinderGeometry(.034, .034, .05, 6), DARK(), Math.cos(i / 5 * TAU + .3) * .19, Math.sin(i / 5 * TAU + .3) * .19, .35, Math.PI / 2);
    const br = new T.Group(); add(br, new T.CylinderGeometry(.72, .72, .05, 60), M('#83898d', {metalness: 1, roughness: .42}), 0, 0, -.02, Math.PI / 2); add(br, new RoundedBoxGeometry(.34, .62, .2, 4, .06), M('#d8342a', {roughness: .35, clearcoat: .8}), .6, .12, .02, 0, 0, .2); o.add(br);
    o.add(g); o.userData.k = .84; o.userData.tick = (t, a) => { g.rotation.z = -t * .25 - a * a * (3 - 2 * a) * TAU; }; return o;
  },
  gasthaus() {
    const o = new T.Group(), g = new T.Group(), bier = paint(8, 256, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffc23a'); q.addColorStop(.55, '#f0980f'); q.addColorStop(1, '#c86a04'); c.fillStyle = q; c.fillRect(0, 0, w, h); });
    add(g, lathe([[0, .13], [.5, .14], [.58, .3], [.6, 1], [.64, 1.95], [.64, 2.02], [0, 2.02]], 60), new T.MeshPhysicalMaterial({map: bier, emissive: '#d97a00', emissiveMap: bier, emissiveIntensity: .16, roughness: .12, clearcoat: 1}));
    const gl = new T.MeshPhysicalMaterial({color: '#eaf6ff', transparent: true, opacity: .1, roughness: .03, clearcoat: 1, side: T.DoubleSide, depthWrite: false, envMapIntensity: 2.6}), G2 = add(g, lathe([[0, 0], [.6, 0], [.66, .05], [.67, .3], [.69, 1], [.73, 2], [.75, 2.5], [.71, 2.5], [.69, 2], [.65, 1], [.6, .16], [0, .1]], 72), gl); G2.castShadow = false; G2.renderOrder = 3;
    const rip = new T.InstancedMesh(new T.SphereGeometry(.12, 16, 12), new T.MeshPhysicalMaterial({color: '#fff', transparent: true, opacity: .16, roughness: .02, clearcoat: 1, depthWrite: false, envMapIntensity: 3}), 30), m = new T.Object3D(); for (let i = 0; i < 30; i++) { const a = (i % 10 + (Math.floor(i / 10) % 2) * .5) / 10 * TAU, y = .42 + Math.floor(i / 10) * .4; m.position.set(Math.cos(a) * .655, y, Math.sin(a) * .655); m.rotation.y = -a; m.scale.set(.35, 1.5, 1.45); m.updateMatrix(); rip.setMatrixAt(i, m.matrix); } g.add(rip);
    const hk = new T.CatmullRomCurve3([V(.68, 2.05, 0), V(1.05, 2.12, 0), V(1.27, 1.8, 0), V(1.27, 1.15, 0), V(1.08, .68, 0), V(.66, .62, 0)]), hg = add(g, new T.TubeGeometry(hk, 50, .1, 16), new T.MeshPhysicalMaterial({color: '#dff0fb', transparent: true, opacity: .42, roughness: .04, clearcoat: 1, envMapIntensity: 2.4})); hg.castShadow = false;
    const sch = M('#fffaf0', {roughness: .75, sheen: .5}), r = rng(4); add(g, lathe([[0, 1.98], [.64, 1.98], [.69, 2.2], [.72, 2.5], [.74, 2.6], [.62, 2.76], [0, 2.82]], 60), sch); const bl = new T.InstancedMesh(new T.SphereGeometry(.15, 14, 10), sch, 58); for (let i = 0; i < 58; i++) { const a = i * 2.4, q = Math.sqrt(i / 58) * .64; m.position.set(Math.cos(a) * q, 2.7 - q * q * .22 + r() * .05, Math.sin(a) * q); m.rotation.set(0, 0, 0); m.scale.setScalar(.6 + r() * .8); m.updateMatrix(); bl.setMatrixAt(i, m.matrix); } bl.castShadow = true; g.add(bl);
    for (const [x, y, z, l] of [[.42, 2.3, .56, .55], [-.35, 2.4, .62, .34]]) add(g, new T.CapsuleGeometry(.075, l, 6, 14), sch, x, y, z);
    const bub = new T.InstancedMesh(new T.SphereGeometry(.016, 8, 6), new T.MeshBasicMaterial({color: '#fff3c8'}), 46), bs = [...Array(46)].map(() => [r() * TAU, r(), .2 + r() * .3]); g.add(bub);
    add(g, new T.CylinderGeometry(1.02, 1.02, .05, 60), M('#fff', {map: paint(256, 256, (c, w) => { c.fillStyle = '#f3e7cf'; c.fillRect(0, 0, w, w); c.strokeStyle = '#a3262a'; c.lineWidth = 7; c.beginPath(); c.arc(w / 2, w / 2, 112, 0, 7); c.stroke(); }), roughness: .9}), 0, -.03, 0);
    g.position.y = -1.32; g.rotation.x = .16; o.add(g); o.userData.dreh = g; o.userData.k = .84;
    o.userData.tick = t => { bs.forEach(([a, p, s], i) => { const y = (p + t * s * .35) % 1; m.position.set(Math.cos(a) * .635, .2 + y * 1.75, Math.sin(a) * .635); m.scale.setScalar(.6 + y); m.rotation.set(0, 0, 0); m.updateMatrix(); bub.setMatrixAt(i, m.matrix); }); bub.instanceMatrix.needsUpdate = true; }; return o;
  }
};

export function createSchau(canvas) {
  const R = new T.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true}); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = .9; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .5, 90); cam.position.z = 24; S.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .03).texture; S.environmentIntensity = .6;
  const sun = new T.DirectionalLight('#fff3df', 2.7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {near: 1, far: 40}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 6;
  const kante = new T.DirectionalLight('#fff', 1.4); kante.position.set(7, 3, -6); S.add(sun, sun.target, kante, new T.HemisphereLight('#fff', '#8a7a6a', .55));
  const W = new T.Group(); S.add(W);
  // catches the shadow, so the object stands in front of the coloured hexagon instead of floating
  const wand = new T.Mesh(new T.PlaneGeometry(9, 9), new T.ShadowMaterial({opacity: .15})); wand.position.z = -1.9; wand.receiveShadow = true; W.add(wand);
  let art = '', obj = null, alt = null, t = 0, wuchs = 0, akt = 0, W_ = 0, H_ = 0, da = {};
  function setArt(a, sofort) { if (a === art) return; art = a; if (obj) { if (alt) W.remove(alt); alt = obj; } obj = da[a] ??= BAU[a](); W.add(obj); wuchs = sofort ? 1 : 0; akt = 0; }
  function size() { W_ = canvas.clientWidth; H_ = canvas.clientHeight; if (!W_ || !H_) return; R.setPixelRatio(Math.min(devicePixelRatio, W_ < 700 ? 2 : 1.75)); R.setSize(W_, H_, false); cam.aspect = W_ / H_; cam.updateProjectionMatrix(); }
  // o: dt, x, y (centre, 0..1), w (object width in px), pitch, spin, still (no entrance), sway (0 at rest .. 1)
  function render(o) {
    if (!W_) return false; t += o.dt * o.sway; wuchs = o.still ? 1 : Math.min(1, wuchs + o.dt / .85); if (akt > 0) akt = Math.max(0, akt - o.dt / 1.1);
    const vh = 2 * cam.position.z * Math.tan(cam.fov * Math.PI / 360), s = o.w * vh / H_ / 3.1; W.position.set((o.x - .5) * vh * cam.aspect, (.5 - o.y) * vh, 0); W.scale.setScalar(s);
    if (obj) { const k = back(cl((wuchs - .25) / .75)), g = obj.userData.k ?? 1, d = obj.userData.dreh; let r = o.spin + Math.sin(t * .5) * .1 + (1 - k) * -2.2; if (akt > 0 && ['cafe', 'baeckerei', 'gasthaus'].includes(art)) r += (1 - akt) * (1 - akt) * (3 - 2 * (1 - akt)) * TAU; obj.scale.setScalar(Math.max(.001, k) * 1.06 * g); if (d) d.rotation.y = (d.userData.y ??= d.rotation.y) + r; /* tilted objects turn on their own axis, so nobody sees them from below */ obj.rotation.set(o.pitch + Math.sin(t * .7) * .035, d ? 0 : r, 0); obj.position.y = Math.sin(t * .9) * .03; obj.userData.tick?.(t, akt); }
    if (alt) { const k = 1 - cl(wuchs / .3); if (k <= 0) { W.remove(alt); alt = null; } else { alt.scale.setScalar(Math.max(.001, k) * 1.06 * (alt.userData.k ?? 1)); alt.rotation.y += .12; } }
    sun.position.set(W.position.x - 3.2, W.position.y + 5, 12); sun.target.position.copy(W.position); const c = 3.4 * s; Object.assign(sun.shadow.camera, {left: -c, right: c, top: c, bottom: -c}); sun.shadow.camera.updateProjectionMatrix(); R.render(S, cam); return o.sway > 0 || wuchs < 1 || akt > 0;
  }
  size(); return {setArt, size, render, tipp() { if (akt <= 0) akt = 1; }, warm() { const k = Object.keys(BAU).find(q => !da[q]); if (k) { da[k] = BAU[k](); R.compile(da[k], cam, S); } return !!k; }, dispose() { for (const g of Object.values(da)) if (!g.parent) S.add(g); S.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) if (m) { m.map?.dispose(); m.dispose(); } }); S.environment.dispose(); R.dispose(); }};
}
