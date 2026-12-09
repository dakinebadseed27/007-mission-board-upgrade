/*
  hive-graph.js — zero-dependency animated network graph.
  Drop a <canvas id="hive-graph"></canvas> anywhere and call:
    HiveGraph.mount('hive-graph', { nodes: [...] })
  nodes: [{ id, label, status: 'ok'|'warn'|'off' }]
  Edges are drawn hub-and-spoke from a center "M" node to every other node.
  Pure canvas 2D, no build step, no npm install — safe for a hands-off setup.
*/
(function (global) {
  function mount(canvasId, opts) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const nodes = (opts && opts.nodes) || [];
    const colors = { ok: '#c9a227', warn: '#b5742e', off: '#4a5265', line: 'rgba(201,162,39,0.25)' };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = Math.max(240, rect.width * 0.4);
    }
    resize();
    window.addEventListener('resize', resize);

    const center = () => ({ x: canvas.width / 2, y: canvas.height / 2 });
    let t = 0;

    function positions() {
      const c = center();
      const r = Math.min(canvas.width, canvas.height) * 0.36;
      return nodes.map((n, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        return { ...n, x: c.x + r * Math.cos(angle), y: c.y + r * Math.sin(angle) };
      });
    }

    function draw() {
      t += 0.015;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const c = center();
      const pts = positions();

      // edges, center to each node, pulsing dash
      pts.forEach((p, i) => {
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = colors.line;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.lineDashOffset = -t * 20 - i * 3;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // center node "M"
      const pulse = 4 + Math.sin(t * 2) * 1.5;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 16 + pulse, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(201,162,39,0.15)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(c.x, c.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = colors.ok;
      ctx.fill();
      ctx.fillStyle = '#0a0e14';
      ctx.font = 'bold 12px Courier New';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', c.x, c.y + 1);

      // outer nodes
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = colors[p.status] || colors.off;
        ctx.fill();
        ctx.strokeStyle = '#0a0e14';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#d8dde6';
        ctx.font = '11px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText(p.label || p.id, p.x, p.y + 20);
      });

      requestAnimationFrame(draw);
    }
    draw();
  }

  global.HiveGraph = { mount };
})(window);
