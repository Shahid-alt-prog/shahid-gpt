import { useEffect, useRef } from 'react';

/**
 * Cinematic canvas "video" background:
 *  - Layer 1: Slow aurora / nebula colour washes
 *  - Layer 2: Drifting star-field particles
 *  - Layer 3: Floating network graph (connected dots)
 */
export default function VideoBackground() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // ── Resize ───────────────────────────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Particles (star-field) ────────────────────────────────────────────────
    const PARTICLE_COUNT = 120;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.4 + 0.2,
      vx:    (Math.random() - 0.5) * 0.18,
      vy:    (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    // ── Network nodes ──────────────────────────────────────────────────────────
    const NODE_COUNT = 40;
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r:  Math.random() * 1.2 + 0.4,
    }));

    // ── Aurora state ───────────────────────────────────────────────────────────
    let t = 0;

    // ── Draw aurora layer ──────────────────────────────────────────────────────
    function drawAurora(w, h) {
      // Cyan aurora — top-left
      const cx1 = w * (0.15 + 0.1 * Math.sin(t * 0.4));
      const cy1 = h * (0.15 + 0.05 * Math.cos(t * 0.3));
      const rg1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, w * 0.55);
      rg1.addColorStop(0,   `hsla(186,100%,52%,${0.10 + 0.04 * Math.sin(t * 0.5)})`);
      rg1.addColorStop(0.5, `hsla(200,90%,45%,${0.04 + 0.02 * Math.cos(t * 0.4)})`);
      rg1.addColorStop(1,   'hsla(186,100%,50%,0)');
      ctx.fillStyle = rg1;
      ctx.fillRect(0, 0, w, h);

      // Violet aurora — mid-right
      const cx2 = w * (0.80 + 0.08 * Math.cos(t * 0.35));
      const cy2 = h * (0.35 + 0.08 * Math.sin(t * 0.45));
      const rg2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, w * 0.48);
      rg2.addColorStop(0,   `hsla(265,80%,62%,${0.09 + 0.03 * Math.cos(t * 0.5)})`);
      rg2.addColorStop(0.5, `hsla(280,70%,50%,${0.03 + 0.01 * Math.sin(t * 0.4)})`);
      rg2.addColorStop(1,   'hsla(265,80%,60%,0)');
      ctx.fillStyle = rg2;
      ctx.fillRect(0, 0, w, h);

      // Gold aurora — bottom-center
      const cx3 = w * (0.48 + 0.06 * Math.sin(t * 0.28));
      const cy3 = h * (0.80 + 0.04 * Math.cos(t * 0.38));
      const rg3 = ctx.createRadialGradient(cx3, cy3, 0, cx3, cy3, w * 0.38);
      rg3.addColorStop(0,   `hsla(40,95%,55%,${0.06 + 0.02 * Math.sin(t * 0.4)})`);
      rg3.addColorStop(1,   'hsla(40,95%,55%,0)');
      ctx.fillStyle = rg3;
      ctx.fillRect(0, 0, w, h);
    }

    // ── Draw particle star-field ────────────────────────────────────────────────
    function drawParticles(w, h) {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        const twinkle = p.alpha * (0.7 + 0.3 * Math.sin(t * 1.2 + p.x));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,240,255,${twinkle})`;
        ctx.fill();
      }
    }

    // ── Draw network graph ─────────────────────────────────────────────────────
    const LINK_DIST = 160;
    function drawNetwork(w, h) {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      // Lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d  = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const a = (1 - d / LINK_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(6,182,212,${a})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Dots
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6,182,212,0.35)';
        ctx.fill();
      }
    }

    // ── Scanline vignette overlay ──────────────────────────────────────────────
    function drawVignette(w, h) {
      const vg = ctx.createRadialGradient(w/2, h/2, h*0.2, w/2, h/2, h*0.9);
      vg.addColorStop(0,   'rgba(7,11,22,0)');
      vg.addColorStop(1,   'rgba(7,11,22,0.72)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }

    // ── Main loop ──────────────────────────────────────────────────────────────
    function loop() {
      const w = canvas.width;
      const h = canvas.height;
      t += 0.008;

      // Clear with near-black
      ctx.fillStyle = 'hsl(226,30%,4%)';
      ctx.fillRect(0, 0, w, h);

      drawAurora(w, h);
      drawNetwork(w, h);
      drawParticles(w, h);
      drawVignette(w, h);

      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ display: 'block' }}
    />
  );
}
