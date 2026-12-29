import { motion } from 'framer-motion';
import { Heart, Leaf, Zap } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: 'Retains Natural Nutrients & Flavour',
    desc: 'Sub-zero vacuum freeze-drying preserves 97% of vitamins, enzymes, and fresh harvest aroma.',
  },
  {
    icon: Heart,
    title: 'Light, Crispy & Delicious',
    desc: 'Zero oil frying and zero syrup glazing—every slice melts crisp on your tongue.',
  },
  {
    icon: Zap,
    title: 'A Healthier Snacking Choice',
    desc: 'Clean fuel for school tiffins, travel days, workouts, and late-night cravings.',
  },
];

export default function WhyFreezeDried() {
  return (
    <section id="why-frost" className="mx-auto mt-10 max-w-[1440px] px-4 sm:mt-20 sm:px-10 lg:px-14">
      <div className="grid grid-cols-1 items-center gap-5 rounded-[26px] bg-[#EFF5E7] p-5 ring-1 ring-[#165B33]/10 sm:gap-8 sm:rounded-[42px] sm:p-10 lg:grid-cols-12 lg:p-12">
        {/* Left Copy */}
        <div className="lg:col-span-4">
          <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#4C735B] uppercase sm:text-xs">
            Why Freeze-Dried?
          </span>
          <h2 className="mt-1.5 font-display text-2xl leading-[1.08] font-black tracking-tight text-[#133A23] sm:mt-2 sm:text-4xl">
            NUTRITIOUS FRUITS, NATURALLY.
          </h2>
          <p className="mt-2 hidden text-sm leading-relaxed font-medium text-[#355541] sm:mt-4 sm:block sm:text-base">
            A gentle cold process that removes water from real orchard fruits—locking in their natural taste, vibrant colour, and wholesome crunch.
          </p>
        </div>

        {/* Center Bowl Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center lg:col-span-4"
        >
          <div className="overflow-hidden rounded-[24px] bg-[#F4F7ED] p-2 shadow-[0_20px_50px_-15px_rgba(19,58,35,0.18)] ring-1 ring-white sm:rounded-[32px] sm:p-3">
            <img
              src="/images/freeze-dried-bowl.jpg"
              alt="Ceramic bowl filled with Frost Farms freeze-dried mango, black jamun, jackfruit, chikoo, and banana chips"
              className="aspect-square w-44 rounded-[18px] object-cover sm:w-72 sm:rounded-[26px]"
            />
          </div>
        </motion.div>

        {/* Right Highlight Pills */}
        <div className="space-y-2.5 sm:space-y-3.5 lg:col-span-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-[20px] bg-white/90 p-3 shadow-xs ring-1 ring-[#165B33]/8 sm:gap-3.5 sm:rounded-[24px] sm:p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E1F1D6] text-[#165B33] sm:h-10 sm:w-10 sm:rounded-2xl">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xs font-extrabold text-[#133A23] sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 hidden text-xs leading-relaxed text-[#4C735B] sm:block">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
