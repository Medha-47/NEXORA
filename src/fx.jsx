import { useEffect, useRef } from 'react';

const WORDS = ['नमस्ते', 'வணக்கம்', 'నమస్కారం', 'ನಮಸ್ಕಾರ', 'ഹലോ', 'Hello', 'Skills', 'Careers'];

/* 3D globe of skill nodes. Drawn on a 2D canvas with manual perspective projection (no extra libraries). */
export function Globe({ warp = false, small = false }) {
  const ref = useRef(null);
  const warpRef = useRef(warp);
  warpRef.current = warp;

  useEffect(() => {
    const c = ref.current;
    const x = c.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = small ? 60 : 110;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (2 * (i + 0.5)) / N;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, w: i % 14 === 0 ? WORDS[(i / 14) | 0] : null, k: i % 3 });
    }
    const thr = small ? 0.72 : 0.52;
    const edges = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y, pts[i].z - pts[j].z);
        if (d < thr) edges.push([i, j]);
      }
    let W = 0, H = 0, ay = 0, mx = 0, my = 0, tx = 0, ty = 0, sc = 1, raf;
    const fit = () => {
      const r = c.parentElement.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      c.width = W * d; c.height = H * d;
      x.setTransform(d, 0, 0, d, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c.parentElement);
    const mv = (e) => { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener('pointermove', mv);

    const draw = () => {
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      sc += ((warpRef.current ? 2.3 : 1) - sc) * 0.045;
      if (!still) ay += warpRef.current ? 0.04 : 0.003 + mx * 0.004;
      const ax = 0.35 + my * 0.5;
      const R = Math.min(W, H) * 0.36 * sc, cx = W / 2, cy = H / 2;
      const ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax);
      x.clearRect(0, 0, W, H);
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
      g.addColorStop(0, 'rgba(255,181,63,.16)'); g.addColorStop(0.55, 'rgba(47,214,193,.06)'); g.addColorStop(1, 'transparent');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      const P = pts.map((p) => {
        const x1 = p.x * ca + p.z * sa, z1 = -p.x * sa + p.z * ca;
        const y2 = p.y * cb - z1 * sb, z2 = p.y * sb + z1 * cb;
        const f = 2.6 / (2.6 - z2);
        return { sx: cx + x1 * R * f, sy: cy + y2 * R * f, z: z2, f };
      });
      x.lineWidth = 1;
      for (const [i, j] of edges) {
        const a = P[i], b = P[j], d = (a.z + b.z) / 2;
        x.strokeStyle = `rgba(47,214,193,${0.05 + (d + 1) * 0.14})`;
        x.beginPath(); x.moveTo(a.sx, a.sy); x.lineTo(b.sx, b.sy); x.stroke();
      }
      const order = P.map((p, i) => i).sort((a, b) => P[a].z - P[b].z);
      for (const i of order) {
        const p = P[i], q = pts[i], al = 0.25 + (p.z + 1) * 0.37;
        if (q.w) {
          x.font = `600 ${(small ? 12 : 15) * p.f}px 'Noto Sans', 'Plus Jakarta Sans', sans-serif`;
          x.textAlign = 'center';
          x.fillStyle = `rgba(255,${190 + (p.z > 0 ? 30 : 0)},90,${al + 0.1})`;
          x.fillText(q.w, p.sx, p.sy);
        } else {
          x.fillStyle = q.k === 0 ? `rgba(255,181,63,${al})` : q.k === 1 ? `rgba(47,214,193,${al})` : `rgba(244,239,228,${al * 0.8})`;
          x.beginPath(); x.arc(p.sx, p.sy, (1.4 + (p.z + 1) * 1.3) * (small ? 0.8 : 1), 0, 6.283); x.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('pointermove', mv); };
  }, [small]);

  return <canvas ref={ref} className="globe" aria-hidden="true" />;
}

/* Mouse-follow 3D tilt + spotlight for cards, panels and big buttons (event delegation, no per-element code). */
export function useTilt() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const SEL = '.grid > .card, .auth, .talent-card, .modal-box, .lang-choice, .solid.big, .ag-node';
    let cur = null;
    const reset = (t) => { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); };
    const move = (e) => {
      const t = e.target.closest ? e.target.closest(SEL) : null;
      if (cur && cur !== t) reset(cur);
      cur = t;
      if (!t) return;
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      const k = t.classList.contains('solid') ? 14 : 7;
      t.style.setProperty('--ry', (px * k).toFixed(2) + 'deg');
      t.style.setProperty('--rx', (-py * k).toFixed(2) + 'deg');
      t.style.setProperty('--mx', (px + 0.5) * 100 + '%');
      t.style.setProperty('--my', (py + 0.5) * 100 + '%');
    };
    const leave = () => cur && reset(cur);
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
}
