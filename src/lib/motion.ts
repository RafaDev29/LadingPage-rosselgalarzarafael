import { initFigures } from "@/lib/particles";

/**
 * Movimiento de la página, sin librerías:
 *  - la galaxia de la portada (canvas 2D, puntos nítidos)
 *  - el header: tono, línea activa, esconder/mostrar y menú móvil
 *  - el parallax de [data-speed] y la salida de [data-exit]
 * Con "reducir movimiento" activado la galaxia queda quieta y no hay parallax.
 */
export function initMotion(): () => void {
  const stop = new AbortController();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups = [
    initGalaxy(still, stop.signal),
    initFigures(still, stop.signal),
    initScroll(still, stop.signal),
  ];
  return () => {
    stop.abort();
    cleanups.forEach((cleanup) => cleanup());
  };
}

/* ─── Galaxia ─────────────────────────────────────────────────────────────── */

type Star = {
  radius: number;
  angle: number;
  height: number;
  size: number;
  /** Punto disperso desde el que entra */
  fromX: number;
  fromY: number;
  delay: number;
  pushX: number;
  pushY: number;
};

const COLORS: [string, number][] = [
  ["#f2f4fa", 0.68],
  ["#a9b6e0", 0.22],
  ["#f5d67b", 0.1],
];

function gauss() {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(Math.random() * Math.PI * 2);
}

function createStar(): Star {
  const core = Math.random() < 0.2;
  const t = Math.random() ** 0.75;
  const arm = Math.random() < 0.5 ? 0 : Math.PI;
  return {
    radius: core ? Math.abs(gauss()) * 0.1 : 0.06 + 0.9 * t + gauss() * 0.04,
    angle: core ? Math.random() * 7 : arm + t * 5.4 + gauss() * (0.38 - 0.12 * t),
    height: gauss() * (core ? 0.05 : 0.018),
    size: Math.max(0.5, 1.15 + gauss() * 0.4),
    fromX: (Math.random() - 0.5) * 4,
    fromY: (Math.random() - 0.5) * 4,
    delay: Math.random() * 0.5 + t * 0.5,
    pushX: 0,
    pushY: 0,
  };
}

