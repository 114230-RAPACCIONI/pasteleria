import { gsap } from 'gsap';
import type { FamilyId, SceneTheme } from '@/data/products';
import { themeVars } from '@/lib/stage';

/**
 * Timelines por escena. Cada escena aporta dos piezas que Stage encadena:
 * - `buildSceneIntro`: entrada al cargar (tiempo, no scroll).
 * - `buildSceneScrub`: gesto ligado al scroll, de duración 1 (Stage lo ubica en `index`).
 * - `buildSceneEnter` / `buildSceneExit` / `buildThemeShift`: la transición entre escenas, también
 *   de duración 1 (Stage la escala a la ventana de transición y la centra en el límite).
 * Cada familia entra con su propia gramática (`kind`). Los colores salen de products.ts.
 * Solo se anima transform y opacity.
 */

// Con foto no hay pieza «porción» ni grupos internos: los selectores vacíos son esperables.
gsap.config({ nullTargetWarn: false });

function pick(scene: HTMLElement, selector: string): HTMLElement[] {
  return Array.from(scene.querySelectorAll<HTMLElement>(selector));
}

/** Momento 1 (tortas): el nombre gigante entra, la torta sube, la porción se acerca, el titular se revela. */
export function buildSceneIntro(scene: HTMLElement): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from(pick(scene, '[data-scene-name]'), { yPercent: 28, autoAlpha: 0, duration: 1.1 }, 0)
    .from(
      pick(scene, '[data-piece="whole"]'),
      { y: 170, scale: 0.8, autoAlpha: 0, duration: 1.1 },
      0.15,
    )
    .from(
      pick(scene, '[data-piece="slice"]'),
      { y: 90, scale: 0.55, autoAlpha: 0, duration: 0.9 },
      0.55,
    )
    .from(pick(scene, '[data-reveal]'), { yPercent: 110, duration: 0.9 }, 0.3)
    .from(pick(scene, '[data-fade]'), { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.7);
  return tl;
}

/** Momento 2 (tortas): al scrollear la torta gira y la porción se acerca a cámara. */
const SCRUB: Record<FamilyId, (scene: HTMLElement, tl: gsap.core.Timeline) => void> = {
  tortas: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece="whole"] [data-body]'),
      { rotate: -4, scale: 1, transformOrigin: '50% 85%' },
      { rotate: 7, scale: 1.08 },
      0,
    )
      .fromTo(
        pick(scene, '[data-piece="slice"] [data-body]'),
        { scale: 1, y: 0, transformOrigin: '50% 100%' },
        { scale: 1.6, y: 10 },
        0,
      )
      .fromTo(pick(scene, '[data-scene-name]'), { xPercent: 0 }, { xPercent: -6 }, 0);
  },
  // La porción se saca de la tarta.
  tartas: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece="whole"] [data-body]'),
      { rotate: 3, scale: 1, transformOrigin: '50% 70%' },
      { rotate: -4, scale: 1.06 },
      0,
    )
      .fromTo(
        pick(scene, '[data-piece="slice"] [data-body]'),
        { x: 0, rotate: 0, transformOrigin: '50% 100%' },
        { x: -70, rotate: -8 },
        0,
      )
      .fromTo(pick(scene, '[data-scene-name]'), { xPercent: 0 }, { xPercent: 6 }, 0);
  },
  // «Partido al medio»: la tapa se separa del alfajor.
  galletitas: (scene, tl) => {
    tl.fromTo(pick(scene, '[data-half="top"]'), { y: 0, rotate: 0 }, { y: -46, rotate: -5 }, 0)
      .fromTo(pick(scene, '[data-half="bottom"]'), { y: 0 }, { y: 14 }, 0)
      .fromTo(
        pick(scene, '[data-piece="slice"] [data-body]'),
        { scale: 1, transformOrigin: '50% 100%' },
        { scale: 1.3 },
        0,
      )
      .fromTo(pick(scene, '[data-scene-name]'), { xPercent: 0 }, { xPercent: -5 }, 0);
  },
  // «Una no alcanza»: el budín crece y los muffins se asoman.
  budines: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece="whole"] [data-body]'),
      { scale: 1, rotate: -2, transformOrigin: '50% 90%' },
      { scale: 1.1, rotate: 3 },
      0,
    )
      .fromTo(pick(scene, '[data-bob]'), { y: 0 }, { y: -16, stagger: 0.12 }, 0)
      .fromTo(pick(scene, '[data-scene-name]'), { xPercent: 0 }, { xPercent: 5 }, 0);
  },
};

/** Gesto ligado al scroll de la escena (duración 1; Stage lo ubica en su índice). */
export function buildSceneScrub(scene: HTMLElement, kind: FamilyId): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'none', duration: 1 } });
  SCRUB[kind](scene, tl);
  // Los stagger alargan la timeline: se normaliza a 1 para que el progreso siga siendo lineal.
  return tl.duration(1);
}

const NO_RENDER = { immediateRender: false } as const;

