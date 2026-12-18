import { FIGURES, type FigureName } from "@/lib/figures";

type Point = { x: number; y: number; z: number };
type Particle = Point & {
  /** Destino dentro de la figura */
  to: Point;
  pull: number;
  size: number;
  pushX: number;
  pushY: number;
};

const REACH = 70;

/** Toma `count` puntos al azar de lo que pinte `paint`. Devuelve píxeles. */
function sample(width: number, height: number, count: number, paint: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  paint(ctx);
  const { data } = ctx.getImageData(0, 0, width, height);
  const filled: number[] = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) filled.push((i - 3) / 4);
  return Array.from({ length: count }, () => {
    const at = filled[(Math.random() * filled.length) | 0] ?? 0;
    return { x: (at % width) + Math.random(), y: Math.floor(at / width) + Math.random() };
  });
}

function figurePoints(name: FigureName, count: number): Point[] {
  if (name === "globe") {
    return Array.from({ length: count }, (_, i) => {
      // 82% esfera, el resto dos órbitas de satélites
      if (i < count * 0.82) {
        const y = 1 - (2 * (i + 0.5)) / (count * 0.82);
        const r = Math.sqrt(1 - y * y);
        const a = i * 2.39996;
        return { x: Math.cos(a) * r * 0.36, y: y * 0.36, z: Math.sin(a) * r * 0.36 };
      }
      const a = Math.random() * Math.PI * 2;
      const tilt = i % 2 ? 0.5 : -0.85;
      const x = Math.cos(a) * 0.49;
      const flat = Math.sin(a) * 0.49;
      return { x: x * Math.cos(tilt), y: x * Math.sin(tilt), z: flat };
    });
  }
  return sample(300, 300, count, (c) => {
    c.scale(3, 3);
    c.lineWidth = 5;
    c.lineJoin = c.lineCap = "round";
    FIGURES[name](c);
  }).map(({ x, y }) => ({ x: x / 300 - 0.5, y: y / 300 - 0.5, z: (Math.random() - 0.5) * 0.12 }));
}

/**
 * Nube de puntos en un canvas. Se arma al entrar en pantalla, se balancea como
 * un objeto con volumen y se abre al pasar el cursor.
 */