function initGalaxy(still: boolean, signal: AbortSignal): () => void {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-galaxy]");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return () => {};

  const total = innerWidth < 768 ? 1500 : 2900;
  const groups = COLORS.map(([color, share]) => ({
    color,
    stars: Array.from({ length: Math.round(total * share) }, createStar),
  }));

  let width = 0;
  let height = 0;
  let frame = 0;
  let start = 0;
  let last = 0;
  const mouse = { x: -9999, y: -9999 };
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };

  const draw = (now: number) => {
    start ||= now;
    const seconds = still ? 60 : (now - start) / 1000;
    const step = Math.min((now - last) / 16.7, 3);
    last = now;
    lean.x += (lean.toX - lean.x) * 0.05 * step;
    lean.y += (lean.toY - lean.y) * 0.05 * step;

    const wide = width >= 768;
    const scroll = still ? 0 : Math.min(scrollY / height, 1);
    const scale = (wide ? Math.min(width * 0.36, 560) : width * 0.72) * (1 + scroll * 0.7);
    const centerX = width * (wide ? 0.72 : 0.66) + lean.x * 24;
    const centerY = height * (wide ? 0.48 : 0.83) - scroll * height * 0.12 + lean.y * 16;
    const spin = -seconds * 0.035 - scroll * 0.5;
    // Inclinación del disco: cambia con el cursor y se abre al hacer scroll
    const tilt = 0.52 + lean.y * 0.12 + scroll * 0.25;
    const roll = -0.36 + lean.x * 0.1;
    const cosRoll = Math.cos(roll);
    const sinRoll = Math.sin(roll);

    ctx.clearRect(0, 0, width, height);
    for (const { color, stars } of groups) {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (const star of stars) {
        const angle = star.angle + spin;
        const flatX = Math.cos(angle) * star.radius;
        const flatY = Math.sin(angle) * star.radius * tilt + star.height;
        let x = flatX * cosRoll - flatY * sinRoll;
        let y = flatX * sinRoll + flatY * cosRoll;

        // Entrada: cada punto viaja desde el espacio hasta su sitio en el brazo
        const progress = Math.min(Math.max((seconds - star.delay) / 1.9, 0), 1);
        const away = (1 - progress) ** 4;
        x = centerX + (x + (star.fromX - x) * away) * scale;
        y = centerY + (y + (star.fromY - y) * away) * scale;

        // El cursor abre un hueco entre las estrellas
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = distance < 110 ? (1 - distance / 110) * 34 : 0;
        star.pushX += ((dx / distance) * force - star.pushX) * 0.09 * step;
        star.pushY += ((dy / distance) * force - star.pushY) * 0.09 * step;
        x += star.pushX;
        y += star.pushY;

        if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue;
        ctx.moveTo(x + star.size, y);
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  };

  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  // Solo trabaja mientras la portada está a la vista
  const update = () => {
    const visible = !document.hidden && scrollY < height * 1.05;
    if (!visible || still) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };
  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (still) draw(performance.now());
    update();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  addEventListener("scroll", update, { passive: true, signal });
  document.addEventListener("visibilitychange", update, { signal });
  if (matchMedia("(hover: hover)").matches && !still) {
    addEventListener(
      "pointermove",
      (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        lean.toX = (event.clientX / innerWidth) * 2 - 1;
        lean.toY = (event.clientY / innerHeight) * 2 - 1;
      },
      { passive: true, signal },
    );
  }

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}

/* ─── Header y parallax ───────────────────────────────────────────────────── */

function initScroll(still: boolean, signal: AbortSignal): () => void {
  const header = document.querySelector<HTMLElement>("[data-header]");
  const list = document.querySelector<HTMLElement>("[data-nav]");
  const mark = document.querySelector<HTMLElement>("[data-nav-mark]");
  const button = document.querySelector<HTMLButtonElement>("[data-menu-button]");
  const sections = [...document.querySelectorAll<HTMLElement>("section[data-tone], footer[data-tone]")];
  const layers = [...document.querySelectorAll<HTMLElement>("[data-speed]")];
  const exits = [...document.querySelectorAll<HTMLElement>("[data-exit]")];
  let frame = 0;
  let previous = scrollY;
  let active = "";

  const setActive = (id: string) => {
    active = id;
    if (!list || !mark) return;
    const link = list.querySelector<HTMLElement>(`a[href="#${id}"]`);
    list.querySelectorAll("a").forEach((a) => a.removeAttribute("aria-current"));
    link?.setAttribute("aria-current", "true");
    mark.style.opacity = link ? "1" : "0";
    if (link?.parentElement) {
      const item = link.parentElement;
      mark.style.transform = `translateX(${item.offsetLeft}px) scaleX(${item.offsetWidth})`;
    }
  };

  const update = () => {
    frame = 0;
    const view = innerHeight;

    // La portada es fija: manda la última sección que ya cruzó la línea
    const under = (y: number) => sections.findLast((s) => s.getBoundingClientRect().top <= y);
    if (header) {
      const tone = under(36)?.dataset.tone ?? "night";
      header.classList.remove("tone-night", "tone-light", "tone-sky");
      header.classList.add(`tone-${tone}`);
      header.toggleAttribute("data-solid", (under(36) ?? sections[0]) !== sections[0]);
      const open = header.hasAttribute("data-menu-open");
      const delta = scrollY - previous;
      if (Math.abs(delta) > 6 || scrollY < 80) {
        header.toggleAttribute("data-hidden", !open && delta > 0 && scrollY > view * 0.5);
        previous = scrollY;
      }
    }
    const id = under(view * 0.45)?.id ?? "";
    if (id !== active) setActive(id);

    if (still) return;
    for (const layer of layers) {
      const box = layer.parentElement!.getBoundingClientRect();
      if (box.bottom < -view || box.top > view * 2) continue;
      // Las capas de estrellas miden más que la pantalla: se limita el recorrido
      const offset = Math.max(-view, Math.min(view, box.top + box.height / 2 - view / 2));
      layer.style.transform = `translate3d(0, ${(offset * Number(layer.dataset.speed)).toFixed(1)}px, 0)`;
    }
    for (const exit of exits) {
      const bottom = exit.parentElement!.getBoundingClientRect().bottom;
      const shift = Math.max(0, Math.min(view, view - bottom)) * 0.35;
      exit.style.transform = shift ? `translate3d(0, ${shift.toFixed(1)}px, 0)` : "";
    }
  };
  const request = () => {
    frame ||= requestAnimationFrame(update);
  };

  const toggle = (open: boolean) => {
    header?.toggleAttribute("data-menu-open", open);
    button?.setAttribute("aria-expanded", String(open));
    document.documentElement.style.overflow = open ? "hidden" : "";
  };
  button?.addEventListener("click", () => toggle(button.getAttribute("aria-expanded") !== "true"), { signal });
  document.querySelector("#menu")?.addEventListener(
    "click",
    (event) => {
      if ((event.target as Element).closest("a")) toggle(false);
    },
    { signal },
  );
  addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header?.hasAttribute("data-menu-open")) {
      toggle(false);
      button?.focus();
    }
  }, { signal });
  matchMedia("(min-width: 768px)").addEventListener("change", () => toggle(false), { signal });

  addEventListener("scroll", request, { passive: true, signal });
  addEventListener("resize", () => { setActive(active); request(); }, { passive: true, signal });
  document.fonts?.ready.then(() => !signal.aborted && setActive(active));
  update();

  return () => {
    cancelAnimationFrame(frame);
    toggle(false);
  };
}