/** Entrada propia de cada familia (momentos 3 a 5). Duración 1, escalable. */
const ENTER: Record<FamilyId, (scene: HTMLElement, tl: gsap.core.Timeline) => void> = {
  tortas: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece]'),
      { y: 120, scale: 0.8, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' },
      0.15,
    );
  },
  // La tarta entra girando desde un lado y se asienta; la porción llega deslizando.
  tartas: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece="whole"]'),
      { rotate: -50, x: -240, scale: 0.7, autoAlpha: 0 },
      { rotate: 0, x: 0, scale: 1, autoAlpha: 1, duration: 0.8, ease: 'power3.out' },
      0.1,
    ).fromTo(
      pick(scene, '[data-piece="slice"]'),
      { x: 220, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' },
      0.4,
    );
  },
  // Las dos mitades llegan desde arriba y desde abajo y se juntan.
  galletitas: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece="whole"]'),
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.3, ease: 'none' },
      0.1,
    )
      .fromTo(
        pick(scene, '[data-enter="top"]'),
        { y: -260, rotate: -14, transformOrigin: '50% 50%' },
        { y: 0, rotate: 0, duration: 0.8, ease: 'power3.out' },
        0.1,
      )
      .fromTo(
        pick(scene, '[data-enter="bottom"]'),
        { y: 260 },
        { y: 0, duration: 0.8, ease: 'power3.out' },
        0.1,
      )
      .fromTo(
        pick(scene, '[data-piece="slice"]'),
        { scale: 0, autoAlpha: 0, transformOrigin: '50% 100%' },
        { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.8)' },
        0.5,
      );
  },
  // El budín sube y los muffins saltan uno tras otro.
  budines: (scene, tl) => {
    tl.fromTo(
      pick(scene, '[data-piece="whole"]'),
      { y: 200, scale: 0.7, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.7, ease: 'power3.out' },
      0.1,
    ).fromTo(
      pick(scene, '[data-muffin]'),
      { y: 170, scale: 0.2, autoAlpha: 0, transformOrigin: '50% 100%' },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.45, stagger: 0.14, ease: 'back.out(2)' },
      0.35,
    );
  },
};

/** Entrada de una escena durante la transición: contenedor, nombre, pieza propia y textos. */
export function buildSceneEnter(scene: HTMLElement, kind: FamilyId): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.fromTo(scene, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ...NO_RENDER }, 0)
    .fromTo(pick(scene, '[data-name]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0)
    .fromTo(
      pick(scene, '[data-scene-name]'),
      { yPercent: 28 },
      { yPercent: 0, duration: 0.8, ease: 'power3.out' },
      0.05,
    );
  ENTER[kind](scene, tl);
  tl.fromTo(
    pick(scene, '[data-reveal]'),
    { yPercent: 110 },
    { yPercent: 0, duration: 0.5, ease: 'power3.out' },
    0.45,
  ).fromTo(
    pick(scene, '[data-fade]'),
    { y: 18, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.05, ease: 'power3.out' },
    0.55,
  );
  return tl;
}

/** Salida: columnas de texto primero, luego producto y nombre; al final el contenedor se oculta. */
export function buildSceneExit(scene: HTMLElement): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power1.in' } });
  tl.fromTo(
    pick(scene, '.scene__col'),
    { autoAlpha: 1, y: 0 },
    { autoAlpha: 0, y: -28, duration: 0.45, ...NO_RENDER },
    0,
  )
    .fromTo(
      pick(scene, '[data-art]'),
      { autoAlpha: 1, y: 0, scale: 1 },
      { autoAlpha: 0, y: -70, scale: 0.92, duration: 0.8, ...NO_RENDER },
      0,
    )
    .fromTo(
      pick(scene, '[data-name]'),
      { autoAlpha: 1 },
      { autoAlpha: 0, duration: 0.7, ...NO_RENDER },
      0,
    )
    .fromTo(
      scene,
      { autoAlpha: 1 },
      { autoAlpha: 0, duration: 0.1, ease: 'none', ...NO_RENDER },
      0.9,
    );
  return tl;
}

/** El tema viaja en variables CSS: interpola --scene-* del tema anterior al siguiente. */
export function buildThemeShift(
  root: HTMLElement,
  from: SceneTheme,
  to: SceneTheme,
): gsap.core.Timeline {
  return gsap.timeline().fromTo(root, themeVars(from), {
    ...themeVars(to),
    duration: 1,
    ease: 'none',
    ...NO_RENDER,
  });
}

/**
 * Móvil: sin pin ni scrub. Cada escena apilada entra una sola vez con una transición corta de
 * opacidad + posición cuando asoma en pantalla. Si el JS no corre, todo queda visible.
 */
export function buildSceneLiteEnter(scene: HTMLElement): gsap.core.Tween {
  return gsap.from(pick(scene, '[data-name], [data-art], .scene__headline, .scene__buy'), {
    y: 36,
    autoAlpha: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: scene, start: 'top 80%', once: true },
  });
}
