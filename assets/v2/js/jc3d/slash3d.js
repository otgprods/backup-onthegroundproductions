/* Jamie Chadwick's Slash mark in 3D, one tone: JC Powder #7FA3D1, gloss finish, night stage.
   Ported from the final 3D model (claude.ai artifact "Slash in Powder Blue"); the shape is final, don't change it.
   On /graphics since 10 Dec 2026. The two halves slide together along the cut, it sways and floats, a glint runs
   along the cut, it tilts towards the cursor, and drag turns it. Loaded only when its block comes near the screen. */
import * as THREE from './three/three.module.min.js';
import { RoomEnvironment } from './three/RoomEnvironment.js';

const M = {"W":239.2,"H":176.01,"R":[{"o":[[166.34,0.07],[163.45,0.28],[160.54,0.63],[157.61,1.11],[155.07,1.65],[75.44,168.63],[77.2,167.75],[79.98,166.23],[82.72,164.59],[85.4,162.84],[88.02,160.98],[89.3,159.99],[90.11,160.98],[91.81,162.84],[92.7,163.73],[94.56,165.42],[95.53,166.23],[97.56,167.75],[99.69,169.15],[100.79,169.81],[101.91,170.43],[104.22,171.59],[105.41,172.11],[107.86,173.07],[110.37,173.9],[112.96,174.59],[114.28,174.89],[116.97,175.37],[119.7,175.72],[121.09,175.84],[122.49,175.93],[125.21,176.0],[195.32,176.0],[204.3,140.0],[134.41,140.0],[133.22,139.97],[132.17,139.89],[131.13,139.76],[130.11,139.58],[129.12,139.34],[128.15,139.05],[127.21,138.71],[126.3,138.32],[125.42,137.89],[124.57,137.4],[123.77,136.87],[123.0,136.29],[121.92,135.34],[121.26,134.66],[120.64,133.93],[120.07,133.17],[119.54,132.37],[119.06,131.53],[118.44,130.22],[117.94,128.84],[117.55,127.41],[117.28,125.92],[117.14,124.39],[117.12,122.82],[117.22,121.23],[117.44,119.62],[117.81,117.89],[132.71,58.11],[133.21,56.38],[133.79,54.77],[134.48,53.18],[135.0,52.13],[135.57,51.1],[136.52,49.58],[137.2,48.59],[137.93,47.63],[138.69,46.69],[139.5,45.78],[140.77,44.47],[142.12,43.23],[143.06,42.44],[144.03,41.7],[145.53,40.66],[146.56,40.01],[147.61,39.41],[149.21,38.6],[150.29,38.11],[151.39,37.68],[153.05,37.11],[154.72,36.66],[156.38,36.33],[157.49,36.17],[159.14,36.03],[160.34,36.0],[230.23,36.0],[239.2,0.0],[169.09,0.0]],"h":[]},{"o":[[141.89,6.06],[138.73,7.53],[135.93,9.0],[133.17,10.58],[130.46,12.27],[127.81,14.08],[125.22,15.99],[123.95,16.99],[121.48,19.05],[119.08,21.2],[116.77,23.45],[114.55,25.78],[112.43,28.18],[110.41,30.66],[108.49,33.2],[106.69,35.8],[105.0,38.46],[103.43,41.16],[102.7,42.53],[101.32,45.29],[100.07,48.08],[99.49,49.49],[98.44,52.31],[97.52,55.15],[97.11,56.58],[81.84,117.78],[81.48,119.08],[81.13,120.16],[80.73,121.23],[80.28,122.29],[79.78,123.34],[79.24,124.38],[78.64,125.41],[78.0,126.42],[77.32,127.4],[76.59,128.37],[75.83,129.31],[75.02,130.22],[74.18,131.1],[73.3,131.95],[72.4,132.77],[71.46,133.55],[70.49,134.3],[69.5,135.0],[68.48,135.67],[67.44,136.29],[66.38,136.87],[65.31,137.4],[64.23,137.88],[63.13,138.32],[62.03,138.71],[60.92,139.05],[59.81,139.34],[58.69,139.57],[57.58,139.76],[56.48,139.89],[55.38,139.97],[54.3,139.99],[53.22,139.97],[52.17,139.89],[51.13,139.76],[50.11,139.57],[49.12,139.34],[48.15,139.05],[47.21,138.71],[46.3,138.32],[45.42,137.88],[44.58,137.4],[43.77,136.87],[43.0,136.29],[42.27,135.67],[41.59,135.0],[40.95,134.3],[40.35,133.55],[39.8,132.77],[39.3,131.95],[38.85,131.1],[38.45,130.22],[38.1,129.31],[37.8,128.37],[37.55,127.4],[37.36,126.42],[37.22,125.41],[37.14,124.38],[37.11,123.34],[37.14,122.29],[37.22,121.23],[37.35,120.16],[37.54,119.08],[37.84,117.78],[45.26,88.0],[9.26,88.0],[1.73,118.22],[1.14,120.85],[0.64,123.69],[0.28,126.51],[0.07,129.32],[0.0,132.09],[0.08,134.84],[0.29,137.54],[0.66,140.2],[1.16,142.8],[1.81,145.34],[2.59,147.82],[3.52,150.23],[4.58,152.55],[5.77,154.8],[7.09,156.95],[8.54,159.02],[10.11,160.98],[11.8,162.84],[13.61,164.59],[15.53,166.23],[17.56,167.75],[19.68,169.16],[21.91,170.44],[24.22,171.59],[26.62,172.61],[29.1,173.51],[31.66,174.27],[34.28,174.89],[36.96,175.38],[39.7,175.73],[42.49,175.94],[45.32,176.01],[48.18,175.94],[51.07,175.73],[53.99,175.38],[56.91,174.89],[59.85,174.27],[61.92,173.73]],"h":[]}]}; // outline of the two pieces either side of the cut, SVG units, y down
const W = M.W, H = M.H;

