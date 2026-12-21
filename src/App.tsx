import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Grid2x2,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { INITIAL_ORDERS, PRODUCTS } from './data/catalog';
import type { CartItem, OrderRecord, Product, SizeCode } from './types';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CatalogSection } from './components/CatalogSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { ContactSection } from './components/ContactSection';
import { ProductSheet } from './components/ProductSheet';
import { CartSheet } from './components/CartSheet';

const FAVORITES_KEY = 'kroj_favorites_v1';
const CART_KEY = 'kroj_cart_v1';

const NAV_ITEMS = [
  { id: 'about', label: 'О бренде', icon: Compass },
  { id: 'catalog', label: 'Каталог', icon: Grid2x2 },
  { id: 'guarantee', label: 'Гарантия', icon: ShieldCheck },
  { id: 'contact', label: 'Связь', icon: MessageSquare },
];

export function App() {
  const [favoriteList, setFavoriteList] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Record<string, OrderRecord>>(INITIAL_ORDERS);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProductState, setSelectedProductState] = useState<{
    product: Product;
    colorId: string;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [prefilledContactMessage, setPrefilledContactMessage] = useState('');
  const [toastText, setToastText] = useState<string | null>(null);

  const favoriteSet = useMemo(() => new Set(favoriteList), [favoriteList]);
  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteList));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  // Track visible section for mobile bottom navigation highlight
  useEffect(() => {
    const ids = ['hero', 'about', 'catalog', 'guarantee', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.5], rootMargin: '-15% 0px -35% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((text: string) => {
    setToastText(text);
  }, []);

  useEffect(() => {
    if (!toastText) return;
    const timer = window.setTimeout(() => setToastText(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastText]);

  const handleToggleFavorite = useCallback((productId: string) => {
    setFavoriteList((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, colorId: string, size: SizeCode) => {
      const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
      const key = `${product.id}__${color.id}__${size}`;

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            colorId: color.id,
            colorName: color.name,
            size,
            price: product.price,
            image: color.image,
            quantity: 1,
          },
        ];
      });
      showToast(`${product.name} (${size}) добавлена в корзину`);
    },
    [showToast],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleCompleteOrder = useCallback((record: OrderRecord) => {
    setOrders((prev) => ({ [record.id]: record, ...prev }));
    setCartItems([]);
  }, []);

  const handleRequestExchange = useCallback((orderId: string) => {
    setPrefilledContactMessage(`Хочу оформить обмен или гарантийное обращение по заказу ${orderId}.`);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-30 border-b border-hairline/80 bg-canvas/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-10">
          <a
            href="#hero"
            className="text-lg font-extrabold tracking-[-0.04em] text-ink"
            aria-label="KROJ — наверх"
          >
            KROJ
          </a>

          <nav aria-label="Основная навигация" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Открыть корзину, товаров: ${totalCartCount}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-hairline bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Корзина</span>
              {totalCartCount > 0 ? (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-bold text-surface">
                  {totalCartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      <main>
        <HeroSection
          onExploreCatalog={() => scrollToSection('catalog')}
          onOpenFeatured={() =>
            setSelectedProductState({
              product: PRODUCTS[0],
              colorId: PRODUCTS[0].colors[0].id,
            })
          }
        />

        <BrandStorySection />

        <CatalogSection
          favoriteIds={favoriteSet}
          onToggleFavorite={handleToggleFavorite}
          onOpenProduct={(product, colorId) => setSelectedProductState({ product, colorId })}
          onQuickAdd={handleAddToCart}
        />

        <GuaranteeSection orders={orders} onRequestExchange={handleRequestExchange} />

        <ContactSection prefilledMessage={prefilledContactMessage} />
      </main>

      {/* Quiet Studio Footer */}
      <footer className="border-t border-hairline px-4 pb-24 pt-8 text-xs text-muted md:px-10 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="font-semibold text-ink">KROJ — архитектурные футболки и трикотаж</div>
          <div>Москва, собственное производство с 2020 года</div>
        </div>
      </footer>

      {/* Mobile Native-App Bottom Tab Bar (Thumb Zone) */}
      <nav
        aria-label="Мобильная навигация"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface/94 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium text-ink"
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.9]" />
              {totalCartCount > 0 ? (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-surface">
                  {totalCartCount}
                </span>
              ) : null}
            </div>
            <span>Корзина</span>
          </button>
        </div>
      </nav>

      {/* Lightweight Toast Notification */}
      {toastText ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-surface shadow-lg md:bottom-6"
        >
          {toastText}
        </div>
      ) : null}

      {/* Product Quick View & Size Calculator Native Dialog */}
      <ProductSheet
        product={selectedProductState?.product ?? null}
        initialColorId={selectedProductState?.colorId ?? null}
        isFavorite={selectedProductState ? favoriteSet.has(selectedProductState.product.id) : false}
        onClose={() => setSelectedProductState(null)}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      {/* Cart & Checkout Native Dialog Drawer */}
      <CartSheet
        open={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
      />
    </div>
  );
}

export default App;
