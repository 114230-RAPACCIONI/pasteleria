import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from '@/config/site';
import type { Family } from '@/data/products';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  gradientCss,
  scrollPositionForScene,
  sceneIndexAt,
  segmentFill,
  themeVars,
} from '@/lib/stage';
import { buildWhatsAppUrl, genericOrderMessage } from '@/lib/whatsapp';
import OrderLink from './OrderLink';
import Scene from './Scene';
import {
  buildSceneEnter,
  buildSceneExit,
  buildSceneIntro,
  buildSceneLiteEnter,
  buildSceneScrub,
  buildThemeShift,
} from './sceneTimelines';
import '@/styles/stage.css';

gsap.registerPlugin(ScrollTrigger);

/** Cuántas alturas de pantalla de scroll dura cada escena mientras el escenario está fijo. */
const SCREENS_PER_SCENE = 1.2;
/** Ancho de la ventana de transición, en tramos (centrada en el límite entre dos escenas). */
const TRANSITION = 0.6;

interface StageProps {
  /** Escenas a montar, en orden. El tema inicial es el de la primera. */
  families: readonly Family[];
  /** Total del catálogo para «01 / 04». Por defecto, las escenas montadas. */
  totalCount?: number;
  /** Cierre que sigue a la última escena: «Siguiente» de la última escena apunta ahí. */
  closing: { id: string; navLabel: string };
}

