import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

interface TurnaroundFrame {
  src: string;
  flipX: boolean;
  baseScale: number;
  offsetY: number;
}

// 8-angle volumetric 360° turnaround (0° -> 45° -> 90° -> 135° -> 180° -> 225° -> 270° -> 315° -> 360°)
const TURNAROUND_FRAMES: TurnaroundFrame[] = [
  { src: '/images/hero-tee-unfolded.jpg', flipX: false, baseScale: 1.0, offsetY: 0 },
  { src: '/images/hero-tee-45.jpg', flipX: false, baseScale: 0.87, offsetY: 1 },
  { src: '/images/hero-tee-90.jpg', flipX: false, baseScale: 0.8, offsetY: 2 },
  { src: '/images/hero-tee-135.jpg', flipX: false, baseScale: 0.95, offsetY: 1 },
  { src: '/images/hero-tee-180.jpg', flipX: false, baseScale: 1.0, offsetY: 0 },
  { src: '/images/hero-tee-135.jpg', flipX: true, baseScale: 0.95, offsetY: 1 },
  { src: '/images/hero-tee-90.jpg', flipX: true, baseScale: 0.8, offsetY: 2 },
  { src: '/images/hero-tee-45.jpg', flipX: true, baseScale: 0.87, offsetY: 1 },
];

const UNIQUE_SOURCES = Array.from(new Set(TURNAROUND_FRAMES.map((f) => f.src)));
const SPIN_DURATION_MS = 3200;
const START_HOLD_MS = 180;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onOpenFeatured: () => void;
}

