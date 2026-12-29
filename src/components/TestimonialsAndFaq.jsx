import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Star } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/products';

export default function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="mx-auto mt-10 max-w-[1440px] px-4 sm:mt-20 sm:px-10 lg:px-14">
      {/* Loved by Our Customers */}
      <div className="grid grid-cols-1 items-start gap-5 sm:gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#4C735B] uppercase sm:text-xs">
            Community Love
          </span>
          <h2 className="mt-1 font-display text-2xl leading-tight font-black tracking-tight text-[#133A23] sm:mt-2 sm:text-3xl">
            Loved by Our Customers
          </h2>
          <p className="mt-1 text-xs text-[#4C735B] sm:mt-2 sm:text-sm">
            Rated 4.9/5 across India.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-9">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-[22px] bg-white p-4 shadow-[0_12px_34px_-14px_rgba(19,58,35,0.1)] ring-1 ring-[#165B33]/8 sm:rounded-[28px] sm:p-6"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#F59E0B] sm:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed font-medium text-[#274633] sm:mt-3 sm:text-sm">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2.5 border-t border-[#165B33]/8 pt-3 sm:mt-5 sm:gap-3 sm:pt-4">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full font-display text-[10px] font-black text-[#133A23] sm:h-10 sm:w-10 sm:text-xs"
                  style={{ backgroundColor: item.bg }}
                >
                  {item.initials}
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#133A23] sm:text-sm">{item.name}</p>
                  <p className="text-[10px] text-[#4C735B] sm:text-xs">
                    {item.city} • {item.flavor}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#4C735B] uppercase sm:text-xs">
            Got Questions?
          </span>
          <h2 className="mt-1 font-display text-2xl leading-tight font-black tracking-tight text-[#133A23] sm:mt-2 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 hidden text-sm text-[#4C735B] sm:mt-2 sm:block">
            Everything you need to know about our freeze-dried chips, storage, and family combo packs.
          </p>
        </div>

        <div className="space-y-2.5 sm:space-y-3 lg:col-span-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-[20px] bg-white shadow-xs ring-1 ring-[#165B33]/10 transition sm:rounded-[24px]"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left sm:gap-4 sm:px-6 sm:py-4"
                >
                  <span className="font-display text-xs font-bold text-[#133A23] sm:text-base">
                    {faq.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF5E7] text-[#165B33] sm:h-8 sm:w-8">
                    {isOpen ? <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-4 pb-3.5 text-xs leading-relaxed text-[#4C735B] sm:px-6 sm:pb-5 sm:text-sm">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