export default function Stage({ families, totalCount, closing }: StageProps) {
  const total = totalCount ?? families.length;
  const count = families.length;
  const reduced = useReducedMotion();
  const narrow = useMediaQuery('(max-width: 767px)');
  // Sin pin ni timeline: escenas apiladas, completas y legibles.
  const isStatic = reduced || narrow;

  const rootRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const focusNavRef = useRef<'prev' | 'next' | null>(null);
  // Solo cambia al cruzar el límite entre dos escenas: nunca por frame.
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    // Movimiento reducido: sin timelines, pin ni transiciones.
    if (!root || reduced || count === 0) return;

    let cancelled = false;
    const ctx = gsap.context(() => {
      if (narrow) {
        // Móvil: escenas apiladas con una entrada corta por opacidad/posición, sin pin.
        gsap.utils.toArray<HTMLElement>('[data-scene]').forEach((scene) => {
          buildSceneLiteEnter(scene);
        });
        return;
      }
      const scenes = gsap.utils.toArray<HTMLElement>('[data-scene]');
      const bars = gsap.utils
        .toArray<HTMLElement>('[data-progress-bar]')
        .map((bar) => gsap.quickSetter(bar, 'scaleX'));

      const update = (self: ScrollTrigger) => {
        bars.forEach((setBar, i) => setBar(segmentFill(self.progress, count, i)));
        setActive(sceneIndexAt(self.progress, count));
      };

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${count * SCREENS_PER_SCENE * window.innerHeight}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: update,
          onRefresh: update,
        },
      });

      // Cada tramo dura 1: la escena i vive en [i, i+1] y la barra de progreso es lineal.
      scenes.forEach((scene, i) => {
        const family = families[i];
        if (!family) return;
        master.add(buildSceneScrub(scene, family.id), i);
        if (i > 0) master.set(scene, { autoAlpha: 0 }, 0);
      });

      // Transición i -> i+1 centrada en el límite: sale una mientras entra la otra y el tema viaja.
      for (let i = 0; i < scenes.length - 1; i += 1) {
        const prevScene = scenes[i];
        const nextScene = scenes[i + 1];
        const prev = families[i];
        const next = families[i + 1];
        if (!prevScene || !nextScene || !prev || !next) continue;
        const at = i + 1 - TRANSITION / 2;
        master.add(buildSceneExit(prevScene).duration(TRANSITION), at);
        master.add(buildSceneEnter(nextScene, next.id).duration(TRANSITION), at);
        master.add(buildThemeShift(root, prev.theme, next.theme).duration(TRANSITION), at);
      }
      // Fija la duración total en `count` sin importar los stagger internos.
      master.set({}, {}, count);
      triggerRef.current = master.scrollTrigger ?? null;

      const first = scenes[0];
      if (first) buildSceneIntro(first);
    }, root);

    // Las fuentes cambian medidas: recalcular el pin cuando carguen.
    void document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      triggerRef.current = null;
      ctx.revert();
    };
  }, [reduced, narrow, count, families]);

  // Si el foco estaba en una flecha de la escena que se fue, pasa a la misma flecha de la nueva.
  useEffect(() => {
    const dir = focusNavRef.current;
    const scene = rootRef.current?.querySelectorAll<HTMLElement>('[data-scene]')[active];
    if (!dir || !scene) return;
    focusNavRef.current = null;
    let frames = 0;
    let raf = 0;
    const tryFocus = () => {
      const button =
        scene.querySelector<HTMLElement>(`[data-nav="${dir}"]:not(:disabled)`) ??
        scene.querySelector<HTMLElement>('[data-nav]:not(:disabled)');
      button?.focus({ preventScroll: true });
      // La escena puede seguir invisible unos frames por el suavizado del scrub.
      if (button && document.activeElement !== button && frames < 90) {
        frames += 1;
        raf = requestAnimationFrame(tryFocus);
      }
    };
    tryFocus();
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const goTo = useCallback(
    (index: number) => {
      const target = Math.max(0, Math.min(count - 1, index));
      const st = triggerRef.current;
      if (st) {
        window.scrollTo({
          top: scrollPositionForScene(target, count, st.start, st.end),
          behavior: reduced ? 'auto' : 'smooth',
        });
        return;
      }
      const scenes = rootRef.current?.querySelectorAll('[data-scene]');
      scenes?.[target]?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    },
    [count, reduced],
  );

  // El pin termina y el cierre sigue en el flujo normal: se baja hasta su inicio.
  const closingId = closing.id;
  const goToEnd = useCallback(() => {
    document
      .getElementById(closingId)
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [closingId, reduced]);

  const next = families[active + 1];
  const orderHref = buildWhatsAppUrl(site.whatsappNumber, genericOrderMessage());
  const theme = families[0] ? themeVars(families[0].theme) : {};

  return (
    <section
      ref={rootRef}
      className={`stage${isStatic ? ' stage--static' : ''}`}
      style={theme as CSSProperties}
      aria-label="Catálogo"
    >
      <div className="stage__window">
        <header className="stage__top">
          <h1 className="chip chip--brand">
            {site.brandName}
            <span className="sr-only"> — pastelería: tortas, tartas, galletitas y budines</span>
          </h1>
          <nav aria-label="Familias de productos" className="pill-nav">
            <ul>
              {families.map((family, i) => (
                <li key={family.id}>
                  <button
                    type="button"
                    aria-current={!isStatic && i === active ? 'true' : undefined}
                    onClick={() => goTo(i)}
                  >
                    {family.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <OrderLink href={orderHref} fallbackLabel="Pedir (sin configurar)" className="order--top">
            Pedir <span aria-hidden="true">↗</span>
          </OrderLink>
        </header>

        <div className="stage__scenes">
          {families.map((family, i) => (
            <Scene
              key={family.id}
              family={family}
              index={i}
              total={total}
              hasPrev={i > 0}
              hasNext={i < count - 1}
              inactive={!isStatic && i !== active}
              ownTheme={isStatic}
              onGo={(delta) => {
                focusNavRef.current = delta < 0 ? 'prev' : 'next';
                goTo(i + delta);
              }}
            />
          ))}
        </div>

        <footer className="stage__bottom">
          <ol className="progress" aria-hidden="true">
            {families.map((family) => (
              <li key={family.id} className="progress__seg">
                <span className="progress__bar" data-progress-bar />
              </li>
            ))}
          </ol>
          {next ? (
            <button type="button" className="next" onClick={() => goTo(active + 1)}>
              <span className="next__thumb" style={{ background: gradientCss(next.theme) }} />
              <span>
                Siguiente <span aria-hidden="true">→</span>
                <span className="next__name">{next.label}</span>
              </span>
            </button>
          ) : (
            <button type="button" className="next" onClick={goToEnd}>
              <span className="next__thumb next__thumb--empty" />
              <span>
                Siguiente <span aria-hidden="true">→</span>
                <span className="next__name">{closing.navLabel}</span>
              </span>
            </button>
          )}
        </footer>
      </div>
    </section>
  );
}
