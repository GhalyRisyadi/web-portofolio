import { useEffect, useRef } from 'react';

// ----- Pengaturan efek partikel (ubah angka di sini) -----
const GAP = 3;                   // jarak antar partikel (px); lebih kecil = lebih rapat tapi lebih berat
const LINE_LEN = 5;              // panjang tiap garis kecil (px)
const LINE_W = 1.5;              // tebal tiap garis (px)
const RADIUS = 0.85;             // jangkauan sentuhan, kelipatan tinggi huruf
const POWER = 16;                // kekuatan hamburan saat disentuh
const SPRING = 0.07;             // tarikan kembali ke posisi awal (lebih besar = lebih cepat tersusun)
const DAMPING = 0.88;            // redaman gerak (lebih kecil = lebih cepat berhenti)
const SPIN = 1.1;                // putaran acak tiap garis saat berhamburan
const SPREAD_BELOW = 160;        // ruang di bawah nama supaya partikel bisa berhamburan (px)
const BASE_ANGLE = Math.PI / 2;  // arah garis saat tersusun (tegak lurus)
const HOT_COLOR = '#ff8fa0';     // warna garis yang sedang berhamburan

// Nama yang disusun dari ribuan garis kecil. Saat disentuh, garis-garis itu berhamburan
// lalu tertarik kembali sampai membentuk huruf seperti semula. Hanya dipakai di HP.
export default function ParticleName({ lines }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    // Pengguna yang mematikan animasi tetap melihat nama biasa
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    let cancelled = false;
    let frame = 0;
    let last = 0;
    let state = null;
    let resizeTimer = 0;
    let lastWidth = 0;

    const build = async () => {
      try {
        await document.fonts.load('100px "Anton SC"', lines.join(' '));
      } catch {
        return;
      }
      if (cancelled) return;

      const hero = wrap.closest('.hero');
      const h1 = hero.querySelector('.hero-name--fill');
      const heroStyle = getComputedStyle(hero);
      const offX = parseFloat(heroStyle.paddingLeft) || 0;
      const offY = parseFloat(heroStyle.paddingTop) || 0;
      const textW = wrap.clientWidth;
      if (textW < 50) return;
      lastWidth = textW;

      // Ukuran huruf: baris terpanjang dibuat selebar area nama
      const probe = document.createElement('canvas').getContext('2d');
      probe.font = '100px "Anton SC"';
      const widest = Math.max(...lines.map((line) => probe.measureText(line).width));
      const fontSize = Math.min(160, (textW / widest) * 100);
      probe.font = `${fontSize}px "Anton SC"`;
      const capH = probe.measureText('H').actualBoundingBoxAscent;
      const lineGap = capH * 0.14;
      const textH = Math.ceil(lines.length * capH + (lines.length - 1) * lineGap);

      // Canvas selebar hero, dari tepi atas hero sampai di bawah nama
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(hero.clientWidth);
      const ch = Math.ceil(offY + textH + SPREAD_BELOW);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      canvas.style.left = `${-offX}px`;
      canvas.style.top = `${-offY}px`;
      wrap.style.height = `${textH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Gambar nama di canvas bayangan, lalu ambil titik-titik di dalam huruf
      const off = document.createElement('canvas');
      off.width = Math.ceil(textW);
      off.height = textH;
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.font = `${fontSize}px "Anton SC"`;
      octx.fillStyle = '#fff';
      octx.textBaseline = 'alphabetic';
      lines.forEach((line, i) => {
        const m = octx.measureText(line);
        octx.fillText(line, m.actualBoundingBoxLeft, capH + i * (capH + lineGap));
      });
      const { data } = octx.getImageData(0, 0, off.width, off.height);

      const points = [];
      for (let y = GAP / 2; y < textH; y += GAP) {
        for (let x = GAP / 2; x < off.width; x += GAP) {
          if (data[((y | 0) * off.width + (x | 0)) * 4 + 3] > 140) points.push(x + offX, y + offY);
        }
      }

      const n = points.length / 2;
      const hx = new Float32Array(n);
      const hy = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        hx[i] = points[i * 2];
        hy[i] = points[i * 2 + 1];
      }
      const kk = new Float32Array(n);
      for (let i = 0; i < n; i++) kk[i] = 0.75 + Math.random() * 0.5;   // tiap garis kembali dengan kecepatan sedikit berbeda

      state = {
        n, hx, hy, kk,
        x: Float32Array.from(hx), y: Float32Array.from(hy),
        vx: new Float32Array(n), vy: new Float32Array(n),
        rot: new Float32Array(n), vr: new Float32Array(n),
        cw, ch, radius: capH * RADIUS,
        calm: getComputedStyle(h1).color,
        hot: HOT_COLOR
      };
      draw();
      document.documentElement.classList.add('particles-on');
    };

    const draw = () => {
      if (!state) return;
      const { n, x, y, hx, hy, rot, cw, ch } = state;
      ctx.clearRect(0, 0, cw, ch);
      ctx.lineWidth = LINE_W;
      const h = LINE_LEN / 2;
      // Dua lapis: garis yang sudah rapi (warna nama) dan yang sedang berhamburan (warna terang)
      for (let pass = 0; pass < 2; pass++) {
        ctx.strokeStyle = pass === 0 ? state.calm : state.hot;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const dx = x[i] - hx[i];
          const dy = y[i] - hy[i];
          const agitated = dx * dx + dy * dy > 36;
          if (agitated !== (pass === 1)) continue;
          const a = BASE_ANGLE + rot[i];
          const ox = Math.cos(a) * h;
          const oy = Math.sin(a) * h;
          ctx.moveTo(x[i] - ox, y[i] - oy);
          ctx.lineTo(x[i] + ox, y[i] + oy);
        }
        ctx.stroke();
      }
    };

    // Satu langkah fisika; mengembalikan true kalau masih ada yang bergerak
    const step = (dt) => {
      const { n, x, y, vx, vy, rot, vr, hx, hy, kk } = state;
      const damp = Math.pow(DAMPING, dt);
      let moving = false;
      for (let i = 0; i < n; i++) {
        const k = SPRING * kk[i];
        vx[i] = (vx[i] + (hx[i] - x[i]) * k * dt) * damp;
        vy[i] = (vy[i] + (hy[i] - y[i]) * k * dt) * damp;
        vr[i] = (vr[i] - rot[i] * 0.06 * dt) * damp;
        x[i] += vx[i] * dt;
        y[i] += vy[i] * dt;
        rot[i] += vr[i] * dt;
        if (
          Math.abs(hx[i] - x[i]) > 0.05 || Math.abs(hy[i] - y[i]) > 0.05 ||
          Math.abs(vx[i]) > 0.03 || Math.abs(vy[i]) > 0.03 ||
          Math.abs(rot[i]) > 0.01 || Math.abs(vr[i]) > 0.01
        ) moving = true;
      }
      if (!moving) {
        x.set(hx);
        y.set(hy);
        rot.fill(0);
        vx.fill(0);
        vy.fill(0);
        vr.fill(0);
      }
      return moving;
    };

    const tick = (now) => {
      frame = 0;
      const dt = Math.min(2.5, Math.max(0.5, (now - last) / 16.667));
      last = now;
      const moving = step(dt);
      draw();
      if (moving) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame || !state) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    // Sentuhan mengusir garis-garis di sekitarnya ke segala arah
    const push = (px, py, boost) => {
      if (!state) return;
      const { n, x, y, vx, vy, vr, radius } = state;
      const r = radius * boost;
      const r2 = r * r;
      for (let i = 0; i < n; i++) {
        const dx = x[i] - px;
        const dy = y[i] - py;
        const d2 = dx * dx + dy * dy;
        if (d2 > r2) continue;
        const d = Math.sqrt(d2) || 1;
        const f = Math.pow(1 - d / r, 1.5) * POWER * boost;
        const jitter = 0.6 + Math.random() * 0.8;
        vx[i] += (dx / d) * f * jitter + (Math.random() - 0.5) * f * 0.8;
        vy[i] += (dy / d) * f * jitter + (Math.random() - 0.5) * f * 0.8;
        vr[i] += (Math.random() - 0.5) * SPIN * (f / POWER);
      }
      wake();
    };

    const local = (event) => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };
    const onDown = (event) => {
      const [px, py] = local(event);
      push(px, py, 1.5);
    };
    const onMove = (event) => {
      if (event.pointerType === 'mouse' && event.buttons === 0) return;
      const [px, py] = local(event);
      push(px, py, 1);
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);

    // Kalau lebar berubah (layar diputar), susun ulang partikelnya
    const observer = new ResizeObserver(() => {
      if (Math.abs(wrap.clientWidth - lastWidth) < 2) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 200);
    });
    observer.observe(wrap);

    build();

    return () => {
      cancelled = true;
      clearTimeout(resizeTimer);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      document.documentElement.classList.remove('particles-on');
    };
  }, [lines]);

  return (
    <div className="particle-name" ref={wrapRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}