export function HeroSection({ onExploreCatalog, onOpenFeatured }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [angle, setAngle] = useState(0);
  const [floatY, setFloatY] = useState(0);
  const [isSettled, setIsSettled] = useState(Boolean(prefersReduced));
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setAngle(0);
      setFloatY(0);
      setIsSettled(true);
      return;
    }

    let rafId = 0;
    let holdTimer = 0;
    let cancelled = false;

    const startSpin = () => {
      if (cancelled) return;
      const startTime = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const rawProgress = Math.min(1, elapsed / SPIN_DURATION_MS);
        const eased = easeInOutCubic(rawProgress);

        setAngle(eased * 360);
        // Subtle weightless floating drift matching the reference 360° video
        setFloatY(Math.sin(rawProgress * Math.PI * 2) * -6);

        if (rawProgress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setAngle(0);
          setFloatY(0);
          setIsSettled(true);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    // Preload all 5 turnaround images before spinning so every frame is instant
    Promise.all(
      UNIQUE_SOURCES.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => {
      if (cancelled) return;
      holdTimer = window.setTimeout(startSpin, START_HOLD_MS);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(holdTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  // Compute current & next volumetric turnaround frames for seamless 360° blending
  const normalizedAngle = ((angle % 360) + 360) % 360;
  const exactIndex = (normalizedAngle / 360) * TURNAROUND_FRAMES.length;
  const idxA = Math.floor(exactIndex) % TURNAROUND_FRAMES.length;
  const idxB = (idxA + 1) % TURNAROUND_FRAMES.length;
  const localT = exactIndex - Math.floor(exactIndex);
  const blendB = smoothstep(localT);
  const blendA = 1 - blendB;

  const frameA = TURNAROUND_FRAMES[idxA];
  const frameB = TURNAROUND_FRAMES[idxB];
  const isSpinning = !isSettled && normalizedAngle > 0.1 && normalizedAngle < 359.9;

  // Continuous micro-perspective tilt between 45° volumetric keyframes
  const tiltA = isSpinning ? -localT * 14 : 0;
  const tiltB = isSpinning ? (1 - localT) * 14 : 0;

  return (
    <section
      id="hero"
      aria-label="KROJ — архитектурные футболки"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden px-4 pb-24 pt-6 md:min-h-[88dvh] md:px-10 md:pb-14 md:pt-10"
    >
      {/* Fixed 2-column grid from frame 0 — prevents any left->right layout jump */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
        {/* T-shirt visual stage: fixed in right column on desktop, glides smoothly from dead-center to right */}
        <div className="hero-stage-3d relative order-1 flex items-center justify-center md:order-2 md:col-span-6">
          <div
            style={{
              transform: isSettled
                ? 'translate3d(0, 0, 0) scale(0.9)'
                : isDesktop
                  ? 'translate3d(calc(-50% - 20px), 0, 0) scale(1.06)'
                  : 'translate3d(0, 24px, 0) scale(1.04)',
              transition: prefersReduced
                ? 'none'
                : 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="flex w-full justify-center will-change-transform"
          >
            <div className="relative aspect-[3/4] w-full max-w-[330px] overflow-hidden rounded-[28px] bg-[#F2F0EC] sm:max-w-[370px] md:max-w-[440px]">
            {/* Floating volumetric turntable layer */}
            <div
              className="relative h-full w-full"
              style={{
                transform: `translate3d(0, ${floatY.toFixed(2)}px, 0)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Primary angle frame */}
              <img
                src={frameA.src}
                alt="Архитектурная футболка KROJ из плотного хлопка 300 г/м² в цвете графит"
                fetchPriority="high"
                style={{
                  opacity: blendA,
                  transform: `perspective(1100px) rotateY(${tiltA.toFixed(2)}deg) translateY(${frameA.offsetY}%) scale(${frameA.baseScale}) scaleX(${frameA.flipX ? -1 : 1})`,
                  maskImage:
                    frameA.baseScale < 1
                      ? 'radial-gradient(ellipse 84% 86% at 50% 50%, black 68%, transparent 100%)'
                      : undefined,
                  WebkitMaskImage:
                    frameA.baseScale < 1
                      ? 'radial-gradient(ellipse 84% 86% at 50% 50%, black 68%, transparent 100%)'
                      : undefined,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none will-change-transform"
              />

              {/* Next angle frame blended seamlessly during 360° spin */}
              {isSpinning ? (
                <img
                  src={frameB.src}
                  alt=""
                  aria-hidden="true"
                  style={{
                    opacity: blendB,
                    transform: `perspective(1100px) rotateY(${tiltB.toFixed(2)}deg) translateY(${frameB.offsetY}%) scale(${frameB.baseScale}) scaleX(${frameB.flipX ? -1 : 1})`,
                    maskImage:
                      frameB.baseScale < 1
                        ? 'radial-gradient(ellipse 84% 86% at 50% 50%, black 68%, transparent 100%)'
                        : undefined,
                    WebkitMaskImage:
                      frameB.baseScale < 1
                        ? 'radial-gradient(ellipse 84% 86% at 50% 50%, black 68%, transparent 100%)'
                        : undefined,
                  }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none will-change-transform"
                />
              ) : null}
            </div>

            {/* Subtle studio floor shadow that breathes with the floating spin */}
            <div
              aria-hidden="true"
              style={{
                opacity: isSpinning ? 0.16 : 0.08,
                transform: `translateX(-50%) scaleX(${isSpinning ? 0.84 + Math.abs(Math.cos((normalizedAngle * Math.PI) / 180)) * 0.24 : 1})`,
              }}
              className="pointer-events-none absolute bottom-9 left-1/2 h-4 w-44 rounded-full bg-ink blur-xl transition-opacity duration-500"
            />

            {/* Clickable quick-inspect pill once settled */}
            {isSettled ? (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={onOpenFeatured}
                className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-2xl bg-surface/92 px-4 py-3 text-left backdrop-blur-md transition-transform active:scale-[0.98]"
              >
                <div>
                  <span className="block text-sm font-semibold text-ink">Футболка Крой 300</span>
                  <span className="block text-xs text-muted">Хлопок 300 г/м², 4 900 ₽</span>
                </div>
                <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-surface">
                  Открыть
                </span>
              </motion.button>
            ) : null}
            </div>
          </div>
        </div>

        {/* Brand identity & classification: stays fixed in left column, fades in smoothly after spin settles */}
        <motion.div
          initial={false}
          animate={
            isSettled
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 22 }
          }
          transition={{ duration: 0.72, delay: isSettled ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
          style={{ pointerEvents: isSettled ? 'auto' : 'none' }}
          aria-hidden={!isSettled}
          className="order-2 flex flex-col items-start text-left md:order-1 md:col-span-6"
        >
          <h1 className="text-[clamp(3.1rem,11vw,5.75rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-ink">
            KROJ
          </h1>
          <p className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
            Архитектурные футболки и базовый трикотаж
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
            Шьём плотные футболки из хлопка 300 г/м² и структурные кофты, которые держат линию
            плеч и форму ворота годами.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-surface transition-transform hover:bg-ink/90 active:scale-[0.98]"
            >
              Смотреть ассортимент
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenFeatured}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-hairline bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Подобрать размер
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
