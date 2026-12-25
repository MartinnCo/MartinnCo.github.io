/** Rotating globe of points, a thin mesh and arcs, drawn on a 2D canvas. */
type Point = [x: number, y: number, z: number];

const POINTS = 900;
const ARCS = 16;
const ARC_STEPS = 40;
const ARC_HEIGHT = 1.35;
const MESH_SPLIT = 4;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const CAMERA = 3.4;
const ZOOM = 2.75;
const TILT = 0.35;
const RADIANS_PER_SECOND = 0.15;
const DOT_SIZE = 0.018;
const MAX_DPR = 2;
/** About 30 frames a second: enough for a slow turn, and easy on phone batteries. */
const FRAME_MS = 30;

const mix = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const toLength = (p: Point, length: number): Point => {
  const scale = length / Math.hypot(...p);
  return [p[0] * scale, p[1] * scale, p[2] * scale];
};
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function fibonacciSphere(): Point[] {
  return Array.from({ length: POINTS }, (_, i) => {
    const y = 1 - (i / (POINTS - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(i * GOLDEN_ANGLE) * r, y, Math.sin(i * GOLDEN_ANGLE) * r];
  });
}

/** Edges of an icosahedron with every face split, pushed out to the sphere. */
function mesh(): Point[][] {
  const phi = (1 + Math.sqrt(5)) / 2;
  const corners = [-1, 1].flatMap((a) =>
    [-phi, phi].flatMap((b): Point[] => [
      toLength([0, a, b], 1),
      toLength([a, b, 0], 1),
      toLength([b, 0, a], 1),
    ]),
  );
  const near = (a: Point, b: Point) => dot(a, b) > 0.4;
  const edges = new Map<string, Point[]>();
  const add = (...edge: Point[]) => {
    const key = edge.map((p) => p.map((n) => n.toFixed(3)).join()).sort();
    edges.set(key.join(), edge);
  };
  corners.forEach((a, i) =>
    corners.slice(i + 1).forEach((b, j) =>
      corners.slice(i + j + 2).forEach((c) => {
        if (!near(a, b) || !near(b, c) || !near(a, c)) return;
        const at = (row: number, col: number) =>
          toLength(
            row
              ? mix(
                  mix(a, b, row / MESH_SPLIT),
                  mix(a, c, row / MESH_SPLIT),
                  col / row,
                )
              : a,
            1,
          );
        for (let row = 1; row <= MESH_SPLIT; row++)
          for (let col = 0; col < row; col++) {
            add(at(row, col), at(row, col + 1));
            add(at(row - 1, col), at(row, col));
            add(at(row - 1, col), at(row, col + 1));
          }
      }),
    ),
  );
  return [...edges.values()];
}

/** Curves between fixed pairs of points that are neither close nor opposite. */
function arcs(points: Point[]): Point[][] {
  const lines: Point[][] = [];
  for (let k = 0; lines.length < ARCS; k++) {
    const a = points[(k * 397 + 60) % POINTS];
    const b = points[(k * 613 + 211) % POINTS];
    if (Math.abs(dot(a, b)) > 0.6) continue;
    const top = toLength(mix(a, b, 0.5), ARC_HEIGHT);
    lines.push(
      Array.from({ length: ARC_STEPS + 1 }, (_, i) => {
        const t = i / ARC_STEPS;
        return mix(mix(a, top, t), mix(top, b, t), t);
      }),
    );
  }
  return lines;
}

export function startGlobe(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const points = fibonacciSphere();
  const meshLines = mesh();
  const arcLines = arcs(points);
  const style = getComputedStyle(canvas);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let angle = 0;
  let last = 0;
  let visible = false;

  const draw = () => {
    const dpr = Math.min(devicePixelRatio, MAX_DPR);
    const size = Math.round(canvas.clientWidth * dpr);
    if (canvas.height !== size) canvas.width = canvas.height = size;
    context.clearRect(0, 0, size, size);
    const half = size / 2;
    const [sinY, cosY] = [Math.sin(angle), Math.cos(angle)];
    const [sinX, cosX] = [Math.sin(TILT), Math.cos(TILT)];
    const project = ([x, y, z]: Point): Point => {
      const depth = z * cosY - x * sinY;
      const away = CAMERA - (y * sinX + depth * cosX);
      const scale = (ZOOM * half) / away;
      return [
        half + (x * cosY + z * sinY) * scale,
        half - (y * cosX - depth * sinX) * scale,
        away,
      ];
    };
    const stroke = (lines: Point[][], color: string, alpha: number) => {
      context.beginPath();
      for (const line of lines)
        line.forEach((point, i) => {
          const [x, y] = project(point);
          if (i) context.lineTo(x, y);
          else context.moveTo(x, y);
        });
      context.globalAlpha = alpha;
      context.strokeStyle = color;
      context.lineWidth = dpr;
      context.stroke();
    };

    // The three colours are set in CSS, so they follow the theme.
    stroke(meshLines, style.outlineColor, 0.18);
    context.fillStyle = style.color;
    for (const point of points) {
      const [x, y, away] = project(point);
      const side = Math.max((DOT_SIZE * half) / away, dpr);
      context.globalAlpha = away < CAMERA ? 1 : 0.45;
      context.fillRect(x - side / 2, y - side / 2, side, side);
    }
    stroke(arcLines, style.caretColor, 0.75);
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
