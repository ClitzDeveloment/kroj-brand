import { useState } from 'react';
import { Layers, Scissors, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { COLLABORATIONS, PROCESS_STEPS } from '../data/catalog';
import type { Collaboration } from '../types';
import { Reveal } from './Reveal';
import { ModalSheet } from './ModalSheet';

const STEP_ICONS = [Layers, Scissors, ShieldCheck];

export function BrandStorySection() {
  const [selectedCollab, setSelectedCollab] = useState<Collaboration | null>(null);

  return (
    <section id="about" className="cv-auto border-t border-hairline px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Intro & Experience Numbers */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
              Не печатаем на готовых заготовках — создаём вещь от нити до шва
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              KROJ вырос из небольшой экспериментальной мастерской в Москве. Мы специализируемся на
              тяжёлых футболках и спокойном трикотаже, где главная деталь — не принт, а посадка,
              вес ткани и чистый конструктивный шов.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="grid grid-cols-3 gap-2.5 sm:gap-3 md:col-span-5">
            <div className="rounded-2xl bg-surface p-3.5 sm:p-4">
              <div className="whitespace-nowrap text-lg font-extrabold tracking-tight text-ink sm:text-2xl lg:text-3xl">
                6 лет
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">собственного пошива</div>
            </div>
            <div className="rounded-2xl bg-surface p-3.5 sm:p-4">
              <div className="whitespace-nowrap text-lg font-extrabold tracking-tight text-ink sm:text-2xl lg:text-3xl">
                18 400+
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">отшитых изделий</div>
            </div>
            <div className="rounded-2xl bg-surface p-3.5 sm:p-4">
              <div className="whitespace-nowrap text-lg font-extrabold tracking-tight text-ink sm:text-2xl lg:text-3xl">
                300 г/м²
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">базовая плотность</div>
            </div>
          </Reveal>
        </div>

        {/* How the brand works */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <article className="flex h-full flex-col justify-between rounded-2xl bg-surface p-6">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-studio text-ink">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Collaborations & Experience */}
        <div className="mt-16">
          <Reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.025em] text-ink">
                С кем мы работали
              </h3>
              <p className="mt-1 text-sm text-muted">
                Нажмите на проект, чтобы увидеть состав тиража и параметры полотна.
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COLLABORATIONS.map((collab, index) => (
              <Reveal key={collab.id} delay={index * 0.06}>
                <button
                  type="button"
                  onClick={() => setSelectedCollab(collab)}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-5 text-left transition-all hover:border-ink active:scale-[0.985]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-base font-bold text-ink">{collab.partner}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>
                    <p className="mt-1 text-xs text-muted">{collab.sector}</p>
                    <p className="mt-4 text-sm leading-snug text-ink">{collab.garment}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-hairline pt-3 text-xs text-muted">
                    <span>{collab.quantity}</span>
                    <span>{collab.year}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Native Dialog Sheet for Collaboration Details */}
      <ModalSheet
        open={selectedCollab !== null}
        onClose={() => setSelectedCollab(null)}
        title={selectedCollab ? selectedCollab.partner : ''}
        subtitle={selectedCollab ? `${selectedCollab.sector}, ${selectedCollab.year}` : ''}
      >
        {selectedCollab ? (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-canvas p-4">
                <div className="text-xs text-muted">Объём партии</div>
                <div className="mt-1 text-base font-bold text-ink">{selectedCollab.quantity}</div>
              </div>
              <div className="rounded-xl bg-canvas p-4">
                <div className="text-xs text-muted">Плотность полотна</div>
                <div className="mt-1 text-base font-bold text-ink">{selectedCollab.density}</div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-ink">Что отшили</h2>
              <p className="mt-1 text-sm text-muted">{selectedCollab.garment}</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-ink">Задача и решение</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{selectedCollab.summary}</p>
            </div>

            <div className="rounded-xl border border-hairline bg-canvas p-4">
              <div className="text-xs text-muted">Результат</div>
              <p className="mt-1 text-sm font-medium text-ink">{selectedCollab.outcome}</p>
            </div>

            <a
              href="#contact"
              onClick={() => setSelectedCollab(null)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
            >
              Обсудить похожий тираж
            </a>
          </div>
        ) : null}
      </ModalSheet>
    </section>
  );
}