export function start(section) {
  const cv = section.querySelector('canvas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { section.classList.add('is-still'); return; }   // no WebGL: the still image stays
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 0.74;   // Neutral keeps the powder blue true
  const S = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, 1, 8000);
  const pm = new THREE.PMREMGenerator(R);
  S.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;

  // the mark: two blocks, one each side of the slash
  const shape = r => { const s = new THREE.Shape(); r.o.forEach(([x, y], i) => i ? s.lineTo(x, -y) : s.moveTo(x, -y)); return s; };
  const DEPTH = 30;
  const SN = new THREE.Vector2(260, 124).normalize();   // across the cut, SVG space
  const SNw = new THREE.Vector3(SN.x, -SN.y, 0);         // same, world space
  const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#7fa3d1'), roughness: .34, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.05 * .6 });
  const root = new THREE.Group(); S.add(root);          // floats
  const pivot = new THREE.Group(); root.add(pivot);     // turns
  const pieces = M.R.map(r => {
    const g = new THREE.ExtrudeGeometry(shape(r), { depth: DEPTH, bevelEnabled: true, bevelThickness: 2.8, bevelSize: 2.2, bevelSegments: 6, curveSegments: 32 });
    g.translate(-W / 2, H / 2, -DEPTH / 2); g.computeVertexNormals();
    let c = 0; r.o.forEach(([x, y]) => c += (x - W / 2) * SN.x + (y - H / 2) * SN.y);
    const m = new THREE.Mesh(g, mat); m.userData.side = Math.sign(c); pivot.add(m); return m;
  });

  // light (night stage)
  S.add(new THREE.HemisphereLight(0xffffff, 0x1b2330, .12));
  const key = new THREE.DirectionalLight(0xffffff, .85); key.position.set(-200, 340, 260); S.add(key);
  const rim = new THREE.DirectionalLight(0xcfe0ff, 1.3); rim.position.set(260, 120, -320); S.add(rim);
  const sweep = new THREE.SpotLight(0xffffff, 0, 1600, .34, 1, 0); S.add(sweep); S.add(sweep.target);   // the glint along the cut

  function fit() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    R.setSize(w, h, false); cam.aspect = w / h;
    const r = Math.hypot(W, H) / 2, t = Math.tan(cam.fov * Math.PI / 360);
    const dist = Math.max((2 * r + 40) / (2 * t), (2 * r + 30) / (.9 * w / h) / (2 * t));
    const el = .16; cam.position.set(0, Math.sin(el) * dist, Math.cos(el) * dist); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
  }
  new ResizeObserver(fit).observe(cv); fit();

  // drag with inertia (sideways swipes on phones, vertical ones still scroll), hover tilt
  let yaw = 0, pitch = 0, vy = 0, vp = 0, free = false, idleT = 0, hover = [0, 0], hoverS = [0, 0], drag = null;
  cv.style.touchAction = 'pan-y';
  cv.addEventListener('pointerdown', e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); section.classList.add('is-drag'); free = true; idleT = 0; });
  cv.addEventListener('pointermove', e => {
    const b = cv.getBoundingClientRect();
    if (!drag || drag.id !== e.pointerId) { if (e.pointerType === 'mouse') hover = [(e.clientX - b.left) / b.width - .5, (e.clientY - b.top) / b.height - .5]; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; idleT = 0;
    vy = dx * .0075; vp = e.pointerType === 'mouse' ? dy * .005 : 0; yaw += vy; pitch = Math.max(-.5, Math.min(.75, pitch + vp));
  });
  const up = () => { drag = null; section.classList.remove('is-drag'); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hover = [0, 0]; });

  const ease = t => 1 - Math.pow(1 - t, 4);
  let t0 = 0, last = 0, intro = reduce ? 1 : 0, running = false, raf = 0, drawn = 0, shown = false;
  const a = new THREE.Vector3(-SN.y, -SN.x, 0).normalize();
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!t0) t0 = last = now;
    const F = window.__slashFreeze;   // only used to make the still image
    const dt = Math.min(.05, (now - last) / 1000); last = now; const time = F ? 30 : (now - t0) / 1000;
    if (intro < 1) intro = F ? 1 : Math.min(1, time / 1.9);
    const k = ease(intro);
    if (!drag) {
      idleT += dt;
      if (free && idleT > 6 && !reduce) free = false;
      if (!free) { yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); const g = F ? F.yaw : reduce ? -.35 : Math.sin(time * .42) * .62 - .12; yaw += F ? g - yaw : (g - yaw) * .03; pitch += ((reduce || F ? .06 : .06 + Math.sin(time * .31) * .05) - pitch) * (F ? 1 : .03); vy = vp = 0; }
      else { vy *= .93; vp *= .88; yaw += vy; pitch = Math.max(-.5, Math.min(.75, pitch + vp)); }
    }
    hoverS[0] += (hover[0] - hoverS[0]) * .05; hoverS[1] += (hover[1] - hoverS[1]) * .05;
    const apart = (1 - k) * 120;   // intro: the two halves slide together along the cut
    pieces.forEach(m => { const d = m.userData.side * apart; m.position.set(d * SNw.x, d * SNw.y, (1 - k) * m.userData.side * -40); });
    pivot.rotation.set(pitch + hoverS[1] * .14 + (1 - k) * .25, yaw + hoverS[0] * .22 - (1 - k) * .9, 0);
    root.position.y = reduce || F ? 0 : Math.sin(time * .9) * 3.5;
    const cyc = reduce || F ? 99 : (time - 1.6) % 7.5;   // glint: a narrow spot runs along the slash every few seconds
    if (cyc > 0 && cyc < 1.4) { const u = cyc / 1.4; sweep.position.set(0, 0, 520).addScaledVector(a, -260 + 520 * u); sweep.target.position.set(0, 0, 0).addScaledVector(a, -130 + 260 * u); sweep.intensity = Math.sin(u * Math.PI) * 2.2; }
    else sweep.intensity = 0;
    R.render(S, cam);
    if (!shown && ++drawn >= 3) { shown = true; section.classList.add('is-live'); setTimeout(() => section.classList.add('is-done'), 1400); }
  }
  const play = () => { if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : stop()), { rootMargin: '100px' }).observe(section);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else { const r = section.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) play(); }
  });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); section.classList.remove('is-live', 'is-done'); shown = false; drawn = 0; });
}