export class Field {
  private ctx: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private width = 0;
  private height = 0;
  private frame = 0;
  private last = 0;
  private time = Math.random() * 10;
  private word = "";
  private observers: { disconnect(): void }[] = [];
  private mouse = { x: -9999, y: -9999 };
  visible = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private figure: FigureName | null,
    private still: boolean,
    signal: AbortSignal,
  ) {
    this.ctx = canvas.getContext("2d")!;
    const resize = new ResizeObserver(() => this.resize());
    resize.observe(canvas);
    const seen = new IntersectionObserver(
      (entries) => {
        // Pueden llegar varios avisos juntos: vale el último
        const entry = entries[entries.length - 1];
        const shown = entry.isIntersecting && entry.intersectionRatio > 0.2;
        if (shown && !this.visible) this.start();
        else if (!entry.isIntersecting && this.visible) this.stop();
      },
      { threshold: [0, 0.25] },
    );
    seen.observe(canvas);
    this.observers = [resize, seen];
    if (!still && matchMedia("(hover: hover)").matches) {
      addEventListener(
        "pointermove",
        (event) => {
          if (!this.visible) return;
          const box = canvas.getBoundingClientRect();
          this.mouse.x = event.clientX - box.left;
          this.mouse.y = event.clientY - box.top;
        },
        { passive: true, signal },
      );
    }
  }

  setWord(word: string) {
    this.word = word;
    this.shape();
  }

  destroy() {
    this.observers.forEach((observer) => observer.disconnect());
    cancelAnimationFrame(this.frame);
  }

  private resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.canvas.width = this.width * ratio;
    this.canvas.height = this.height * ratio;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const area = this.figure ? Math.min(this.width, this.height) ** 2 : this.width * this.height;
    const count = Math.round(Math.max(480, Math.min(area / (this.figure ? 45 : 42), 5200)));
    if (count !== this.particles.length) {
      this.particles = Array.from({ length: count }, () => ({
        ...this.scattered(),
        to: { x: 0, y: 0, z: 0 },
        pull: 2 + Math.random() * 3.5,
        size: 0.65 + Math.random() * 0.75,
        pushX: 0,
        pushY: 0,
      }));
    }
    this.shape();
  }

  /** Posiciones en px respecto al centro del canvas */
  private shape() {
    if (!this.width || !this.particles.length) return;
    const count = this.particles.length;
    let points: Point[];
    if (this.figure) {
      const scale = Math.min(this.width, this.height) * 0.94;
      points = figurePoints(this.figure, count).map((p) => ({
        x: p.x * scale,
        y: p.y * scale,
        z: p.z * scale,
      }));
    } else {
      if (!this.word) return;
      points = this.wordPoints(count);
    }
    this.particles.forEach((particle, i) => (particle.to = points[i]));
    if (this.still) {
      this.particles.forEach((particle) => Object.assign(particle, particle.to));
      this.draw(0);
    }
  }

  private wordPoints(count: number): Point[] {
    const { width, height } = this;
    const family = getComputedStyle(this.canvas).fontFamily;
    const words = this.word.split(/[ -]/);
    const lines = this.word.length > 11 && words.length > 1
      ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")]
      : [this.word];
    return sample(Math.ceil(width), Math.ceil(height), count, (c) => {
      c.font = `900 100px ${family}`;
      const widest = Math.max(...lines.map((text) => c.measureText(text).width));
      const size = Math.min((width * 0.96 * 100) / widest, (height * 0.86) / lines.length, 250);
      c.font = `900 ${size}px ${family}`;
      c.textBaseline = "middle";
      lines.forEach((text, i) =>
        c.fillText(text, width * 0.01, height / 2 + (i - (lines.length - 1) / 2) * size * 0.95 + size * 0.05),
      );
    }).map(({ x, y }) => ({ x: x - width / 2, y: y - height / 2, z: 0 }));
  }

  private scattered(): Point {
    return {
      x: (Math.random() - 0.5) * this.width * 1.3,
      y: (Math.random() - 0.5) * this.height * 1.3,
      z: 0,
    };
  }

  private start() {
    this.visible = true;
    if (this.still) return;
    this.particles.forEach((particle) => Object.assign(particle, this.scattered()));
    this.last = performance.now();
    const loop = (now: number) => {
      this.draw(Math.min((now - this.last) / 1000, 0.05));
      this.last = now;
      this.frame = requestAnimationFrame(loop);
    };
    this.frame = requestAnimationFrame(loop);
  }

  private stop() {
    this.visible = false;
    cancelAnimationFrame(this.frame);
  }

  private draw(delta: number) {
    const { ctx, width, height, particles, mouse } = this;
    this.time += delta;
    const style = getComputedStyle(this.canvas);
    const colors = [style.color, style.getPropertyValue("--mark")];
    const globe = this.figure === "globe";
    const turn = this.still || !this.figure ? 0 : globe ? this.time * 0.22 : Math.sin(this.time * 0.7) * 0.42;
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    const follow = Math.min(delta * 6, 1);

    ctx.clearRect(0, 0, width, height);
    // Uno de cada cinco puntos toma el color de acento
    colors.forEach((color, group) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        if ((i % 5 === 0) !== (group === 1)) continue;
        const p = particles[i];
        const ease = 1 - Math.exp(-p.pull * delta);
        p.x += (p.to.x - p.x) * ease;
        p.y += (p.to.y - p.y) * ease;
        p.z += (p.to.z - p.z) * ease;
        let x = width / 2 + p.x * cos + p.z * sin;
        let y = height / 2 + p.y;
        // En el globo, los puntos de atrás son más pequeños
        const depth = globe ? 0.75 + (p.z * cos - p.x * sin) / (Math.min(width, height) * 0.8) : 1;

        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = distance < REACH ? (1 - distance / REACH) * 26 : 0;
        p.pushX += ((dx / distance) * force - p.pushX) * follow;
        p.pushY += ((dy / distance) * force - p.pushY) * follow;
        x += p.pushX;
        y += p.pushY;

        const size = Math.max(p.size * depth, 0.3);
        ctx.moveTo(x + size, y);
        ctx.arc(x, y, size, 0, Math.PI * 2);
      }
      ctx.fill();
    });
  }
}

/** Arranca las figuras de [data-figure] y las palabras de [data-words]. */
export function initFigures(still: boolean, signal: AbortSignal): () => void {
  const fields = [...document.querySelectorAll<HTMLCanvasElement>("[data-figure]")].map(
    (canvas) => new Field(canvas, canvas.dataset.figure as FigureName, still, signal),
  );

  const board = document.querySelector<HTMLCanvasElement>("[data-words]");
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-word]")];
  let timer = 0;
  if (board && buttons.length) {
    const field = new Field(board, null, still, signal);
    fields.push(field);
    let current = -1;
    const show = (index: number) => {
      if (index === current) return;
      current = index;
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      field.setWord(buttons[index].dataset.word!);
    };
    // Recorre la lista sola hasta que la persona elige una
    const choose = (index: number) => {
      clearInterval(timer);
      show(index);
    };
    buttons.forEach((button, i) => {
      button.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && choose(i), { signal });
      button.addEventListener("click", () => choose(i), { signal });
      button.addEventListener("focus", () => button.matches(":focus-visible") && choose(i), { signal });
    });
    document.fonts.ready.then(() => {
      if (signal.aborted) return;
      show(1);
      if (!still) {
        timer = window.setInterval(() => {
          if (field.visible && !document.hidden) show((current + 1) % buttons.length);
        }, 3200);
      }
    });
  }

  return () => {
    clearInterval(timer);
    fields.forEach((field) => field.destroy());
  };
}
