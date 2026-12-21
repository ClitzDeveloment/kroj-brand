import { useState, type FormEvent } from 'react';
import { CheckCircle2, RefreshCw, Shield, Undo2 } from 'lucide-react';
import { CARE_TABS } from '../data/catalog';
import type { OrderRecord } from '../types';
import { Reveal } from './Reveal';

interface GuaranteeSectionProps {
  orders: Record<string, OrderRecord>;
  onRequestExchange: (orderId: string) => void;
}

const PILLARS = [
  {
    icon: Shield,
    title: '365 дней на ворот и швы',
    description:
      'Если в течение года ворот потеряет упругость, пойдёт волной или разойдётся шов — заменим изделие на новое за наш счёт.',
  },
  {
    icon: RefreshCw,
    title: 'Обмен размера за 24 часа',
    description:
      'Не подошла посадка — привезём нужный размер курьером на следующий день и заберём прежний без доплат и ожидания.',
  },
  {
    icon: Undo2,
    title: 'Возврат 30 дней без анкет',
    description:
      'Никаких бумажных заявлений и распечаток: напишите номер заказа в удобный мессенджер, деньги вернём в день получения вещи.',
  },
];

export function GuaranteeSection({ orders, onRequestExchange }: GuaranteeSectionProps) {
  const [activeCareTab, setActiveCareTab] = useState(CARE_TABS[0].id);
  const [orderInput, setOrderInput] = useState('');
  const [checkedOrder, setCheckedOrder] = useState<OrderRecord | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const currentCare = CARE_TABS.find((t) => t.id === activeCareTab) ?? CARE_TABS[0];

  const handleCheckOrder = (e: FormEvent) => {
    e.preventDefault();
    const normalized = orderInput.trim().toUpperCase();
    if (!normalized) {
      setLookupError('Введите номер заказа, например KR-2408.');
      setCheckedOrder(null);
      return;
    }

    const found = orders[normalized];
    if (found) {
      setCheckedOrder(found);
      setLookupError(null);
    } else {
      setCheckedOrder(null);
      setLookupError(
        `Заказ «${normalized}» не найден. Попробуйте тестовый номер KR-2408 или оформите новый заказ в корзине.`,
      );
    }
  };

  const handlePresetCheck = (code: string) => {
    setOrderInput(code);
    const found = orders[code];
    if (found) {
      setCheckedOrder(found);
      setLookupError(null);
    }
  };

  return (
    <section
      id="guarantee"
      className="cv-auto border-t border-hairline px-4 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            Гарантия на форму и каждый шов
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Мы отвечаем за плотность полотна и конструкцию кроя не на словах, а годовым
            обязательством по номеру вашего заказа.
          </p>
        </Reveal>

        {/* Three Guarantee Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.07}>
                <div className="flex h-full flex-col rounded-2xl bg-surface p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-studio text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Bottom Split: Order Warranty Checker + Care Guide */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Interactive Warranty Lookup */}
          <Reveal delay={0.08} className="rounded-2xl border border-hairline bg-surface p-6 lg:col-span-7">
            <h3 className="text-lg font-bold tracking-tight text-ink">
              Проверить статус гарантии по заказу
            </h3>
            <p className="mt-1 text-sm text-muted">
              Введите номер заказа из чека или проверьте на тестовом примере.
            </p>

            <form onSubmit={handleCheckOrder} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                placeholder="Например, KR-2408"
                aria-label="Номер заказа для проверки гарантии"
                className="min-h-[48px] flex-1 rounded-full border border-hairline bg-canvas px-4 text-sm text-ink placeholder:text-subtle"
              />
              <button
                type="submit"
                className="min-h-[48px] rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
              >
                Проверить
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
              <span>Быстрая проверка:</span>
              {Object.keys(orders)
                .slice(0, 3)
                .map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handlePresetCheck(code)}
                    className="rounded-full border border-hairline bg-canvas px-3 py-1 font-medium text-ink transition-colors hover:border-ink"
                  >
                    {code}
                  </button>
                ))}
            </div>

            {lookupError ? (
              <p className="mt-4 rounded-xl bg-canvas p-3.5 text-sm text-muted">{lookupError}</p>
            ) : null}

            {checkedOrder ? (
              <div className="mt-4 rounded-xl border border-olive/30 bg-canvas p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-ink">Заказ {checkedOrder.id}</span>
                      <span className="text-xs text-muted">
                        Действует до {checkedOrder.warrantyUntil}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{checkedOrder.itemsSummary}</p>
                    <p className="mt-2 text-sm font-medium text-ink">{checkedOrder.status}</p>
                    <button
                      type="button"
                      onClick={() => onRequestExchange(checkedOrder.id)}
                      className="mt-3 inline-flex min-h-[40px] items-center justify-center rounded-full border border-ink px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-surface"
                    >
                      Оформить обмен или обращение
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </Reveal>

          {/* Interactive Care Guide */}
          <Reveal delay={0.14} className="rounded-2xl border border-hairline bg-surface p-6 lg:col-span-5">
            <h3 className="text-lg font-bold tracking-tight text-ink">Памятка по уходу</h3>
            <p className="mt-1 text-sm text-muted">
              Простые правила, чтобы хлопок 300+ г/м² сохранял матовую фактуру годами.
            </p>

            <div className="mt-4 flex gap-2" role="tablist" aria-label="Правила ухода">
              {CARE_TABS.map((tab) => {
                const active = tab.id === activeCareTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCareTab(tab.id)}
                    className={`min-h-[40px] flex-1 rounded-full px-3 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-ink text-surface'
                        : 'bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {currentCare.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
