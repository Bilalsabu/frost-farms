import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Star } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/products';

export default function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="mx-auto mt-16 max-w-[1440px] px-5 sm:mt-20 sm:px-10 lg:px-14">
      {/* Loved by Our Customers */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <span className="text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
            Community Love
          </span>
          <h2 className="mt-2 font-display text-3xl leading-tight font-black tracking-tight text-[#133A23]">
            Loved by Our Customers
          </h2>
          <p className="mt-2 text-sm text-[#4C735B]">
            Rated 4.9/5 across India for pure taste & family-friendly crunch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-9">
          {TESTIMONIALS.map((item) => (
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
      </div>

      {/* Frequently Asked Questions */}
      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="text-xs font-extrabold tracking-[0.18em] text-[#4C735B] uppercase">
            Got Questions?
          </span>
          <h2 className="mt-2 font-display text-3xl leading-tight font-black tracking-tight text-[#133A23]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[#4C735B]">
            Everything you need to know about our freeze-dried chips, storage, and family combo packs.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-[24px] bg-white shadow-xs ring-1 ring-[#165B33]/10 transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-sm font-bold text-[#133A23] sm:text-base">
                    {faq.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF5E7] text-[#165B33]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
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
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#4C735B]">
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
