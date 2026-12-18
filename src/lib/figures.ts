/**
 * Figuras que forman los puntos. Cada una se dibuja en una caja de 100 x 100 y
 * luego se toman puntos al azar de lo pintado (ver lib/particles.ts).
 */
type Ctx = CanvasRenderingContext2D;
type Pair = [number, number];

const line = (c: Ctx, points: Pair[], close = false) => {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (close) c.closePath();
  c.stroke();
};
const ring = (c: Ctx, x: number, y: number, r: number, from = 0, to = Math.PI * 2) => {
  c.beginPath();
  c.arc(x, y, r, from, to);
  c.stroke();
};
const dot = (c: Ctx, x: number, y: number, r: number) => {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
};

export const FIGURES = {
  /** Precinto de seguridad: placa con código de barras y tira dentada que cierra en lazo */
  seal(c: Ctx) {
    c.save();
    c.translate(51, 54);
    c.rotate(-0.42);
    // Placa, con las barras recortadas
    c.beginPath();
    c.roundRect(-52, 2, 54, 32, 4);
    c.fill();
    c.globalCompositeOperation = "destination-out";
    for (const [x, w] of [[-45, 5], [-36, 3], [-29, 7], [-18, 3], [-11, 5]]) c.fillRect(x, 8, w, 20);
    c.globalCompositeOperation = "source-over";
    // Cierre
    c.fillRect(5, 5, 14, 26);
    // Tira: sale del cierre, da la vuelta y lo atraviesa hasta la punta
    const strap: [Pair, Pair, Pair, Pair][] = [
      [[19, 18], [56, 16], [58, -46], [18, -46]],
      [[18, -46], [-16, -46], [-10, -14], [12, 5]],
      [[12, 31], [15, 36], [19, 42], [25, 47]],
    ];
    c.lineWidth = 3;
    for (const [from, one, two, to] of strap) {
      c.beginPath();
      c.moveTo(...from);
      c.bezierCurveTo(...one, ...two, ...to);
      c.stroke();
    }
    // Dientes por el lado de afuera
    c.lineWidth = 1.8;
    const at = (k: 0 | 1, t: number, [p, q, r, s]: [Pair, Pair, Pair, Pair]) =>
      p[k] * (1 - t) ** 3 + 3 * q[k] * t * (1 - t) ** 2 + 3 * r[k] * t * t * (1 - t) + s[k] * t ** 3;
    strap.slice(0, 2).forEach((curve, n) => {
      const teeth = n ? 10 : 15;
      for (let i = 1; i < teeth; i++) {
        const t = i / teeth;
        const x = at(0, t, curve);
        const y = at(1, t, curve);
        const dx = at(0, t + 0.01, curve) - x;
        const dy = at(1, t + 0.01, curve) - y;
        const size = 5 / Math.hypot(dx, dy);
        line(c, [[x, y], [x - dy * size, y + dx * size]]);
      }
    });
    c.restore();
  },
  /** Tiendas virtuales */
  bag(c: Ctx) {
    line(c, [[18, 34], [82, 34], [90, 94], [10, 94]], true);
    c.beginPath();
    c.moveTo(34, 46);
    c.lineTo(34, 24);
    c.arc(50, 24, 16, Math.PI, 0);
    c.lineTo(66, 46);
    c.stroke();
    ring(c, 50, 62, 15, 0.15 * Math.PI, 0.85 * Math.PI);
  },
  /** Nube con una red de nodos: servicios de IA en AWS */
  cloud(c: Ctx) {
    const puffs = (shrink: number) => {
      dot(c, 27, 59, 21 - shrink);
      dot(c, 49, 40, 27 - shrink);
      dot(c, 74, 56, 22 - shrink);
      c.fillRect(27, 52, 47, 28 - shrink);
    };
    puffs(0);
    c.globalCompositeOperation = "destination-out";
    puffs(5);
    c.globalCompositeOperation = "source-over";
    c.lineWidth = 2;
    const nodes: Pair[] = [[30, 60], [48, 36], [52, 64], [72, 52]];
    line(c, [nodes[0], nodes[1], nodes[3], nodes[2], nodes[0]]);
    line(c, [nodes[1], nodes[2]]);
    nodes.forEach(([x, y]) => dot(c, x, y, 5));
  },
  /** Rastreo GPS */
  pin(c: Ctx) {
    c.beginPath();
    c.arc(50, 34, 27, Math.PI * 0.86, Math.PI * 0.14);
    c.lineTo(50, 84);
    c.closePath();
    c.stroke();
    ring(c, 50, 34, 10);
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(50, 85, 34, 10, 0, -0.3 * Math.PI, 1.3 * Math.PI);
    c.stroke();
  },
  /** Alertas */
  bell(c: Ctx) {
    c.beginPath();
    c.moveTo(22, 74);
    c.quadraticCurveTo(31, 64, 31, 44);
    c.arc(50, 40, 19, Math.PI, 0);
    c.quadraticCurveTo(69, 64, 78, 74);
    c.closePath();
    c.stroke();
    dot(c, 50, 85, 7);
    dot(c, 50, 16, 5);
    ring(c, 50, 42, 38, -0.25 * Math.PI, 0.08 * Math.PI);
    ring(c, 50, 42, 38, 0.92 * Math.PI, 1.25 * Math.PI);
  },
  /** Transformadores eléctricos */
  bolt(c: Ctx) {
    ring(c, 50, 50, 42);
    c.beginPath();
    ([[56, 18], [29, 55], [47, 55], [42, 82], [71, 43], [52, 43]] as Pair[]).forEach(([x, y]) =>
      c.lineTo(x, y),
    );
    c.fill();
  },
  /** Despacho de unidades */
  truck(c: Ctx) {
    c.strokeRect(6, 28, 52, 42);
    line(c, [[58, 42], [76, 42], [94, 57], [94, 70], [58, 70]], true);
    for (const x of [25, 76]) {
      c.globalCompositeOperation = "destination-out";
      dot(c, x, 72, 14);
      c.globalCompositeOperation = "source-over";
      ring(c, x, 72, 9);
    }
  },
  /** Retransmisión de tramas */
  antenna(c: Ctx) {
    dot(c, 50, 34, 7);
    line(c, [[30, 94], [50, 40], [70, 94]]);
    line(c, [[38, 74], [62, 74]]);
    for (const r of [20, 34]) {
      ring(c, 50, 34, r, -0.27 * Math.PI, 0.27 * Math.PI);
      ring(c, 50, 34, r, 0.73 * Math.PI, 1.27 * Math.PI);
    }
  },
  /** Beacons */
  beacon(c: Ctx) {
    dot(c, 50, 50, 8);
    c.lineWidth = 4;
    ring(c, 50, 50, 20);
    c.lineWidth = 3;
    ring(c, 50, 50, 32);
    c.lineWidth = 2;
    ring(c, 50, 50, 45);
  },
  /** El gato de dev29 */
  cat(c: Ctx) {
    dot(c, 42, 30, 17);
    for (const [a, b, d] of [
      [[26, 27], [27, 4], [42, 15]],
      [[42, 15], [57, 4], [58, 27]],
    ] as Pair[][]) {
      c.beginPath();
      [a, b, d].forEach(([x, y]) => c.lineTo(x, y));
      c.fill();
    }
    c.beginPath();
    c.moveTo(32, 40);
    c.bezierCurveTo(28, 60, 27, 78, 27, 95);
    c.lineTo(70, 95);
    c.bezierCurveTo(78, 72, 66, 52, 54, 40);
    c.fill();
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(68, 91);
    c.bezierCurveTo(96, 92, 96, 68, 85, 58);
    c.stroke();
    c.globalCompositeOperation = "destination-out";
    dot(c, 36, 29, 2.6);
    dot(c, 49, 29, 2.6);
    c.globalCompositeOperation = "source-over";
  },
};

export type FigureName = keyof typeof FIGURES | "globe";
