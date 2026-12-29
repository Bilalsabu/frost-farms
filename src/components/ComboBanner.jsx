import { motion } from 'framer-motion';
import { ArrowRight, Plus, Sparkles, SlidersHorizontal, Check } from 'lucide-react';
import { COMBO_PACKS } from '../data/products';

export default function ComboBanner({
  flavors,
  onNavigateCombos,
  onNavigateBuildCombo,
  onAddComboToCart,
}) {
  const previewFlavors = flavors.slice(0, 4);
  const flavorMap = Object.fromEntries(flavors.map((f) => [f.id, f]));

  return (
    <section className="mx-auto mt-10 max-w-[1440px] px-4 sm:mt-20 sm:px-10 lg:px-14">
      {/* Top Blush Combo Highlight Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#FDE2EB] via-[#FFEBF2] to-[#FFF2F6] p-5 shadow-[0_20px_50px_-20px_rgba(190,18,60,0.12)] ring-1 ring-[#FBCFE8]/70 sm:rounded-[40px] sm:p-12"
      >
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-[#0D4A2B] shadow-2xs sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <Sparkles className="h-3 w-3 text-[#E11D48] sm:h-3.5 sm:w-3.5" />
              Combo packs
            </span>

            <h2 className="mt-3 font-display text-2xl leading-[1.06] font-black tracking-tight text-[#0D4A2B] sm:mt-4 sm:text-4xl lg:text-[42px]">
              Mix your favourites,
              <span className="block">save up to 25%.</span>
            </h2>

            <p className="mt-2 hidden max-w-md text-sm leading-relaxed font-medium text-[#475F50] sm:mt-3.5 sm:block sm:text-base">
              Pick a curated value box right below, or head to our combo studio to craft your own custom bundle!
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
              <button
                onClick={onNavigateBuildCombo}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0D4A2B] py-2 pr-2 pl-4 text-xs font-bold text-white shadow-md transition hover:bg-[#093820] sm:gap-3 sm:py-2.5 sm:pr-2.5 sm:pl-5 sm:text-sm cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#FACC15]" />
                Make your own combo
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0D4A2B] transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7">
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
              </button>

              <button
                onClick={onNavigateCombos}
                className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[11px] font-extrabold text-[#0D4A2B] ring-1 ring-[#0D4A2B]/12 transition hover:bg-white sm:px-5 sm:py-3 sm:text-sm cursor-pointer"
              >
                View all offers
              </button>
            </div>
          </div>

          {/* Right Fanned Real Cutout Pouches + Realistic Cut Fruit Pieces + 20% Badge */}
          <div
            onClick={onNavigateCombos}
            className="relative flex cursor-pointer items-center justify-center lg:col-span-7"
          >
            <div className="absolute -top-1 right-2 z-20 flex h-12 w-12 flex-col items-center justify-center rounded-full bg-[#F59E0B] text-center text-[#0D4A2B] shadow-lg sm:-top-2 sm:right-6 sm:h-16 sm:w-16">
              <span className="font-display text-xs leading-none font-black sm:text-base">25%</span>
              <span className="text-[7px] font-extrabold uppercase sm:text-[9px]">MAX OFF</span>
            </div>

            <div className="relative flex items-end justify-center pt-2 pb-1 sm:pt-4 sm:pb-2">
              {previewFlavors.map((flavor, idx) => (
                <motion.div
                  key={flavor.id}
                  whileHover={{ y: -12 }}
                  className={`relative -mx-2 sm:-mx-4 transition-transform duration-300 ${
                    idx === 0
                      ? '-rotate-8 translate-y-2 z-10'
                      : idx === 1
                      ? '-rotate-3 -translate-y-1 z-20'
                      : idx === 2
                      ? 'rotate-3 -translate-y-1 z-20'
                      : 'rotate-8 translate-y-2 z-10'
                  }`}
                >
                  <img
                    src={flavor.pouchImage}
                    alt={flavor.name}
                    className="h-24 w-auto object-contain drop-shadow-[0_18px_22px_rgba(13,74,43,0.18)] sm:h-48"
                  />
                </motion.div>
              ))}

              <img
                src="/images/fruits/banana-1.png"
                alt=""
                className="pointer-events-none absolute -bottom-2 left-2 z-30 h-9 w-9 object-contain drop-shadow-md sm:-bottom-3 sm:left-4 sm:h-16 sm:w-16"
              />
              <img
                src="/images/fruits/mango-2.png"
                alt=""
                className="pointer-events-none absolute -bottom-2 right-2 z-30 h-9 w-9 object-contain drop-shadow-md sm:-bottom-3 sm:right-6 sm:h-16 sm:w-16"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Curated Combo Packages Directly on Home Screen */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
        {COMBO_PACKS.map((combo, idx) => {
          const uniqueItems = [...new Set(combo.items)];
          return (
            <motion.article
              key={combo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-[20px] bg-white p-2.5 shadow-[0_12px_34px_-16px_rgba(13,74,43,0.12)] ring-1 ring-[#0D4A2B]/8 transition hover:-translate-y-1 sm:rounded-[28px] sm:p-4"
            >
              <div>
                <div
                  className="relative flex h-28 items-center justify-center overflow-hidden rounded-[15px] p-2 sm:h-44 sm:rounded-[22px] sm:p-3"
                  style={{ backgroundColor: combo.accentBg }}
                >
                  <span className="absolute top-2 left-2 z-20 rounded-full bg-white/95 px-2 py-0.5 text-[8px] font-extrabold text-[#0D4A2B] shadow-2xs sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                    {combo.badge.split('•')[1]?.trim() || combo.badge}
                  </span>

                  <div className="mt-3 flex items-end justify-center sm:mt-4">
                    {uniqueItems.slice(0, 4).map((itemId, pIdx) => {
                      const fl = flavorMap[itemId];
                      if (!fl) return null;
                      return (
                        <img
                          key={itemId}
                          src={fl.pouchImage}
                          alt={fl.name}
                          className={`-mx-2 h-16 w-auto object-contain drop-shadow-md sm:-mx-2.5 sm:h-28 ${
                            pIdx % 2 === 0 ? '-rotate-4' : 'rotate-4'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <h3 className="mt-2.5 font-display text-xs font-extrabold text-[#0D4A2B] sm:mt-4 sm:text-lg">
                  {combo.name}
                </h3>
                <p className="mt-1 hidden line-clamp-2 text-xs font-medium text-[#5C7866] sm:block">
                  {combo.subtitle}
                </p>

                <ul className="mt-3 hidden space-y-1 sm:block">
                  {combo.perks.slice(0, 2).map((perk) => (
                    <li key={perk} className="flex items-center gap-1.5 text-[11px] font-bold text-[#2E4F3B]">
                      <Check className="h-3 w-3 text-[#16A34A]" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-[#F2EFE7] pt-2 sm:mt-4 sm:pt-3">
                <div>
                  <span className="block text-[9px] font-semibold text-[#7D9988] line-through sm:text-[11px]">
                    ₹{combo.originalPrice}
                  </span>
                  <span className="font-display text-sm font-black text-[#0D4A2B] sm:text-xl">
                    ₹{combo.price}
                  </span>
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
                  className="inline-flex items-center gap-1 rounded-full bg-[#0D4A2B] px-2.5 py-1.5 text-[10px] font-bold text-white shadow-xs transition hover:bg-[#093820] active:scale-95 sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs cursor-pointer"
                >
                  <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span className="sm:hidden">Add</span>
                  <span className="hidden sm:inline">Add Combo</span>
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Dedicated Bottom CTA Bar to Redirect to Combo Page to Make Own Combos */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-[#EFF5E7] px-4 py-3.5 ring-1 ring-[#0D4A2B]/10 sm:mt-6 sm:gap-4 sm:rounded-[26px] sm:px-6 sm:py-4">
        <div>
          <p className="font-display text-sm font-extrabold text-[#0D4A2B] sm:text-lg">
            Want to pick your exact flavours?
          </p>
          <p className="hidden text-xs font-medium text-[#436350] sm:block sm:text-sm">
            Build a custom 4-pack (18% off) or 6-pack (25% off) on our Combo Builder page.
          </p>
        </div>

        <button
          onClick={onNavigateBuildCombo}
          className="group inline-flex items-center gap-2 rounded-full bg-[#0D4A2B] py-2 pr-2 pl-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#093820] sm:gap-3 sm:py-2.5 sm:pr-2.5 sm:pl-5 sm:text-sm cursor-pointer"
        >
          Make your own combo
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-[#0D4A2B] transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
