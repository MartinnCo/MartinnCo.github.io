/** Rotating globe with the land drawn as dots, on a 2D canvas. */
import { LAND_BITS, LAND_POINTS } from "./land";

type Point = [x: number, y: number, z: number];

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const TILT = 0.35;
const RADIANS_PER_SECOND = 0.15;
const DOT_RADIUS = 0.004;
const MAX_DPR = 2;
/** About 30 frames a second: enough for a slow turn, and easy on phone batteries. */
const FRAME_MS = 30;

/** Evenly spread points on the sphere, kept where LAND_BITS says there is land. */
function landPoints(): Point[] {
  const bits = atob(LAND_BITS);
  const points: Point[] = [];
  for (let i = 0; i < LAND_POINTS; i++) {
    if (!((bits.charCodeAt(i >> 3) >> (i & 7)) & 1)) continue;
    const y = 1 - (i / (LAND_POINTS - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    points.push([
      Math.cos(i * GOLDEN_ANGLE) * r,
      y,
      Math.sin(i * GOLDEN_ANGLE) * r,
    ]);
  }
  return points;
}

export function startGlobe(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const points = landPoints();
  const style = getComputedStyle(canvas);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [sinX, cosX] = [Math.sin(TILT), Math.cos(TILT)];
  let angle = 0;
  let last = 0;
  let visible = false;

  const draw = () => {
    const dpr = Math.min(devicePixelRatio, MAX_DPR);
    const size = Math.round(canvas.clientWidth * dpr);
    if (canvas.height !== size) canvas.width = canvas.height = size;
    context.clearRect(0, 0, size, size);
    const radius = size / 2;
    const [sinY, cosY] = [Math.sin(angle), Math.cos(angle)];

    // Set in CSS, so it follows the theme.
    context.fillStyle = style.color;
    for (const [x, y, z] of points) {
      const depth = z * cosY - x * sinY;
      const near = y * sinX + depth * cosX;
      if (near <= 0) continue;
      // Dots fade and shrink toward the edge, which gives the globe its volume.
      context.globalAlpha = 0.25 + 0.75 * near;
      context.beginPath();
      context.arc(
        radius + (x * cosY + z * sinY) * radius,
        radius - (y * cosX - depth * sinX) * radius,
        DOT_RADIUS * size * (0.45 + 0.55 * near),
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  };

  if (still) {
    new ResizeObserver(draw).observe(canvas);
    new MutationObserver(draw).observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
    return;
  }

  // Browsers pause animation frames in hidden tabs; this also stops off screen.
  const frame = (now: number) => {
    if (!visible) return;
    requestAnimationFrame(frame);
    if (now - last < FRAME_MS || document.querySelector("dialog[open]")) return;
    angle += (Math.min(now - last, 100) / 1000) * RADIANS_PER_SECOND;
    last = now;
    draw();
  };
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting === visible) return;
    visible = entry.isIntersecting;
    if (visible) requestAnimationFrame(frame);
  }).observe(canvas);
}
