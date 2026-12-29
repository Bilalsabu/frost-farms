import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function FlavorsGrid({
  flavors,
  onAddToCart,
  onInspectFlavor,
  onViewProduct,
}) {
  const [filter, setFilter] = useState('all');

  const displayedFlavors = flavors.filter((f) => {
    if (filter === 'all') return true;
    if (filter === 'bestsellers') return f.bestseller;
    return f.category === filter;
  });

  return (
    <section id="all-products" className="mx-auto mt-10 max-w-[1440px] px-4 sm:mt-20 sm:px-10 lg:px-14">
      {/* Header Row matching reference */}
      <div className="flex flex-col items-start justify-between gap-3 sm:gap-5 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-2xl font-black tracking-tight text-[#0D4A2B] sm:text-4xl">
            Pick your crunch
          </h2>
          <p className="mt-1 max-w-md text-xs font-medium text-[#526E5B] sm:mt-2 sm:text-sm">
            Naturally sweet, light, and crisp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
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
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition sm:px-4 sm:py-2 sm:text-xs cursor-pointer ${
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
      </div>

      {/* Product Cards Grid: compact 2-col on mobile, unchanged 3-col on desktop */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {displayedFlavors.map((flavor, idx) => (
          <motion.article
            key={flavor.id}
            layout
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group flex flex-col justify-between rounded-[20px] bg-white p-2 shadow-[0_12px_34px_-16px_rgba(13,74,43,0.12)] ring-1 ring-[#0D4A2B]/8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_-16px_rgba(13,74,43,0.18)] sm:rounded-[28px] sm:p-3.5"
          >
            {/* Pastel Rounded Product Visual Area */}
            <div
              onClick={() => onInspectFlavor(flavor.id)}
              className="relative flex h-36 cursor-pointer items-center justify-center overflow-hidden rounded-[15px] p-2 sm:h-64 sm:rounded-[22px] sm:p-4"
              style={{ backgroundColor: flavor.theme.cardBg }}
            >
              <span className="absolute top-2 left-2 z-20 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#0D4A2B] shadow-2xs sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[10px]">
                {flavor.offerTag}
              </span>

              {/* Realistic Cut Fruit Pieces tucked naturally around pouch */}
              {flavor.fruitPieces[0] && (
                <img
                  src={flavor.fruitPieces[0]}
                  alt=""
                  className="pointer-events-none absolute -bottom-1 -left-1 z-10 h-11 w-11 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:-bottom-2 sm:-left-2 sm:h-20 sm:w-20"
                />
              )}
              {flavor.fruitPieces[1] && (
                <img
                  src={flavor.fruitPieces[1]}
                  alt=""
                  className="pointer-events-none absolute top-3 right-1.5 z-10 h-9 w-9 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 sm:top-5 sm:right-3 sm:h-16 sm:w-16"
                />
              )}

              {/* Real Stand-Up Package Image */}
              <img
                src={flavor.pouchImage}
                alt={flavor.name}
                className="relative z-10 h-28 w-auto object-contain drop-shadow-[0_14px_18px_rgba(13,74,43,0.18)] transition-transform duration-500 group-hover:scale-106 sm:h-48"
              />
            </div>

            {/* Card Footer */}
            <div className="flex items-end justify-between gap-1.5 px-1 pt-2.5 pb-1 sm:gap-2 sm:px-2 sm:pt-4">
              <div className="min-w-0">
                <button
                  onClick={() => (onViewProduct ? onViewProduct(flavor.id) : onInspectFlavor(flavor.id))}
                  className="block truncate text-left font-display text-xs font-extrabold text-[#0D4A2B] transition hover:text-[#16A34A] sm:text-lg cursor-pointer"
                >
                  {flavor.name}
                </button>
                <p className="hidden text-xs font-medium text-[#5C7866] sm:block">
                  {flavor.shortDesc}
                </p>
                <p className="mt-1 font-display text-sm font-black text-[#0D4A2B] sm:mt-2 sm:text-lg">
                  ₹{flavor.price}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {onViewProduct && (
                  <button
                    onClick={() => onViewProduct(flavor.id)}
                    className="hidden rounded-full bg-[#EFF5E7] px-3 py-2 text-[11px] font-extrabold text-[#0D4A2B] transition hover:bg-[#E1EED3] sm:inline-block cursor-pointer"
                  >
                    View
                  </button>
                )}
                <button
                  onClick={() => onAddToCart(flavor)}
                  aria-label={`Add ${flavor.name} to cart`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-sm transition hover:scale-105 hover:bg-[#093820] active:scale-95 sm:h-10 sm:w-10 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
