import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/catalog';
import type { ContactChannelId } from '../types';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  prefilledMessage?: string;
}

const TOPICS = [
  'Подобрать размер или модель',
  'Обмен или гарантия',
  'Опт и коллаборации',
  'Доставка и шоурум',
];

const CHANNEL_ICON = {
  telegram: Send,
  whatsapp: MessageCircle,
  vk: Share2,
  phone: Phone,
  form: Mail,
};

export function ContactSection({ prefilledMessage = '' }: ContactSectionProps) {
  const [selectedChannelId, setSelectedChannelId] = useState<ContactChannelId>('telegram');
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [message, setMessage] = useState(prefilledMessage);
  const [copied, setCopied] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    channelLabel: string;
    name: string;
    ticket: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSelectedTopic('Обмен или гарантия');
      setSubmittedInfo(null);
    }
  }, [prefilledMessage]);

  const activeChannel =
    CONTACT_CHANNELS.find((c) => c.id === selectedChannelId) ?? CONTACT_CHANNELS[0];
  const ActiveIcon = CHANNEL_ICON[activeChannel.id];

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(activeChannel.handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactValue.trim()) return;
    const ticket = `MSG-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedInfo({
      channelLabel: activeChannel.label,
      name: name.trim(),
      ticket,
    });
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="cv-auto border-t border-hairline px-4 pb-28 pt-16 md:px-10 md:pb-24 md:pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            Выберите удобный способ связи
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Общаемся напрямую без ботов: подскажем точные замеры, пришлём живое видео ткани при
            дневном свете или рассчитаем корпоративный тираж.
          </p>
        </Reveal>

        {/* Channel Switcher Pills */}
        <Reveal delay={0.05} className="mt-8">
          <div
            role="tablist"
            aria-label="Способы связи"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0"
          >
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = CHANNEL_ICON[channel.id];
              const isSelected = channel.id === selectedChannelId;
              return (
                <button
                  key={channel.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedChannelId(channel.id);
                    setSubmittedInfo(null);
                  }}
                  className={`inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'border-ink bg-ink text-surface'
                      : 'border-hairline bg-surface text-ink hover:border-ink'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {channel.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Two-column Interactive Contact Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Active Channel Card */}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-between rounded-2xl bg-surface p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-studio text-ink">
                  <ActiveIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">{activeChannel.label}</h3>
                  <p className="text-xs text-muted">{activeChannel.responseTime}</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted">{activeChannel.description}</p>

              <div className="mt-6 rounded-xl bg-canvas p-4">
                <div className="text-xs text-muted">Прямой контакт</div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-base font-bold text-ink">
                    {activeChannel.handle}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyHandle}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-olive" />
                        Скопировано
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Копировать
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={activeChannel.href}
                target={activeChannel.href.startsWith('http') ? '_blank' : undefined}
                rel={activeChannel.href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
              >
                {activeChannel.actionLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
              <p className="text-xs text-muted">
                Шоурум и лаборатория кроя: Москва, ул. Нижняя Сыромятническая, 10, с. 3 (ежедневно
                11:00–21:00).
              </p>
            </div>
          </Reveal>

          {/* Adaptive Quick Form */}
          <Reveal
            delay={0.12}
            className="rounded-2xl border border-hairline bg-surface p-6 lg:col-span-7"
          >
            {submittedInfo ? (
              <div className="flex h-full flex-col items-start justify-center py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-surface">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-ink">
                  Обращение {submittedInfo.ticket} принято
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {submittedInfo.name}, мы уже получили ваше сообщение и ответим в выбранный канал (
                  {submittedInfo.channelLabel}) в ближайшее время.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedInfo(null)}
                  className="mt-6 min-h-[44px] rounded-full border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-surface"
                >
                  Отправить ещё одно сообщение
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-ink">
                    Оставить заявку — ответим в {activeChannel.label}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Выберите тему обращения, и мы сразу передадим его нужному специалисту.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = topic === selectedTopic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-ink text-surface'
                            : 'bg-canvas text-muted hover:text-ink'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-muted">
                      Как к вам обращаться
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Алексей"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-subtle"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-value" className="block text-xs font-medium text-muted">
                      {activeChannel.inputLabel}
                    </label>
                    <input
                      id="contact-value"
                      type="text"
                      required
                      value={contactValue}
                      onChange={(e) => setContactValue(e.target.value)}
                      placeholder={activeChannel.inputPlaceholder}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-subtle"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-muted">
                    Комментарий (необязательно)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Например: рост 182 см, вес 78 кг — подойдёт ли L для Футболки Крой 300?"
                    className="mt-1.5 w-full resize-none rounded-xl border border-hairline bg-canvas p-3.5 text-sm text-ink placeholder:text-subtle"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-opacity hover:opacity-90 sm:w-auto"
                >
                  Отправить запрос
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
