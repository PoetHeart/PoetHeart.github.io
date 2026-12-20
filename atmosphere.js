// The city remains a still illustration. Project the sky onto the artwork’s coordinate
// system, including the crop chosen by each responsive layout.
function startSky(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const tau = 2 * Math.PI;
  const { sin, cos, min, max } = Math;
  let width, height, scale, left;
  let frameId = 0;
  let last = 0;
  let time = 0;
  let visible = true;
  let paused = true;

  // Pre-render the translucent edges once, then drift banks at different depths.
  function cloudBank(seed) {
    const surface = document.createElement("canvas");
    surface.width = 620;
    surface.height = 132;
    const brush = surface.getContext("2d");
    brush.scale(1, .42);
    for (let i = 0; i < 47; i++) {
      const u = i / 46;
      const x = 65 + 490 * u;
      const y = 166 + 20 * sin(17 * u + seed) + 19 * sin(i * 59);
      const r = 48 + 27 * (1 + cos(9 * i + seed));
      const light = brush.createRadialGradient(x, y, 0, x, y, r);
      light.addColorStop(0, "rgba(247,252,255,.29)");
      light.addColorStop(.55, "rgba(235,246,249,.13)");
      light.addColorStop(1, "rgba(222,237,244,0)");
      brush.fillStyle = light;
      brush.globalAlpha = sin(u * Math.PI);
      brush.fillRect(x - r, y - r, r * 2, r * 2);
    }
    return surface;
  }

  const banks = [cloudBank(1), cloudBank(4)];
  function mist(x, y, size, phase, opacity) {
    context.globalAlpha = opacity;
    context.drawImage(banks[phase % 2], x + 100 * sin(time * .095 + phase),
      y + 7 * cos(time * .32 + phase), 620 * size, 132 * size);
  }

  // Each bird banks into the arc. The outer feathers lag the shoulder and
  // briefly level out during a glide. Nearer birds fly in a looser formation.
  const flock = [[0,0,1.04],[34,-17,.86],[60,8,.66],[81,-22,.74],[103,-5,.51],[150,-15,.43]];
  function birds(age, size, offset) {
    const u = (age % 26) / 26;
    const fade = min(1, u * 6, (1 - u) * 5);
    for (const [i, [dx, dy, depth]] of flock.entries()) {
      const t = age + i * .39;
      const phase = t * (8.7 + i * .27);
      const strength = min(1, max(0, 1.15 + sin(t * 1.25)));
      const lift = .26 + .5 * sin(phase) * strength;
      const tip = .17 + .73 * sin(phase - .62) * strength;
      const x = 1200 - 520 * u + dx * size;
      const y = 204 + offset + 67 * u - sin(tau * u) * 54 + dy + 7 * cos(t * .94);
      context.save();
      context.translate(x, y);
      context.rotate(.17 * cos(tau * u) - .085);
      const span = size * depth * 14;
      context.scale(span, span);
      context.fillStyle = "#27383c";
      context.globalAlpha = fade * (.42 + .43 * depth);
      context.beginPath();
      context.moveTo(-1.1, -tip);
      context.quadraticCurveTo(-.50, -lift - .17, 0, -.045);
      context.quadraticCurveTo(.43, -lift - .18, 1.06, -tip);
      context.quadraticCurveTo(.5, -lift + .04, .09, .115);
      context.lineTo(-.04, .17);
      context.quadraticCurveTo(-.48, -lift + .04, -1.1, -tip);
      context.fill();
      context.restore();
    }
  }

  function paint() {
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(left, 0);
    context.scale(scale, scale);
    mist(675, 402, .69, 0, .46);
    mist(445, 559, 1.1, 3, .55);
    mist(907, 648, 1.11, 6, .68);
    mist(516, 719, 1.32, 1, .55);
    birds(time + 9, 1, 33);
    birds(time + 21, .55, -36);
    context.restore();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = min(1.75, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const alignment = parseFloat(getComputedStyle(canvas.parentElement).backgroundPositionX);
    scale = max(width / 2042, height / 770);
    left = (width - 2042 * scale) * alignment / 100;
    paint();
  }

  function tick(now) {
    const dt = now - last;
    if (dt >= 1000 / 30 - .5) {
      time += min(dt, 90) / 1000;
      last = now;
      paint();
    }
    frameId = requestAnimationFrame(tick);
  }

  function sync() {
    if (paused || !visible || document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    } else if (!frameId) {
      last = performance.now();
      frameId = requestAnimationFrame(tick);
    }
  }

  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(canvas);
  }
  document.addEventListener("visibilitychange", sync);
  return (still) => { paused = still; sync(); };
}
