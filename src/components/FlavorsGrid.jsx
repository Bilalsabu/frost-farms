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
    <section id="all-products" className="mx-auto mt-16 max-w-[1440px] px-5 sm:mt-20 sm:px-10 lg:px-14">
      {/* Header Row matching reference */}
      <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-black tracking-tight text-[#0D4A2B] sm:text-4xl">
            Pick your crunch
          </h2>
          <p className="mt-2 max-w-md text-sm font-medium text-[#526E5B]">
            Naturally sweet, light, and satisfyingly crisp. Choose one — or try them all.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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
      </div>

      {/* 3-Column x 2-Row Product Cards Grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayedFlavors.map((flavor, idx) => (
          <motion.article
            key={flavor.id}
            layout
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group flex flex-col justify-between rounded-[28px] bg-white p-3.5 shadow-[0_12px_34px_-16px_rgba(13,74,43,0.12)] ring-1 ring-[#0D4A2B]/8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_-16px_rgba(13,74,43,0.18)]"
          >
            {/* Pastel Rounded Product Visual Area */}
            <div
              onClick={() => onInspectFlavor(flavor.id)}
              className="relative flex h-64 cursor-pointer items-center justify-center overflow-hidden rounded-[22px] p-4"
              style={{ backgroundColor: flavor.theme.cardBg }}
            >
              <span className="absolute top-3 left-3 z-20 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold tracking-wide text-[#0D4A2B] shadow-2xs">
                {flavor.offerTag}
              </span>

              {/* Realistic Cut Fruit Pieces tucked naturally around pouch */}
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

              {/* Real Stand-Up Package Image */}
              <img
                src={flavor.pouchImage}
                alt={flavor.name}
                className="relative z-10 h-48 w-auto object-contain drop-shadow-[0_14px_18px_rgba(13,74,43,0.18)] transition-transform duration-500 group-hover:scale-106"
              />
            </div>

            {/* Card Footer */}
            <div className="flex items-end justify-between gap-2 px-2 pt-4 pb-1">
              <div>
                <button
                  onClick={() => (onViewProduct ? onViewProduct(flavor.id) : onInspectFlavor(flavor.id))}
                  className="text-left font-display text-lg font-extrabold text-[#0D4A2B] transition hover:text-[#16A34A] cursor-pointer"
                >
                  {flavor.name}
                </button>
                <p className="text-xs font-medium text-[#5C7866]">
                  {flavor.shortDesc}
                </p>
                <p className="mt-2 font-display text-lg font-black text-[#0D4A2B]">
                  ₹{flavor.price}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {onViewProduct && (
                  <button
                    onClick={() => onViewProduct(flavor.id)}
                    className="rounded-full bg-[#EFF5E7] px-3 py-2 text-[11px] font-extrabold text-[#0D4A2B] transition hover:bg-[#E1EED3] cursor-pointer"
                  >
                    View
                  </button>
                )}
                <button
                  onClick={() => onAddToCart(flavor)}
                  aria-label={`Add ${flavor.name} to cart`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-sm transition hover:scale-105 hover:bg-[#093820] active:scale-95 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
