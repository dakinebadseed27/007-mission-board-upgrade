/*
  hive-graph.js — zero-dependency animated network graph.
  Drop a <canvas id="hive-graph"></canvas> anywhere and call:
    HiveGraph.mount('hive-graph', { nodes: [...] })
  nodes: [{ id, label, status: 'ok'|'warn'|'off' }]
  A rotating radar sweep lights up each connector as it passes, data pulses
  travel the spokes live, and the center "M" node holds a gun-sight reticle.
  Pure canvas 2D, no build step, no npm install — safe for a hands-off setup.
*/
(function (global) {
  function mount(canvasId, opts) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const nodes = (opts && opts.nodes) || [];
    const colors = {
      ok: '#8fa3b3', warn: '#c23b3b', off: '#2b3542',
      line: 'rgba(143,163,179,0.18)', ring: 'rgba(143,163,179,0.14)',
      sweep: 'rgba(143,163,179,0.9)', bg: '#05070a', text: '#c7d0d9'
    };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = Math.max(260, rect.width * 0.42);
    }
    resize();
    window.addEventListener('resize', resize);

    const center = () => ({ x: canvas.width / 2, y: canvas.height / 2 });
    let t = 0;
    // one live pulse per node, looping from center to node and back
    const pulses = nodes.map(() => Math.random());

    function radius() {
      return Math.min(canvas.width, canvas.height) * 0.36;
    }

    function positions() {
      const c = center();
      const r = radius();
      return nodes.map((n, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        return { ...n, angle, x: c.x + r * Math.cos(angle), y: c.y + r * Math.sin(angle) };
      });
    }

    function angleDiff(a, b) {
      let d = Math.abs(a - b) % (Math.PI * 2);
      if (d > Math.PI) d = Math.PI * 2 - d;
      return d;
    }

    function draw() {
      t += 0.012;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const c = center();
      const r = radius();
      const pts = positions();
      const sweepAngle = (t * 0.9) % (Math.PI * 2);

      // outer scope rings, static
      [r * 0.5, r, r * 1.18].forEach((rad) => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = colors.ring;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      // tick marks around the outer ring, radar-scope style
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const len = i % 12 === 0 ? 9 : 4;
        ctx.beginPath();
        ctx.moveTo(c.x + (r * 1.18 - len) * Math.cos(a), c.y + (r * 1.18 - len) * Math.sin(a));
        ctx.lineTo(c.x + r * 1.18 * Math.cos(a), c.y + r * 1.18 * Math.sin(a));
        ctx.strokeStyle = colors.ring;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // rotating radar sweep, a fading wedge of light sweeping the scope
      const sweepR = r * 1.2;
      const grad = ctx.createConicGradient
        ? ctx.createConicGradient(sweepAngle - Math.PI / 2, c.x, c.y)
        : null;
      if (grad) {
        grad.addColorStop(0, 'rgba(143,163,179,0.35)');
        grad.addColorStop(0.08, 'rgba(143,163,179,0.08)');
        grad.addColorStop(0.18, 'rgba(143,163,179,0)');
        grad.addColorStop(1, 'rgba(143,163,179,0)');
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.arc(c.x, c.y, sweepR, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.arc(c.x, c.y, sweepR, sweepAngle - 0.5, sweepAngle);
        ctx.closePath();
        ctx.fillStyle = 'rgba(143,163,179,0.12)';
        ctx.fill();
      }
      // bright sweep line itself
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(c.x + sweepR * Math.cos(sweepAngle), c.y + sweepR * Math.sin(sweepAngle));
      ctx.strokeStyle = colors.sweep;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // spokes, center to each node
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = colors.line;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // live data pulses: a bright dot running each spoke, bouncing center<->node
      pts.forEach((p, i) => {
        if (p.status === 'off') return;
        let phase = (t * 0.35 + pulses[i]) % 2;
        const k = phase < 1 ? phase : 2 - phase; // 0 -> 1 -> 0
        const px = c.x + (p.x - c.x) * k;
        const py = c.y + (p.y - c.y) * k;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = p.status === 'warn' ? colors.warn : colors.sweep;
        ctx.shadowColor = p.status === 'warn' ? colors.warn : colors.sweep;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // sweep "ping": a node flashes bright as the beam crosses it
      pts.forEach((p) => {
        const diff = angleDiff(p.angle, sweepAngle);
        if (diff < 0.35) {
          const flash = 1 - diff / 0.35;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8 + flash * 10, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(143,163,179,${flash * 0.6})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });

      // center node "M" — gun-sight reticle ring, chrome fill, pulsing
      const pulse = 4 + Math.sin(t * 2) * 1.5;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 18 + pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(143,163,179,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      // crosshair ticks off the reticle
      [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
        ctx.beginPath();
        ctx.moveTo(c.x + 22 * Math.cos(a), c.y + 22 * Math.sin(a));
        ctx.lineTo(c.x + 28 * Math.cos(a), c.y + 28 * Math.sin(a));
        ctx.strokeStyle = 'rgba(143,163,179,0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(c.x, c.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = colors.ok;
      ctx.fill();
      ctx.fillStyle = colors.bg;
      ctx.font = 'bold 12px Consolas';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', c.x, c.y + 1);
      // crosshair dot, red, dead center
      ctx.beginPath();
      ctx.arc(c.x, c.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#c23b3b';
      ctx.fill();

      // outer nodes
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = colors[p.status] || colors.off;
        ctx.fill();
        ctx.strokeStyle = colors.bg;
        ctx.lineWidth = 2;
        ctx.stroke();
        if (p.status === 'warn') {
          const warnPulse = 2 + Math.sin(t * 5) * 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 10 + warnPulse, 0, Math.PI * 2);
          ctx.strokeStyle = colors.warn;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.fillStyle = colors.text;
        ctx.font = '11px Consolas';
        ctx.textAlign = 'center';
        ctx.fillText((p.label || p.id || '').toUpperCase(), p.x, p.y + 20);
      });

      requestAnimationFrame(draw);
    }
    draw();
  }

  global.HiveGraph = { mount };
})(window);
