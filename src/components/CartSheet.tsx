import { useState, type FormEvent } from 'react';
import { Check, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { formatRub } from '../data/catalog';
import type { CartItem, OrderRecord } from '../types';
import { ModalSheet } from './ModalSheet';

interface CartSheetProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (record: OrderRecord) => void;
}

const FREE_SHIPPING_THRESHOLD = 9000;
const PROMO_CODE = 'KROJ10';

export function CartSheet({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
}: CartSheetProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('Москва');
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'pickup'>('courier');
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : 490;
  const total = Math.max(0, subtotal - discount + shipping);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError(null);
    } else {
      setPromoApplied(false);
      setPromoError('Промокод не найден. Попробуйте KROJ10 на скидку 10%.');
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerContact.trim() || items.length === 0) return;
    const orderId = `KR-${Math.floor(3000 + Math.random() * 6900)}`;
    const itemsSummary = items
      .map((i) => `${i.name} (${i.colorName}, ${i.size}) × ${i.quantity}`)
      .join(', ');

    const newRecord: OrderRecord = {
      id: orderId,
      date: '21 декабря 2026',
      itemsSummary,
      status: 'Гарантия активна — 365 дней на швы и ворот + обмен размера за 24 часа',
      warrantyUntil: '21 декабря 2027',
    };

    setCreatedOrderId(orderId);
    setStep('done');
    onCompleteOrder(newRecord);
  };

  const handleClose = () => {
    if (step === 'done') {
      setStep('cart');
      setPromoApplied(false);
      setPromoInput('');
    }
    onClose();
  };

  const title =
    step === 'cart'
      ? `Корзина${items.length > 0 ? ` (${items.reduce((s, i) => s + i.quantity, 0)})` : ''}`
      : step === 'checkout'
        ? 'Оформление заказа'
        : 'Заказ оформлен';

  return (
    <ModalSheet open={open} onClose={handleClose} title={title} variant="drawer">
      {step === 'done' && createdOrderId ? (
        <div className="flex flex-col items-start py-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-surface">
            <Check className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-ink">Номер заказа: {createdOrderId}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Мы зафиксировали заказ и активировали годовую гарантию KROJ. Вы уже можете проверить
            номер <strong>{createdOrderId}</strong> в блоке «Гарантия» на сайте.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-6 min-h-[48px] w-full rounded-full bg-ink px-6 text-sm font-semibold text-surface"
          >
            Вернуться к коллекции
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-canvas text-muted">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <p className="mt-4 text-base font-semibold text-ink">Корзина пока пуста</p>
          <p className="mt-1 max-w-xs text-sm text-muted">
            Выберите футболку или кофту в ассортименте — бесплатная доставка от 9 000 ₽.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-6 min-h-[46px] rounded-full bg-ink px-6 text-sm font-semibold text-surface"
          >
            Перейти к ассортименту
          </button>
        </div>
      ) : step === 'cart' ? (
        <div className="flex flex-col gap-5">
          {/* Free shipping progress */}
          <div className="rounded-xl bg-canvas p-3.5">
            <div className="text-xs font-medium text-ink">
              {remainingForFreeShipping === 0
                ? 'Бесплатная курьерская доставка активирована'
                : `До бесплатной доставки осталось ${formatRub(remainingForFreeShipping)}`}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-hairline">
              <div
                className="h-full rounded-full bg-ink transition-all duration-300"
                style={{
                  width: `${Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Cart items list */}
          <ul className="divide-y divide-hairline">
            {items.map((item) => (
              <li key={item.key} className="flex gap-3.5 py-4 first:pt-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-20 shrink-0 rounded-xl bg-studio object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold text-ink">{item.name}</h2>
                      <p className="mt-0.5 text-xs text-muted">
                        {item.colorName}, размер {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`Удалить ${item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-canvas hover:text-ink"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-hairline bg-canvas">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label="Уменьшить количество"
                        className="flex h-8 w-8 items-center justify-center text-ink"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[24px] text-center text-xs font-semibold text-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label="Увеличить количество"
                        className="flex h-8 w-8 items-center justify-center text-ink"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-ink">
                      {formatRub(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Promo code */}
          <form onSubmit={handleApplyPromo} className="space-y-1.5">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Промокод (KROJ10)"
                  aria-label="Промокод"
                  className="min-h-[44px] w-full rounded-full border border-hairline bg-canvas pl-10 pr-4 text-xs text-ink placeholder:text-subtle"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] rounded-full border border-ink px-4 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-surface"
              >
                Применить
              </button>
            </div>
            {promoApplied ? (
              <p className="text-xs font-medium text-olive">
                Промокод KROJ10 применён: скидка −{formatRub(discount)}
              </p>
            ) : promoError ? (
              <p className="text-xs text-muted">{promoError}</p>
            ) : null}
          </form>

          {/* Totals & Proceed */}
          <div className="space-y-2 border-t border-hairline pt-4 text-sm">
            <div className="flex justify-between text-muted">
              <span>Товары</span>
              <span>{formatRub(subtotal)}</span>
            </div>
            {discount > 0 ? (
              <div className="flex justify-between text-olive">
                <span>Скидка 10%</span>
                <span>−{formatRub(discount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between text-muted">
              <span>Доставка</span>
              <span>{shipping === 0 ? 'Бесплатно' : formatRub(shipping)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-extrabold text-ink">
              <span>Итого</span>
              <span>{formatRub(total)}</span>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="mt-3 min-h-[50px] w-full rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
            >
              Перейти к оформлению
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="space-y-4">
          <button
            type="button"
            onClick={() => setStep('cart')}
            className="text-xs font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Вернуться к составу корзины
          </button>

          <div>
            <label htmlFor="checkout-name" className="block text-xs font-medium text-muted">
              Имя и фамилия
            </label>
            <input
              id="checkout-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Иван Соколов"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink"
            />
          </div>

          <div>
            <label htmlFor="checkout-contact" className="block text-xs font-medium text-muted">
              Телефон или Telegram
            </label>
            <input
              id="checkout-contact"
              type="text"
              required
              value={customerContact}
              onChange={(e) => setCustomerContact(e.target.value)}
              placeholder="+7 (999) 000-00-00 или @username"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink"
            />
          </div>

          <div>
            <label htmlFor="checkout-city" className="block text-xs font-medium text-muted">
              Город и адрес доставки
            </label>
            <input
              id="checkout-city"
              type="text"
              required
              value={deliveryCity}
              onChange={(e) => setDeliveryCity(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDeliveryMethod('courier')}
              className={`min-h-[44px] rounded-xl border text-xs font-semibold ${
                deliveryMethod === 'courier'
                  ? 'border-ink bg-ink text-surface'
                  : 'border-hairline bg-canvas text-ink'
              }`}
            >
              Курьером до двери
            </button>
            <button
              type="button"
              onClick={() => setDeliveryMethod('pickup')}
              className={`min-h-[44px] rounded-xl border text-xs font-semibold ${
                deliveryMethod === 'pickup'
                  ? 'border-ink bg-ink text-surface'
                  : 'border-hairline bg-canvas text-ink'
              }`}
            >
              Шоурум Москва
            </button>
          </div>

          <div className="rounded-xl bg-canvas p-4 text-sm">
            <div className="flex justify-between font-bold text-ink">
              <span>К оплате</span>
              <span>{formatRub(total)}</span>
            </div>
            <p className="mt-1 text-xs text-muted">
              Оплата при получении после примерки или по ссылке в мессенджер.
            </p>
          </div>

          <button
            type="submit"
            className="min-h-[50px] w-full rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
          >
            Подтвердить заказ
          </button>
        </form>
      )}
    </ModalSheet>
  );
}
