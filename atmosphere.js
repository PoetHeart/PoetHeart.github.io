// The city remains a still illustration. Project the sky onto the artwork’s coordinate
// system, including the crop chosen by each responsive layout.
function startSky(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const { sin, cos, min, max } = Math;
  const clamp = n => min(1, max(0, n));
  let width, height, scale, left, density, alignment;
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

  // Angular delay along the flight path, height, relative wingspan, wingbeat phase.
  const near = [
    [0, 0, 1, 1.92], [.205, -.044, .82, 4.85], [.357, .041, .64, 3.75],
    [.505, -.035, .69, 2.65], [.694, .019, .59, 5.7], [.94, -.012, .47, .02]
  ];
  const far = [[0, 0, .47, 4.7], [.169, .035, .392, 2], [.328, -.006, .36, 1.55]];

  // Wingtips lag behind the upstroke. As the bird banks, the far wing foreshortens.
  function bird(x, y, size, roll, yaw, beat, power, alpha) {
    const wrist = .26 + .26 * sin(beat) * power;
    const tip = .16 + .56 * sin(beat - .63) * power;
    context.save();
    context.translate(x, y + .065 * size * power * sin(beat - .05));
    context.rotate(roll);
    context.scale(size, size);
    context.globalAlpha = alpha;
    context.beginPath();
    const reach = 1 - .18 * tip * tip;
    const left = -(1 - .17 * yaw) * reach;
    const right = (1 + .17 * yaw) * reach;
    context.moveTo(left, -tip);
    context.quadraticCurveTo(.8 * left, -.45 * wrist - .55 * tip, .58 * left, -wrist);
    context.bezierCurveTo(.38 * left, -wrist - .08, .22 * left, -wrist, -.04, -.01);
    context.quadraticCurveTo(.025 * yaw, -.075, .04, -.01);
    context.bezierCurveTo(.22 * right, -wrist, .38 * right, -wrist - .08, .58 * right, -wrist);
    context.quadraticCurveTo(.8 * right, -.45 * wrist - .55 * tip, right, -tip);
    context.bezierCurveTo(.81 * right, .10 - tip, .65 * right, .105 - wrist, .48 * right, .092 - wrist);
    context.quadraticCurveTo(.25 * right, .12 - wrist, .055, .12);
    context.lineTo(.04 - .045 * yaw, .15);
    context.lineTo(-.04 - .045 * yaw, .15);
    context.lineTo(-.055, .12);
    context.quadraticCurveTo(.25 * left, .12 - wrist, .48 * left, .092 - wrist);
    context.bezierCurveTo(.65 * left, .105 - wrist, .81 * left, .10 - tip, left, -tip);
    context.closePath();
    context.fill();
    context.restore();
  }

  function birds() {
    // Reserve the left side of the desktop sky for the heading.
    const inset = width > 780 ? width * .14 : 0;
    const airspace = width - 2 * inset;
    const mobile = width > 780 ? 0 : clamp((840 - width) / 410);
    const span = airspace * (.0137 + .0115 * mobile);
    context.fillStyle = "#442c20";
    for (const group of [far, near]) {
      const close = group === near;
      const turn = close ? 1.868 + time * .203 : 5.42 + time * .139;
      for (const [delay, heightOffset, relative, seed] of group) {
        const phi = turn - delay * (1 + .19 * mobile);
        const local = time * (.49 + relative * .09) + seed;
        const depth = .805 + .195 * sin(phi);
        const x = (close ? .493 : .518) + ((close ? .16 : .167) + .121 * mobile) * cos(phi);
        const y = (close ? .272 : .303) + .075 * sin(phi) + .04 * sin(2 * phi)
          + heightOffset * depth + .012 * sin(local) - .012 * cos(local * .71);
        // A short flapping bout gives way to a long glide. No shared metronome.
        const burst = clamp(.6 + 1.5 * cos(.94 * time + seed * 1.19 - 2.1));
        const power = .085 + .915 * burst * burst * (3 - 2 * burst);
        const beat = seed + (10.8 - 2.24 * relative) * time + .29 * sin(local - seed);
        const bank = .295 * cos(phi) + .113 * sin(local * 1.4) + .05 * sin(2 * phi);
        const radius = span * relative * depth * (close ? 1 : .97);
        bird(inset + airspace * x, height * y, radius, bank, -sin(phi), beat, power,
          (close ? .65 + relative * .27 : .66) * (.63 + .37 * depth));
      }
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
    context.restore();
    birds();
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = min(1.75, window.devicePixelRatio || 1);
    const position = parseFloat(getComputedStyle(canvas.parentElement).backgroundPositionX);
    if (w === width && h === height && dpr === density && position === alignment) return;
    width = w;
    height = h;
    density = dpr;
    alignment = position;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = max(width / 2042, height / 770);
    left = (width - 2042 * scale) * alignment / 100;
    paint();
  }

  function tick(now) {
    const dt = now - last;
    if (dt >= 1000 / 40 - .5) {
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
