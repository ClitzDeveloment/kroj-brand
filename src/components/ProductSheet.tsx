import { useEffect, useMemo, useState } from 'react';
import { Check, Heart, Ruler, ShoppingBag } from 'lucide-react';
import { formatRub } from '../data/catalog';
import type { Product, SizeCode } from '../types';
import { ModalSheet } from './ModalSheet';

interface ProductSheetProps {
  product: Product | null;
  initialColorId: string | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, colorId: string, size: SizeCode) => void;
}

function recommendSize(
  heightCm: number,
  weightKg: number,
  preference: 'exact' | 'relaxed',
  available: SizeCode[],
): SizeCode {
  const score = (heightCm - 155) * 0.45 + (weightKg - 45) * 0.72 + (preference === 'relaxed' ? 8 : 0);
  let target: SizeCode = 'M';
  if (score < 16) target = 'XS';
  else if (score < 28) target = 'S';
  else if (score < 42) target = 'M';
  else if (score < 56) target = 'L';
  else if (score < 70) target = 'XL';
  else target = 'XXL';

  if (available.includes(target)) return target;
  const order: SizeCode[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const targetIdx = order.indexOf(target);
  return available.reduce((closest, candidate) =>
    Math.abs(order.indexOf(candidate) - targetIdx) < Math.abs(order.indexOf(closest) - targetIdx)
      ? candidate
      : closest,
  );
}

export function ProductSheet({
  product,
  initialColorId,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddToCart,
}: ProductSheetProps) {
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<SizeCode>('M');
  const [showCalculator, setShowCalculator] = useState(false);
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(74);
  const [fitPreference, setFitPreference] = useState<'exact' | 'relaxed'>('relaxed');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedColorId(initialColorId ?? product.colors[0].id);
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setShowCalculator(false);
    setAddedFeedback(false);
  }, [product, initialColorId]);

  const activeColor = useMemo(() => {
    if (!product) return null;
    return product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  }, [product, selectedColorId]);

  const suggestedSize = useMemo(() => {
    if (!product) return 'M' as SizeCode;
    return recommendSize(heightCm, weightKg, fitPreference, product.sizes);
  }, [product, heightCm, weightKg, fitPreference]);

  const handleAdd = () => {
    if (!product || !activeColor) return;
    onAddToCart(product, activeColor.id, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <ModalSheet
      open={product !== null}
      onClose={onClose}
      title={product ? product.name : ''}
      subtitle={
        product ? `${product.categoryLabel}, посадка ${product.fitLabel}, ${product.densityGsm} г/м²` : ''
      }
    >
      {product && activeColor ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Studio image */}
          <div className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-studio">
              <img
                src={activeColor.image}
                alt={`${product.name} — ${activeColor.name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Interactive Details */}
          <div className="flex flex-col justify-between gap-5 md:col-span-7">
            <div className="space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold tracking-tight text-ink">
                  {formatRub(product.price)}
                </span>
                <span className="text-xs text-muted">{product.composition}</span>
              </div>

              <p className="text-sm leading-relaxed text-muted">{product.summary}</p>

              {/* Color Selector */}
              <div>
                <div className="text-xs font-medium text-muted">
                  Оттенок: <span className="font-semibold text-ink">{activeColor.name}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const isSelected = color.id === activeColor.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColorId(color.id)}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-ink bg-ink text-surface'
                            : 'border-hairline bg-canvas text-ink hover:border-ink'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector + Interactive Size Calculator */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted">
                    Размер: <span className="font-semibold text-ink">{selectedSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCalculator((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline-offset-4 hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    {showCalculator ? 'Скрыть калькулятор' : 'Подобрать по росту и весу'}
                  </button>
                </div>

                <div className="mt-2 grid grid-cols-6 gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] rounded-xl border text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-ink bg-ink text-surface'
                            : 'border-hairline bg-canvas text-ink hover:border-ink'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {showCalculator ? (
                  <div className="mt-3 space-y-3 rounded-2xl border border-hairline bg-canvas p-4">
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="calc-height" className="text-muted">
                        Рост
                      </label>
                      <span className="font-semibold text-ink">{heightCm} см</span>
                    </div>
                    <input
                      id="calc-height"
                      type="range"
                      min={155}
                      max={200}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full accent-ink"
                    />

                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="calc-weight" className="text-muted">
                        Вес
                      </label>
                      <span className="font-semibold text-ink">{weightKg} кг</span>
                    </div>
                    <input
                      id="calc-weight"
                      type="range"
                      min={45}
                      max={115}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-full accent-ink"
                    />

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setFitPreference('exact')}
                        className={`min-h-[36px] flex-1 rounded-full text-xs font-medium ${
                          fitPreference === 'exact'
                            ? 'bg-ink text-surface'
                            : 'border border-hairline bg-surface text-ink'
                        }`}
                      >
                        Ближе к фигуре
                      </button>
                      <button
                        type="button"
                        onClick={() => setFitPreference('relaxed')}
                        className={`min-h-[36px] flex-1 rounded-full text-xs font-medium ${
                          fitPreference === 'relaxed'
                            ? 'bg-ink text-surface'
                            : 'border border-hairline bg-surface text-ink'
                        }`}
                      >
                        Свободно
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5">
                      <div className="text-xs text-muted">
                        Рекомендуем: <strong className="text-sm text-ink">{suggestedSize}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedSize(suggestedSize)}
                        className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-surface"
                      >
                        Выбрать {suggestedSize}
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Spec points */}
              <ul className="space-y-1.5 border-t border-hairline pt-4 text-xs leading-relaxed text-muted">
                {product.details.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary CTA row */}
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                  addedFeedback ? 'bg-olive text-surface' : 'bg-ink text-surface hover:bg-ink/90'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    Добавлено в корзину
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Добавить — {formatRub(product.price)}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'Убрать из избранного' : 'В избранное'}
                aria-pressed={isFavorite}
                className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:border-ink"
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-ink' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </ModalSheet>
  );
}
