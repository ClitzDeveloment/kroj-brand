import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, Plus, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, FIT_FILTERS, PRODUCTS, formatRub } from '../data/catalog';
import type { CategoryId, FitType, Product, SizeCode } from '../types';
import { Reveal } from './Reveal';

interface CatalogSectionProps {
  favoriteIds: Set<string>;
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product, colorId: string) => void;
  onQuickAdd: (product: Product, colorId: string, size: SizeCode) => void;
}

export function CatalogSection({
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeFit, setActiveFit] = useState<FitType>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedColorByProduct, setSelectedColorByProduct] = useState<Record<string, string>>({});
  const [quickPickerProductId, setQuickPickerProductId] = useState<string | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      if (activeFit !== 'all' && product.fit !== activeFit) return false;
      if (onlyFavorites && !favoriteIds.has(product.id)) return false;
      return true;
    });
  }, [activeCategory, activeFit, onlyFavorites, favoriteIds]);

  const handleQuickSizeSelect = (product: Product, colorId: string, size: SizeCode) => {
    onQuickAdd(product, colorId, size);
    setQuickPickerProductId(null);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  return (
    <section id="catalog" className="cv-auto border-t border-hairline px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
              Ассортимент
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Футболки, худи, свитшоты, зип-худи и лонгсливы. Переключайте оттенки прямо в карточке.
            </p>
          </div>
          <div className="text-sm font-medium text-muted">
            Показано: <span className="text-ink">{filteredProducts.length}</span> из{' '}
            {PRODUCTS.length}
          </div>
        </Reveal>

        {/* Category Filter Strip (mobile horizontally scrollable) */}
        <Reveal delay={0.05} className="mt-7 space-y-3">
          <div
            role="tablist"
            aria-label="Категории одежды"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative min-h-[44px] shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-surface'
                      : 'border border-hairline bg-surface text-ink hover:border-ink'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  ) : null}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Secondary Fit + Favorites Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Посадка:
              </span>
              {FIT_FILTERS.map((fit) => {
                const isActive = activeFit === fit.id;
                return (
                  <button
                    key={fit.id}
                    type="button"
                    onClick={() => setActiveFit(fit.id)}
                    className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-ink text-surface'
                        : 'bg-studio text-muted hover:text-ink'
                    }`}
                  >
                    {fit.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              aria-pressed={onlyFavorites}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                onlyFavorites
                  ? 'border-ink bg-ink text-surface'
                  : 'border-hairline bg-surface text-ink hover:border-ink'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-current' : ''}`} />
              Избранное ({favoriteIds.size})
            </button>
          </div>
        </Reveal>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-hairline bg-surface p-10 text-center">
            <p className="text-base font-semibold text-ink">По этим фильтрам пока нет моделей</p>
            <p className="mt-1 text-sm text-muted">
              Сбросьте фильтры или добавьте понравившиеся вещи в избранное.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setActiveFit('all');
                setOnlyFavorites(false);
              }}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-surface"
            >
              Показать всю коллекцию
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const activeColorId = selectedColorByProduct[product.id] ?? product.colors[0].id;
              const activeColor =
                product.colors.find((c) => c.id === activeColorId) ?? product.colors[0];
              const isFavorite = favoriteIds.has(product.id);
              const isQuickPickerOpen = quickPickerProductId === product.id;
              const isRecentlyAdded = recentlyAddedId === product.id;

              return (
                <Reveal key={product.id} delay={Math.min(index * 0.05, 0.25)}>
                  <article className="group flex h-full flex-col">
                    {/* Photo frame */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-studio">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product, activeColor.id)}
                        aria-label={`Открыть ${product.name}`}
                        className="block h-full w-full text-left"
                      >
                        <img
                          src={activeColor.image}
                          alt={`${product.name} — цвет ${activeColor.name}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>

                      {/* Favorite toggle */}
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(product.id)}
                        aria-label={
                          isFavorite
                            ? `Убрать ${product.name} из избранного`
                            : `Добавить ${product.name} в избранное`
                        }
                        aria-pressed={isFavorite}
                        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-surface/90 text-ink backdrop-blur-sm transition-transform active:scale-90"
                      >
                        <Heart
                          className={`h-4 w-4 transition-colors ${
                            isFavorite ? 'fill-ink text-ink' : 'text-ink'
                          }`}
                        />
                      </button>

                      {/* Quick size overlay drawer on tap */}
                      {isQuickPickerOpen ? (
                        <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-surface/96 p-3 shadow-lg backdrop-blur-md">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-ink">Выберите размер</span>
                            <button
                              type="button"
                              onClick={() => setQuickPickerProductId(null)}
                              className="text-xs text-muted hover:text-ink"
                            >
                              Скрыть
                            </button>
                          </div>
                          <div className="mt-2 grid grid-cols-3 gap-1.5">
                            {product.sizes.map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() =>
                                  handleQuickSizeSelect(product, activeColor.id, size)
                                }
                                className="min-h-[38px] rounded-lg border border-hairline bg-canvas text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {/* Metadata & Interactive Controls */}
                    <div className="mt-3.5 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenProduct(product, activeColor.id)}
                            className="text-left text-base font-bold tracking-tight text-ink hover:underline"
                          >
                            {product.name}
                          </button>
                          <span className="shrink-0 text-sm font-semibold text-ink">
                            {formatRub(product.price)}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-muted">
                          {product.fitLabel}, {product.densityGsm} г/м², {activeColor.name}
                        </p>

                        {/* Color Swatches */}
                        <div className="mt-3 flex items-center gap-2">
                          {product.colors.map((color) => {
                            const selected = color.id === activeColor.id;
                            return (
                              <button
                                key={color.id}
                                type="button"
                                onClick={() =>
                                  setSelectedColorByProduct((prev) => ({
                                    ...prev,
                                    [product.id]: color.id,
                                  }))
                                }
                                aria-label={`Цвет ${color.name}`}
                                aria-pressed={selected}
                                title={color.name}
                                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                                  selected ? 'scale-105 border-ink' : 'border-hairline'
                                }`}
                              >
                                <span
                                  className="h-5 w-5 rounded-full border border-black/10"
                                  style={{ backgroundColor: color.hex }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Card Action Row */}
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setQuickPickerProductId((prev) =>
                              prev === product.id ? null : product.id,
                            )
                          }
                          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
                            isRecentlyAdded
                              ? 'bg-olive text-surface'
                              : 'bg-ink text-surface hover:bg-ink/90'
                          }`}
                        >
                          {isRecentlyAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Добавлено
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              В корзину
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product, activeColor.id)}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-hairline bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
                        >
                          Подробнее
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
