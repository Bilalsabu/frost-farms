import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Leaf,
  MapPin,
  Minus,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { COMPANY_INFO, TESTIMONIALS } from '../data/products';
import NutritionLabel from './NutritionLabel';

const PACK_OPTIONS = [
  { count: 1, label: 'Single Pack', discount: 0, badge: '' },
  { count: 2, label: '2-Pack', discount: 0.08, badge: 'Save 8%' },
  { count: 3, label: '3-Pack', discount: 0.15, badge: 'Best Value • 15% Off' },
];

const INFO_TABS = [
  { id: 'nutrition', label: 'Nutrition & Specs' },
  { id: 'ingredients', label: 'Ingredients & Process' },
  { id: 'shipping', label: 'Shipping & Storage' },
];

export default function ProductPage({
  flavors,
  selectedFlavorId,
  cartCount,
  onSelectFlavor,
  onBackHome,
  onNavigateCombos,
  onNavigateOffers,
  onNavigateBuildCombo,
  onOpenCart,
  onOpenSearch,
  onAddToCart,
}) {
  const activeFlavor = useMemo(
    () => flavors.find((f) => f.id === selectedFlavorId) || flavors[0],
    [flavors, selectedFlavorId]
  );

  const [packCount, setPackCount] = useState(1);
  const [qty, setQty] = useState(1);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [infoTab, setInfoTab] = useState('nutrition');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [catalogSearch, setCatalogSearch] = useState('');

  // Reset media & quantity when switching product
  useEffect(() => {
    setActiveMediaIdx(0);
    setPackCount(1);
    setQty(1);
  }, [activeFlavor.id]);

  // Build gallery media items from the active flavour's real cutout, fruit pieces & nutrition facts label
  const galleryItems = useMemo(() => {
    const items = [
      {
        id: 'pouch',
        src: activeFlavor.pouchImage,
        label: 'Stand-up pouch',
        isPouch: true,
        isPhoto: false,
        isNutrition: false,
      },
      ...activeFlavor.fruitPieces.slice(0, 2).map((src, idx) => ({
        id: `piece-${idx}`,
        src,
        label: idx === 0 ? 'Real fruit slice' : 'Fresh cut piece',
        isPouch: false,
        isPhoto: false,
        isNutrition: false,
      })),
      {
        id: 'nutrition-label',
        src: activeFlavor.pouchImage,
        label: 'Nutrition Facts',
        isPouch: false,
        isPhoto: false,
        isNutrition: true,
      },
      {
        id: 'bowl',
        src: '/images/freeze-dried-bowl.jpg',
        label: 'Serving idea',
        isPouch: false,
        isPhoto: true,
        isNutrition: false,
      },
    ];
    return items;
  }, [activeFlavor]);

  const activeMedia = galleryItems[activeMediaIdx] || galleryItems[0];

  const selectedPack =
    PACK_OPTIONS.find((opt) => opt.count === packCount) || PACK_OPTIONS[0];
  const basePackPrice = activeFlavor.price * selectedPack.count;
  const unitPackPrice = Math.round(basePackPrice * (1 - selectedPack.discount));
  const totalPrice = unitPackPrice * qty;
  const totalCompareAt = activeFlavor.originalPrice * selectedPack.count * qty;
  const totalSavings = Math.max(0, totalCompareAt - totalPrice);

  const handleAddActiveProduct = () => {
    const totalPouches = selectedPack.count * qty;
    if (selectedPack.count === 1) {
      onAddToCart({
        ...activeFlavor,
        qty,
      });
    } else {
      onAddToCart({
        id: `${activeFlavor.id}-pack-${selectedPack.count}`,
        name: `${activeFlavor.name} (${selectedPack.label})`,
        price: unitPackPrice,
        weight: `${selectedPack.count} × ${activeFlavor.weight}`,
        pouchImage: activeFlavor.pouchImage,
        qty,
        totalPouches,
      });
    }
  };

  const filteredCatalog = useMemo(() => {
    const list = flavors.filter((f) => {
      const matchesFilter =
        filter === 'all'
          ? true
          : filter === 'bestsellers'
          ? f.bestseller
          : f.category === filter;
      const q = catalogSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.shortDesc.toLowerCase().includes(q) ||
        f.origin.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [flavors, filter, catalogSearch, sortBy]);

  const handleSelectAndScrollTop = (flavorId) => {
    onSelectFlavor(flavorId);
    const el = document.getElementById('product-detail-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const featuredReviews = useMemo(() => TESTIMONIALS.slice(0, 3), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.32 }}
      className="mx-auto max-w-[1440px] px-4 pt-4 pb-8 sm:px-6 sm:pt-5 lg:px-10"
    >
      {/* Floating Rounded Pill Header matching ComboOffersPage & HeroSection */}
      <header className="sticky top-3 z-30 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/80 bg-white/90 px-4 py-2.5 shadow-[0_12px_34px_-12px_rgba(13,74,43,0.16)] ring-1 ring-[#0D4A2B]/8 backdrop-blur-lg sm:px-6">
        <button
          onClick={onBackHome}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-xs">
            <Leaf className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#0D4A2B] sm:text-xl">
            frost farms<span className="text-[#16A34A]">.</span>
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full items-center justify-center gap-1 pt-1 sm:order-2 sm:w-auto sm:pt-0"
        >
          <button
            onClick={onBackHome}
            className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#133A23] transition hover:bg-[#EFF5E7] sm:text-sm cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() =>
              document
                .getElementById('product-catalog')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="rounded-full bg-[#0D4A2B] px-4 py-1.5 text-xs font-bold text-white transition sm:text-sm cursor-pointer"
          >
            All Products
          </button>
          <button
            onClick={onNavigateCombos}
            className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#133A23] transition hover:bg-[#EFF5E7] sm:text-sm cursor-pointer"
          >
            Combos
          </button>
          <button
            onClick={onNavigateOffers}
            className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#133A23] transition hover:bg-[#FEF3C7] sm:text-sm cursor-pointer"
          >
            Offers
          </button>
        </nav>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <button
            onClick={onOpenSearch}
            aria-label="Search flavours"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7EE] text-[#0D4A2B] ring-1 ring-[#0D4A2B]/10 transition hover:bg-[#EFF5E7] cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            onClick={onOpenCart}
            aria-label="Open cart"
            className="flex h-9 items-center gap-2 rounded-full bg-[#0D4A2B] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#093820] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FACC15] px-1 text-[11px] font-black text-[#0D4A2B]">
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      {/* Breadcrumb */}
      <div
        id="product-detail-stage"
        className="mt-6 flex flex-wrap items-center gap-2 px-1 text-xs font-semibold text-[#5C7866]"
      >
        <button
          onClick={onBackHome}
          className="transition hover:text-[#0D4A2B] cursor-pointer"
        >
          Home
        </button>
        <span>/</span>
        <button
          onClick={() =>
            document
              .getElementById('product-catalog')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="transition hover:text-[#0D4A2B] cursor-pointer"
        >
          All Products
        </button>
        <span>/</span>
        <span className="font-bold text-[#0D4A2B]">{activeFlavor.name}</span>
      </div>

      {/* Main Product Detail Split Stage */}
      <section className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT: Dynamic Pastel Gallery Stage */}
        <div className="lg:col-span-6">
          <motion.div
            style={{ background: activeFlavor.theme.stageBg }}
            className="relative flex aspect-square max-h-[560px] w-full items-center justify-center overflow-hidden rounded-[34px] p-6 shadow-[0_24px_60px_-20px_rgba(13,74,43,0.16)] ring-1 ring-[#0D4A2B]/8 transition-colors duration-500 sm:rounded-[40px] sm:p-10"
          >
            {/* Subtle Watermark */}
            <div
              className="pointer-events-none absolute inset-x-0 top-10 select-none text-center"
              aria-hidden="true"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeFlavor.watermark}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="block font-display text-[17vw] leading-none font-black tracking-tighter uppercase lg:text-[130px]"
                  style={{ color: activeFlavor.theme.watermarkColor }}
                >
                  {activeFlavor.watermark}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Top Badges */}
            <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between gap-2">
              <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold text-[#0D4A2B] shadow-2xs">
                {activeFlavor.offerTag}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0D4A2B] shadow-2xs">
                <MapPin className="h-3 w-3 text-[#16A34A]" />
                {activeFlavor.origin}
              </span>
            </div>

            {/* Ambient Cut-Fruit Corner Accents */}
            {!activeMedia.isPhoto && !activeMedia.isNutrition && activeFlavor.fruitPieces[0] && (
              <img
                src={activeFlavor.fruitPieces[0]}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-2 z-10 h-24 w-24 object-contain drop-shadow-lg sm:h-28 sm:w-28"
              />
            )}
            {!activeMedia.isPhoto && !activeMedia.isNutrition && activeFlavor.fruitPieces[3] && (
              <img
                src={activeFlavor.fruitPieces[3]}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-16 -right-3 z-10 h-20 w-20 -rotate-12 object-contain drop-shadow-md sm:h-24 sm:w-24"
              />
            )}

            {/* Main Media Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFlavor.id}-${activeMedia.id}`}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-full w-full items-center justify-center"
              >
                {activeMedia.isNutrition ? (
                  <NutritionLabel flavor={activeFlavor} />
                ) : activeMedia.isPhoto ? (
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.label}
                    className="h-full max-h-[380px] w-full max-w-[380px] rounded-[28px] object-cover shadow-xl ring-4 ring-white/80"
                  />
                ) : (
                  <motion.img
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    src={activeMedia.src}
                    alt={`${activeFlavor.name} — ${activeMedia.label}`}
                    className={`w-auto object-contain drop-shadow-[0_26px_32px_rgba(13,74,43,0.24)] ${
                      activeMedia.isPouch
                        ? 'max-h-[360px] sm:max-h-[420px]'
                        : 'max-h-[260px] sm:max-h-[300px]'
                    }`}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Thumbnail Strip */}
          <div className="mt-4 grid grid-cols-5 gap-2.5 sm:gap-3">
            {galleryItems.map((item, idx) => {
              const isSelected = idx === activeMediaIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMediaIdx(idx)}
                  aria-label={item.label}
                  className={`flex aspect-square items-center justify-center overflow-hidden rounded-[20px] p-2 transition cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-[#0D4A2B] shadow-md scale-[1.03]'
                      : 'bg-[#FAFBF6] ring-1 ring-[#0D4A2B]/10 opacity-80 hover:opacity-100'
                  }`}
                  style={
                    isSelected ? { backgroundColor: activeFlavor.theme.cardBg } : undefined
                  }
                >
                  {item.isNutrition ? (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-1 text-center">
                      <span className="font-display text-[9px] leading-tight font-black text-[#111827] uppercase sm:text-[10px]">
                        Nutrition
                      </span>
                      <span className="mt-0.5 h-[2px] w-7 bg-[#111827]" />
                      <span className="mt-0.5 text-[7px] font-bold text-[#374151] sm:text-[8px]">
                        Facts
                      </span>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.label}
                      className={`h-full w-full ${
                        item.isPhoto ? 'rounded-xl object-cover' : 'object-contain'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Product Details & Purchase Controls */}
        <div className="flex flex-col justify-between rounded-[34px] bg-white p-6 shadow-[0_18px_50px_-20px_rgba(13,74,43,0.12)] ring-1 ring-[#0D4A2B]/8 sm:rounded-[40px] sm:p-9 lg:col-span-6">
          <div>
            {/* Rating + 100% Veg Symbol + Category Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6D8] px-3 py-1 text-xs font-extrabold text-[#92400E]">
                  <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  <span>4.9</span>
                  <span className="font-semibold text-[#92400E]/75">(184 reviews)</span>
                </div>
                <span
                  title="100% Vegetarian"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF5E7] px-2.5 py-1 text-[11px] font-bold text-[#165B33]"
                >
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border border-[#16A34A] bg-white">
                    <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                  </span>
                  100% Veg
                </span>
              </div>
              <span className="rounded-full bg-[#EFF5E7] px-3 py-1 text-[11px] font-bold tracking-wide text-[#165B33] uppercase">
                {activeFlavor.crunchLevel}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeFlavor.id}`}
                initial={{ opacity: 0.15 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.15 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="mt-4 font-display text-3xl leading-tight font-black tracking-tight text-[#0D4A2B] sm:text-5xl">
                  {activeFlavor.name}
                </h1>
                <p className="mt-1.5 text-sm font-bold text-[#16A34A] sm:text-base">
                  {activeFlavor.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed font-medium text-[#436350] sm:text-base">
                  {activeFlavor.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Quick Price Display */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-4xl font-black text-[#0D4A2B]">
                ₹{totalPrice}
              </span>
              {totalCompareAt > totalPrice && (
                <span className="text-base font-semibold text-[#7D9988] line-through">
                  ₹{totalCompareAt}
                </span>
              )}
              {totalSavings > 0 && (
                <span className="rounded-full bg-[#E1F1D6] px-3 py-1 text-xs font-extrabold text-[#165B33]">
                  Save ₹{totalSavings}
                </span>
              )}
              <span className="text-xs font-semibold text-[#5C7866]">
                • {activeFlavor.weight} per pouch ({activeFlavor.calories})
              </span>
            </div>

            {/* Pack Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#0D4A2B]">
                <span>Choose pack size</span>
                <span className="text-[#16A34A]">Bundle & save more</span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                {PACK_OPTIONS.map((opt) => {
                  const active = packCount === opt.count;
                  const price = Math.round(
                    activeFlavor.price * opt.count * (1 - opt.discount)
                  );
                  return (
                    <button
                      key={opt.count}
                      onClick={() => setPackCount(opt.count)}
                      className={`relative flex flex-col items-start rounded-[20px] p-3 text-left transition cursor-pointer ${
                        active
                          ? 'bg-[#0D4A2B] text-white shadow-md'
                          : 'bg-[#FAFBF6] text-[#0D4A2B] ring-1 ring-[#0D4A2B]/12 hover:bg-[#EFF5E7]'
                      }`}
                    >
                      {opt.badge && (
                        <span
                          className={`mb-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase ${
                            active
                              ? 'bg-[#FACC15] text-[#0D4A2B]'
                              : 'bg-[#E1F1D6] text-[#165B33]'
                          }`}
                        >
                          {opt.badge}
                        </span>
                      )}
                      <span className="font-display text-sm font-extrabold">
                        {opt.label}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          active ? 'text-white/85' : 'text-[#5C7866]'
                        }`}
                      >
                        ₹{price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full bg-[#F4F6EE] p-1.5 ring-1 ring-[#0D4A2B]/8">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0D4A2B] shadow-2xs transition hover:bg-[#EFF5E7] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-7 text-center font-display text-base font-black text-[#0D4A2B]">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-2xs transition hover:bg-[#093820] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={handleAddActiveProduct}
                className="group flex flex-1 min-w-[200px] items-center justify-between gap-3 rounded-full bg-[#0D4A2B] py-3 pr-3 pl-6 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(13,74,43,0.4)] transition hover:bg-[#093820] active:scale-[0.98] cursor-pointer"
              >
                <span>Add to cart • ₹{totalPrice}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0D4A2B] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>

            {/* Secondary Build Combo CTA */}
            <button
              onClick={onNavigateBuildCombo}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#EFF5E7] py-3 text-xs font-extrabold text-[#0D4A2B] ring-1 ring-[#0D4A2B]/10 transition hover:bg-[#E1EED3] sm:text-sm cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#16A34A]" />
              Mix flavours in a custom box & save up to 25%
            </button>

            {/* Quick Purity Pills */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { icon: Leaf, text: '100% Real fruit' },
                { icon: CheckCircle2, text: '0g Added sugar' },
                { icon: Snowflake, text: 'Freeze-dried' },
                { icon: ShieldCheck, text: 'No added oil' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 rounded-2xl bg-[#FAFBF6] px-3 py-2.5 text-[11px] font-bold text-[#1B432C] ring-1 ring-[#0D4A2B]/8"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Swatch Switcher */}
          <div className="mt-6 border-t border-[#0D4A2B]/8 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-[#5C7866] uppercase tracking-wider">
                Switch flavour
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {flavors.map((item) => {
                  const isActive = item.id === activeFlavor.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSelectFlavor(item.id)}
                      title={item.name}
                      className={`flex h-10 w-10 items-center justify-center rounded-full p-1 transition cursor-pointer ${
                        isActive
                          ? 'bg-[#0D4A2B]/10 ring-2 ring-[#0D4A2B] scale-110'
                          : 'bg-[#FAFBF6] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.fruitPieces[0]}
                        alt={item.shortName}
                        className="h-7 w-7 object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Information Tabs Section */}
      <section className="mt-10 rounded-[34px] bg-[#EFF5E7] p-6 ring-1 ring-[#0D4A2B]/8 sm:rounded-[40px] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-black text-[#0D4A2B] sm:text-3xl">
            Everything inside {activeFlavor.shortName} Crunch
          </h2>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-white p-1.5 shadow-xs">
            {INFO_TABS.map((tab) => {
              const active = infoTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setInfoTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm cursor-pointer ${
                    active
                      ? 'bg-[#0D4A2B] text-white'
                      : 'text-[#133A23] hover:bg-[#EFF5E7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={infoTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-6"
          >
            {infoTab === 'nutrition' && (
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                {/* Official Nutrition Facts Label Card (PDF Specification) */}
                <div className="lg:col-span-5">
                  <NutritionLabel flavor={activeFlavor} />
                </div>

                {/* Stat Tiles + Spec Summary + Claims */}
                <div className="space-y-4 lg:col-span-7">
                  <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                    {activeFlavor.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-[24px] bg-white p-5 shadow-xs ring-1 ring-[#0D4A2B]/6"
                      >
                        <p className="font-display text-2xl font-black text-[#0D4A2B] sm:text-3xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#5C7866]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-[26px] bg-white p-5 shadow-xs ring-1 ring-[#0D4A2B]/6">
                    <h3 className="font-display text-sm font-extrabold text-[#0D4A2B]">
                      Product Specifications
                    </h3>
                    <dl className="mt-3 space-y-2.5 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4 border-b border-[#0D4A2B]/8 pb-2">
                        <dt className="font-semibold text-[#5C7866]">Ingredient</dt>
                        <dd className="text-right font-extrabold text-[#0D4A2B]">
                          {activeFlavor.ingredient}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#0D4A2B]/8 pb-2">
                        <dt className="font-semibold text-[#5C7866]">Category</dt>
                        <dd className="font-extrabold text-[#0D4A2B]">
                          {COMPANY_INFO.productType}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#0D4A2B]/8 pb-2">
                        <dt className="font-semibold text-[#5C7866]">Net Weight</dt>
                        <dd className="font-extrabold text-[#0D4A2B]">
                          {activeFlavor.weight} (₹{activeFlavor.price})
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-[#5C7866]">Energy</dt>
                        <dd className="font-extrabold text-[#0D4A2B]">
                          {activeFlavor.calories}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-[26px] bg-white p-5 shadow-xs ring-1 ring-[#0D4A2B]/6">
                    <h3 className="font-display text-sm font-extrabold text-[#0D4A2B]">
                      Key Highlight Claims
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {COMPANY_INFO.claims.map((claim) => (
                        <span
                          key={claim}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF5E7] px-3 py-1.5 text-[11px] font-bold text-[#165B33]"
                        >
                          <Check className="h-3 w-3 text-[#16A34A]" />
                          {claim}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {infoTab === 'ingredients' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                    {
                      step: '01',
                      title: 'Fresh & Selected Farm Fruits',
                      desc: activeFlavor.nutrition.a,
                      icon: Leaf,
                    },
                    {
                      step: '02',
                      title: 'Vacuum Freeze-Dried',
                      desc: 'Washed and sliced, then gently vacuum freeze-dried (only H₂O is removed). Not frozen, non-baked, non-fried.',
                      icon: Snowflake,
                    },
                    {
                      step: '03',
                      title: 'Packed to Perfection',
                      desc: 'Each fruit chip is fresh and crispy. Nothing Added. Nothing Hidden.',
                      icon: CheckCircle2,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.step}
                        className="rounded-[26px] bg-white p-6 shadow-xs ring-1 ring-[#0D4A2B]/6"
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E1F1D6] text-[#165B33]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-display text-xl font-black text-[#0D4A2B]/20">
                            {item.step}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-extrabold text-[#0D4A2B]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4C735B]">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-[26px] bg-white p-6 shadow-xs ring-1 ring-[#0D4A2B]/6">
                  <h3 className="font-display text-sm font-extrabold text-[#0D4A2B]">
                    Suggestions to Use
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COMPANY_INFO.suggestionsToUse.map((use) => (
                      <span
                        key={use}
                        className="rounded-full bg-[#FEF6D8] px-3.5 py-1.5 text-xs font-extrabold text-[#92400E]"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {infoTab === 'shipping' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                    {
                      icon: Package,
                      title: 'Storage Tips',
                      desc: COMPANY_INFO.storageTips,
                    },
                    {
                      icon: AlertTriangle,
                      title: 'Important Warning',
                      desc: COMPANY_INFO.warning,
                    },
                    {
                      icon: Truck,
                      title: 'Express Shipping',
                      desc: 'Free delivery automatically unlocked above ₹699. Customer care: ' + COMPANY_INFO.customerCare.email,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-[26px] bg-white p-6 shadow-xs ring-1 ring-[#0D4A2B]/6"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E1F1D6] text-[#165B33]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-4 font-display text-lg font-extrabold text-[#0D4A2B]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4C735B]">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-[26px] bg-white p-5 shadow-xs ring-1 ring-[#0D4A2B]/6">
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5C7866] uppercase">
                      Marketed By
                    </p>
                    <p className="mt-1 font-display text-sm font-black text-[#0D4A2B]">
                      {COMPANY_INFO.marketedBy.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4C735B]">
                      {COMPANY_INFO.marketedBy.address}
                    </p>
                    <p className="mt-2 text-xs font-extrabold text-[#165B33]">
                      FSSAI Lic No: {COMPANY_INFO.marketedBy.fssai}
                    </p>
                  </div>

                  <div className="rounded-[26px] bg-white p-5 shadow-xs ring-1 ring-[#0D4A2B]/6">
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5C7866] uppercase">
                      Manufactured By
                    </p>
                    <p className="mt-1 font-display text-sm font-black text-[#0D4A2B]">
                      {COMPANY_INFO.manufacturedBy.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4C735B]">
                      {COMPANY_INFO.manufacturedBy.address}
                    </p>
                    <p className="mt-2 text-xs font-extrabold text-[#165B33]">
                      FSSAI Lic No: {COMPANY_INFO.manufacturedBy.fssai}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Full Shop All Products Catalog */}
      <section id="product-catalog" className="mt-16">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
              Frost Farms Collection
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0D4A2B] sm:text-4xl">
              Explore all 6 crunch flavours
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto">
            {/* Search Input */}
            <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-full bg-[#FAFBF6] px-4 py-2 ring-1 ring-[#0D4A2B]/12 sm:flex-initial">
              <Search className="h-4 w-4 text-[#5C7866]" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Filter flavours..."
                className="w-full bg-transparent text-xs font-semibold text-[#0D4A2B] placeholder:text-[#7D9988] focus:outline-none sm:text-sm"
              />
            </div>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0D4A2B] ring-1 ring-[#0D4A2B]/12 focus:outline-none sm:text-sm cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'All flavours' },
            { id: 'bestsellers', label: 'Bestsellers' },
            { id: 'tropical', label: 'Tropical' },
            { id: 'tangy', label: 'Tangy' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#0D4A2B] text-white shadow-xs'
                    : 'bg-white text-[#1E3F2B] ring-1 ring-[#0D4A2B]/10 hover:bg-[#F2F6EC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCatalog.map((flavor, idx) => {
            const isViewing = flavor.id === activeFlavor.id;
            return (
              <motion.article
                key={flavor.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`group flex flex-col justify-between rounded-[28px] bg-white p-3.5 shadow-[0_12px_34px_-16px_rgba(13,74,43,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_-16px_rgba(13,74,43,0.18)] ${
                  isViewing
                    ? 'ring-2 ring-[#0D4A2B]'
                    : 'ring-1 ring-[#0D4A2B]/8'
                }`}
              >
                <div
                  onClick={() => handleSelectAndScrollTop(flavor.id)}
                  className="relative flex h-64 cursor-pointer items-center justify-center overflow-hidden rounded-[22px] p-4"
                  style={{ backgroundColor: flavor.theme.cardBg }}
                >
                  <span className="absolute top-3 left-3 z-20 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold tracking-wide text-[#0D4A2B] shadow-2xs">
                    {isViewing ? 'Viewing now' : flavor.offerTag}
                  </span>

                  {flavor.fruitPieces[0] && (
                    <img
                      src={flavor.fruitPieces[0]}
                      alt=""
                      className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-20 w-20 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    />
                  )}
                  {flavor.fruitPieces[1] && (
                    <img
                      src={flavor.fruitPieces[1]}
                      alt=""
                      className="pointer-events-none absolute top-5 right-3 z-10 h-16 w-16 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    />
                  )}

                  <img
                    src={flavor.pouchImage}
                    alt={flavor.name}
                    className="relative z-10 h-48 w-auto object-contain drop-shadow-[0_14px_18px_rgba(13,74,43,0.18)] transition-transform duration-500 group-hover:scale-106"
                  />
                </div>

                <div className="flex items-end justify-between px-2 pt-4 pb-1">
                  <div>
                    <button
                      onClick={() => handleSelectAndScrollTop(flavor.id)}
                      className="text-left font-display text-lg font-extrabold text-[#0D4A2B] hover:text-[#16A34A] cursor-pointer"
                    >
                      {flavor.name}
                    </button>
                    <p className="text-xs font-medium text-[#5C7866]">
                      {flavor.shortDesc} • {flavor.weight}
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-lg font-black text-[#0D4A2B]">
                        ₹{flavor.price}
                      </span>
                      <span className="text-xs font-semibold text-[#7D9988] line-through">
                        ₹{flavor.originalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSelectAndScrollTop(flavor.id)}
                      className="rounded-full bg-[#EFF5E7] px-3 py-2 text-[11px] font-extrabold text-[#0D4A2B] transition hover:bg-[#E1EED3] cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onAddToCart({ ...flavor, qty: 1 })}
                      aria-label={`Add ${flavor.name} to cart`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-sm transition hover:scale-105 hover:bg-[#093820] active:scale-95 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {filteredCatalog.length === 0 && (
          <div className="mt-6 rounded-[28px] bg-[#FAFBF6] p-10 text-center ring-1 ring-[#0D4A2B]/8">
            <p className="font-display text-lg font-extrabold text-[#0D4A2B]">
              No matching flavours found
            </p>
            <button
              onClick={() => {
                setCatalogSearch('');
                setFilter('all');
              }}
              className="mt-3 rounded-full bg-[#0D4A2B] px-5 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Customer Reviews Strip */}
      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
              Verified Reviews
            </span>
            <h2 className="mt-1 font-display text-3xl font-black text-[#0D4A2B]">
              Loved across India
            </h2>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredReviews.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-[28px] bg-white p-6 shadow-[0_12px_34px_-14px_rgba(19,58,35,0.1)] ring-1 ring-[#165B33]/8"
            >
              <div>
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed font-medium text-[#274633]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-[#165B33]/8 pt-4">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full font-display text-xs font-black text-[#133A23]"
                  style={{ backgroundColor: item.bg }}
                >
                  {item.initials}
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#133A23]">{item.name}</p>
                  <p className="text-xs text-[#4C735B]">
                    {item.city} • {item.flavor}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Combo Builder Callout */}
      <section className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[34px] bg-gradient-to-r from-[#FDE2EB] via-[#FFEBF2] to-[#FFF2F6] p-7 ring-1 ring-[#FBCFE8]/70 sm:rounded-[40px] sm:p-10">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0D4A2B]">
            <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
            Save up to 25%
          </span>
          <h2 className="mt-3 font-display text-2xl font-black text-[#0D4A2B] sm:text-3xl">
            Want a mix of your favourite flavours?
          </h2>
          <p className="mt-1 text-sm font-medium text-[#475F50]">
            Craft a custom 4-pack (18% off) or 6-pack (25% off) box in seconds.
          </p>
        </div>

        <button
          onClick={onNavigateBuildCombo}
          className="group inline-flex items-center gap-3 rounded-full bg-[#0D4A2B] py-3 pr-3 pl-6 text-sm font-bold text-white shadow-md transition hover:bg-[#093820] cursor-pointer"
        >
          Make your own combo
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] text-[#0D4A2B] transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </section>
    </motion.div>
  );
}
