import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Gift,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
} from 'lucide-react';
import { COMBO_PACKS, SPECIAL_OFFERS } from '../data/products';

export default function ComboOffersPage({
  flavors,
  cartCount,
  initialFocus = 'combos',
  onBackHome,
  onNavigateProducts,
  onOpenCart,
  onAddComboToCart,
  onApplyPromo,
}) {
  const [boxSize, setBoxSize] = useState(4);
  const [customCounts, setCustomCounts] = useState({
    mango: 1,
    banana: 1,
    jackfruit: 1,
    jamun: 1,
    chikoo: 0,
    allmix: 0,
  });
  const [copiedCode, setCopiedCode] = useState('');

  const flavorMap = Object.fromEntries(flavors.map((f) => [f.id, f]));

  const totalSelected = Object.values(customCounts).reduce((a, b) => a + b, 0);
  const rawTotal = Object.entries(customCounts).reduce(
    (sum, [id, qty]) => sum + (flavorMap[id]?.price || 0) * qty,
    0
  );
  const discountRate = boxSize === 6 ? 0.25 : 0.18;
  const discountedTotal = Math.round(rawTotal * (1 - discountRate));
  const customSavings = rawTotal - discountedTotal;

  const updateCustomCount = (id, delta) => {
    setCustomCounts((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next < 0) return prev;
      if (delta > 0 && totalSelected >= boxSize) return prev;
      return { ...prev, [id]: next };
    });
  };

  const handleBoxSizeChange = (newSize) => {
    setBoxSize(newSize);
    if (newSize === 4 && totalSelected > 4) {
      setCustomCounts({
        mango: 1,
        banana: 1,
        jackfruit: 1,
        jamun: 1,
        chikoo: 0,
        allmix: 0,
      });
    } else if (newSize === 6 && totalSelected < 6) {
      setCustomCounts({
        mango: 1,
        banana: 1,
        jackfruit: 1,
        jamun: 1,
        chikoo: 1,
        allmix: 1,
      });
    }
  };

  const handleAddCustomBox = () => {
    if (totalSelected !== boxSize) return;
    const summary = Object.entries(customCounts)
      .filter(([, q]) => q > 0)
      .map(([id, q]) => `${q}x ${flavorMap[id].shortName}`)
      .join(', ');

    onAddComboToCart({
      id: `custom-${boxSize}-${Date.now()}`,
      name: `Custom ${boxSize}-Flavour Combo (${summary})`,
      price: discountedTotal,
      originalPrice: rawTotal,
      pouchImage: '/images/cutouts/pouch-mango.png',
      weight: `${boxSize} Pouches`,
    });
  };

  const handleCopyAndApply = (code) => {
    setCopiedCode(code);
    onApplyPromo(code);
    setTimeout(() => setCopiedCode(''), 2200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-[1380px] px-3 pt-4 pb-12 sm:px-6 sm:pt-6"
    >
      {/* Top Floating Nav */}
      <header className="sticky top-3 z-30 flex flex-wrap items-center justify-between gap-3 rounded-full bg-white/90 px-4 py-2.5 shadow-[0_12px_34px_-12px_rgba(19,58,35,0.16)] ring-1 ring-[#165B33]/10 backdrop-blur-lg sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full bg-[#EFF5E7] px-4 py-2 text-xs font-bold text-[#133A23] transition hover:bg-[#E1EED3] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#165B33] text-white">
              <Leaf className="h-3.5 w-3.5" />
            </span>
            <span className="font-display text-base font-extrabold text-[#133A23]">
              frost farms.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onNavigateProducts && (
            <button
              onClick={onNavigateProducts}
              className="rounded-full px-3.5 py-2 text-xs font-bold text-[#133A23] transition hover:bg-[#EFF5E7] sm:text-sm cursor-pointer"
            >
              All Products
            </button>
          )}
          <a
            href="#curated-combos"
            className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              initialFocus === 'combos'
                ? 'bg-[#165B33] text-white'
                : 'text-[#133A23] hover:bg-[#EFF5E7]'
            }`}
          >
            Combo Packs
          </a>
          <a
            href="#custom-box"
            className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              initialFocus === 'custom'
                ? 'bg-[#165B33] text-white'
                : 'text-[#133A23] hover:bg-[#EFF5E7]'
            }`}
          >
            Build Your Box
          </a>
          <a
            href="#active-offers"
            className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              initialFocus === 'offers'
                ? 'bg-[#FEF3C7] text-[#133A23]'
                : 'text-[#133A23] hover:bg-[#FEF3C7]'
            }`}
          >
            Offers
          </a>
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 rounded-full bg-[#133A23] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#165B33] sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{cartCount}</span>
          </button>
        </div>
      </header>

      {/* Page Hero */}
      <section className="mt-6 overflow-hidden rounded-[34px] bg-gradient-to-br from-[#FFF3C4] via-[#FFE5EC] to-[#E8FAC8] p-7 shadow-sm ring-1 ring-[#165B33]/10 sm:rounded-[42px] sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#165B33] uppercase">
          <Gift className="h-3.5 w-3.5 text-[#D97706]" />
          Combo Offers & Value Bundles
        </span>
        <h1 className="mt-4 font-display text-4xl leading-tight font-black tracking-tight text-[#133A23] sm:text-5xl">
          Mix, Crunch & Save Up To 25%.
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-medium text-[#355541] sm:text-base">
          Stock up for school lunches, movie nights, and family getaways. Choose from our chef-curated combos below or build your own custom 4-pack or 6-pack box.
        </p>
      </section>

      {/* Curated Combo Packs */}
      <section id="curated-combos" className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
              Ready-to-Ship Bundles
            </span>
            <h2 className="mt-1 font-display text-3xl font-black text-[#133A23]">
              Curated Combo Offers
            </h2>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMBO_PACKS.map((combo, idx) => (
            <motion.div
              key={combo.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-[32px] bg-white p-6 shadow-[0_16px_44px_-16px_rgba(19,58,35,0.12)] ring-1 ring-[#165B33]/10 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#165B33] px-3.5 py-1 text-[11px] font-extrabold tracking-wide text-white">
                    {combo.badge}
                  </span>
                  <span className="rounded-full bg-[#FEF6D8] px-3 py-1 text-xs font-extrabold text-[#92400E]">
                    Save ₹{combo.savings}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-black text-[#133A23]">
                  {combo.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#4C735B]">{combo.subtitle}</p>

                {/* Included Pouches Strip */}
                <div
                  className="mt-5 flex flex-wrap items-center gap-2.5 rounded-[24px] p-3.5"
                  style={{ background: combo.accentBg }}
                >
                  {combo.items.map((itemId) => {
                    const fl = flavorMap[itemId];
                    if (!fl) return null;
                    return (
                      <div
                        key={itemId}
                        className="flex items-center gap-2 rounded-2xl bg-white/90 py-1.5 pr-3 pl-1.5 shadow-xs"
                      >
                        <img
                          src={fl.pouchImage}
                          alt={fl.name}
                          className="h-10 w-10 rounded-xl object-cover"
                        />
                        <span className="text-xs font-extrabold text-[#133A23]">
                          {fl.shortName}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {combo.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#355541]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#165B33]" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#165B33]/10 pt-5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-black text-[#133A23]">
                      ₹{combo.price}
                    </span>
                    <span className="text-sm font-semibold text-[#7D9988] line-through">
                      ₹{combo.originalPrice}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#165B33]">
                    {combo.items.length} Full-Size Pouches Included
                  </p>
                </div>

                <button
                  onClick={() =>
                    onAddComboToCart({
                      id: combo.id,
                      name: combo.name,
                      price: combo.price,
                      originalPrice: combo.originalPrice,
                      pouchImage: flavorMap[combo.items[0]]?.pouchImage || '/images/cutouts/pouch-mango.png',
                      weight: `${combo.items.length} Pouches`,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#165B33] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#114627] active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4" />
                  Add Combo Pack
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Build Your Own Combo Box */}
      <section
        id="custom-box"
        className="mt-14 rounded-[34px] bg-[#EFF5E7] p-6 ring-1 ring-[#165B33]/10 sm:rounded-[42px] sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
              Customise Your Box
            </span>
            <h2 className="mt-1 font-display text-3xl font-black text-[#133A23]">
              Build Your Own Fruit Crunch Box
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-xs">
            <button
              onClick={() => handleBoxSizeChange(4)}
              className={`rounded-full px-5 py-2 text-xs font-extrabold transition sm:text-sm ${
                boxSize === 4
                  ? 'bg-[#165B33] text-white'
                  : 'text-[#133A23] hover:bg-[#EFF5E7]'
              }`}
            >
              4-Pack (18% OFF)
            </button>
            <button
              onClick={() => handleBoxSizeChange(6)}
              className={`rounded-full px-5 py-2 text-xs font-extrabold transition sm:text-sm ${
                boxSize === 6
                  ? 'bg-[#165B33] text-white'
                  : 'text-[#133A23] hover:bg-[#EFF5E7]'
              }`}
            >
              6-Pack (25% OFF)
            </button>
          </div>
        </div>

        {/* Flavor Picker Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flavors.map((flavor) => {
            const count = customCounts[flavor.id] || 0;
            return (
              <div
                key={flavor.id}
                className="flex items-center justify-between gap-3 rounded-[24px] bg-white p-3.5 shadow-xs ring-1 ring-[#165B33]/8"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl p-1"
                    style={{ backgroundColor: flavor.theme.cardBg }}
                  >
                    <img
                      src={flavor.pouchImage}
                      alt={flavor.name}
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#133A23]">
                      {flavor.name}
                    </p>
                    <p className="text-xs font-semibold text-[#4C735B]">
                      ₹{flavor.price} • {flavor.weight}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-[#F4F6EE] p-1">
                  <button
                    onClick={() => updateCustomCount(flavor.id, -1)}
                    disabled={count === 0}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#133A23] shadow-xs transition disabled:opacity-40"
                    aria-label={`Remove one ${flavor.name}`}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-black text-[#133A23]">
                    {count}
                  </span>
                  <button
                    onClick={() => updateCustomCount(flavor.id, 1)}
                    disabled={totalSelected >= boxSize}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#165B33] text-white shadow-xs transition disabled:opacity-40"
                    aria-label={`Add one ${flavor.name}`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary & Progress Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[26px] bg-white p-5 shadow-sm">
          <div className="flex-1 min-w-[220px]">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#133A23]">
              <span>
                Box Progress: {totalSelected} / {boxSize} Pouches Selected
              </span>
              <span className="text-[#165B33]">
                {totalSelected === boxSize
                  ? `Unlocked ${Math.round(discountRate * 100)}% Bundle Discount!`
                  : `Add ${boxSize - totalSelected} more`}
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E5F2DD]">
              <div
                className="h-full rounded-full bg-[#165B33] transition-all duration-300"
                style={{ width: `${(totalSelected / boxSize) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-black text-[#133A23]">
                  ₹{discountedTotal}
                </span>
                {rawTotal > 0 && (
                  <span className="text-xs font-semibold text-[#7D9988] line-through">
                    ₹{rawTotal}
                  </span>
                )}
              </div>
              {customSavings > 0 && (
                <p className="text-[11px] font-extrabold text-[#165B33]">
                  You save ₹{customSavings}
                </p>
              )}
            </div>

            <button
              onClick={handleAddCustomBox}
              disabled={totalSelected !== boxSize}
              className="inline-flex items-center gap-2 rounded-full bg-[#165B33] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#114627] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Sparkles className="h-4 w-4" />
              Add Custom {boxSize}-Pack
            </button>
          </div>
        </div>
      </section>

      {/* Active Special Offers & Promo Codes */}
      <section id="active-offers" className="mt-14">
        <span className="text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
          Special Storefront Deals
        </span>
        <h2 className="mt-1 font-display text-3xl font-black text-[#133A23]">
          Exclusive Frost Farms Offers
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.code}
              className="flex flex-col justify-between rounded-[28px] p-6 ring-1 ring-[#165B33]/10"
              style={{ backgroundColor: offer.color }}
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#133A23] uppercase">
                  <Tag className="h-3 w-3 text-[#165B33]" />
                  {offer.badge}
                </span>
                <h3 className="mt-3 font-display text-xl font-black text-[#133A23]">
                  {offer.title}
                </h3>
                <p className="mt-2 text-sm text-[#355541]">{offer.desc}</p>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-2.5">
                <span className="font-mono text-sm font-black tracking-wider text-[#133A23]">
                  {offer.code}
                </span>
                <button
                  onClick={() => handleCopyAndApply(offer.code)}
                  className="rounded-full bg-[#165B33] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#114627]"
                >
                  {copiedCode === offer.code ? 'Applied!' : 'Apply Code'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
