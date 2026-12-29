import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Leaf,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  CheckCircle2,
  Snowflake,
  Apple,
} from 'lucide-react';

export default function HeroSection({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onNavigateHome,
  onScrollToProducts,
  onScrollToShowcase,
  onNavigateCombos,
  onNavigateOffers,
}) {
  return (
    <section className="mx-auto w-full max-w-[1480px] px-3 pt-3 pb-4 sm:px-6 sm:pt-5 sm:pb-6">
      <div className="relative flex min-h-[calc(100vh-28px)] flex-col overflow-hidden rounded-[32px] bg-white shadow-[0_22px_60px_-20px_rgba(13,74,43,0.14)] ring-1 ring-[#0D4A2B]/8 sm:min-h-[calc(100vh-40px)] sm:rounded-[40px]">
        {/* Happy Family + Fruits Full-Bleed Image filling the entire card */}
        <img
          src="/images/hero-family.jpg"
          alt="Happy family enjoying Frost Farms freeze-dried fruit chips outdoors"
          className="absolute inset-0 h-full w-full origin-[82%_58%] scale-[1.22] object-cover object-center"
        />

        {/* Subtle Left White Editorial Veil for sharp typography while keeping photo filling the card */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(92deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 28%, rgba(255,255,255,0.52) 46%, rgba(255,255,255,0.10) 64%, rgba(255,255,255,0) 80%)',
          }}
        />

        {/* ROUNDED HEADER BAR INSIDE TOP OF HERO CARD (Logo + Nav + Cart inside) */}
        <div className="relative z-20 px-3 pt-3 sm:px-8 sm:pt-6">
          <header className="flex w-full flex-wrap items-center justify-between gap-2 rounded-[24px] border border-white/80 bg-white/88 px-3 py-2 shadow-[0_10px_32px_rgba(13,74,43,0.08)] backdrop-blur-md sm:gap-3 sm:rounded-full sm:px-6 sm:py-2.5">
            {/* Left: Brand Logo inside header */}
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2 text-left sm:gap-2.5 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-xs sm:h-9 sm:w-9">
                <Leaf className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span className="font-display text-base font-extrabold tracking-tight text-[#0D4A2B] sm:text-xl">
                frost farms<span className="text-[#16A34A]">.</span>
              </span>
            </button>

            {/* Center: Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="order-3 flex w-full items-center justify-center gap-1 pt-0.5 sm:order-2 sm:w-auto sm:pt-0"
            >
              <button
                onClick={onNavigateHome}
                className="rounded-full bg-[#0D4A2B] px-2.5 py-1 text-[11px] font-bold text-white transition sm:px-4 sm:py-1.5 sm:text-sm cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={onScrollToProducts}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#133A23] transition hover:bg-[#EFF5E7] sm:px-4 sm:py-1.5 sm:text-sm cursor-pointer"
              >
                All Products
              </button>
              <button
                onClick={onNavigateCombos}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#133A23] transition hover:bg-[#EFF5E7] sm:px-4 sm:py-1.5 sm:text-sm cursor-pointer"
              >
                Combos
              </button>
              <button
                onClick={onNavigateOffers}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#133A23] transition hover:bg-[#FEF3C7] sm:px-4 sm:py-1.5 sm:text-sm cursor-pointer"
              >
                Offers
              </button>
            </nav>

            {/* Right: Search, Account & Cart inside header */}
            <div className="order-2 flex items-center gap-1.5 sm:order-3 sm:gap-2">
              <button
                onClick={onOpenSearch}
                aria-label="Search flavours"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7EE] text-[#0D4A2B] ring-1 ring-[#0D4A2B]/10 transition hover:bg-[#EFF5E7] sm:h-9 sm:w-9 cursor-pointer"
              >
                <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
              <button
                onClick={onNavigateCombos}
                aria-label="Combo Offers"
                className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7EE] text-[#0D4A2B] ring-1 ring-[#0D4A2B]/10 transition hover:bg-[#EFF5E7] cursor-pointer"
              >
                <User className="h-4 w-4" />
              </button>
              <button
                onClick={onOpenCart}
                aria-label="Open cart"
                className="relative flex h-8 items-center gap-1.5 rounded-full bg-[#0D4A2B] px-3 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#093820] sm:h-9 sm:gap-2 sm:px-4 sm:text-xs cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FACC15] px-1 text-[10px] font-black text-[#0D4A2B] sm:h-5 sm:min-w-5 sm:text-[11px]">
                  {cartCount}
                </span>
              </button>
            </div>
          </header>
        </div>

        {/* HERO BODY */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pt-5 pb-5 sm:px-10 sm:pt-8 sm:pb-10 lg:px-14">
          {/* LEFT PLAIN HERO COPY */}
          <div className="my-auto py-3 sm:py-6 lg:max-w-[46%]">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-[#1E4D31] shadow-2xs ring-1 ring-[#0D4A2B]/8 backdrop-blur-xs sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs"
            >
              <Sparkles className="h-3 w-3 text-[#16A34A] sm:h-3.5 sm:w-3.5" />
              Healthy snacking, made simple
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-3 font-display text-[38px] leading-[1.02] font-black tracking-tight text-[#0D4A2B] sm:mt-5 sm:text-6xl lg:text-[66px]"
            >
              Real fruit.
              <span className="block">Real crunch.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-3 max-w-xs text-xs leading-relaxed font-medium text-[#3D5D49] sm:mt-5 sm:max-w-md sm:text-lg"
            >
              Pure freeze-dried fruit chips with zero added sugar, no oil, and no preservatives.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5"
            >
              <button
                onClick={onScrollToProducts}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0D4A2B] py-2 pr-2 pl-4 text-xs font-bold text-white shadow-[0_14px_30px_-8px_rgba(13,74,43,0.45)] transition hover:bg-[#093820] sm:gap-3 sm:py-3 sm:pr-3 sm:pl-6 sm:text-sm cursor-pointer"
              >
                Shop now
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0D4A2B] transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7">
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
              </button>

              <button
                onClick={onNavigateCombos}
                className="group inline-flex items-center gap-2 rounded-full bg-white/95 py-2 pr-2 pl-4 text-xs font-bold text-[#0D4A2B] shadow-sm ring-1 ring-[#0D4A2B]/12 transition hover:bg-[#FEF6D8] sm:gap-3 sm:py-3 sm:pr-3 sm:pl-6 sm:text-sm cursor-pointer"
              >
                Combo packs
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D4A2B] text-white transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7">
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
              </button>
            </motion.div>
          </div>

          {/* BOTTOM BAR: Purity Pills Left + Scroll Indicator Right */}
          <div className="flex items-end justify-between gap-2 sm:gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-1.5 sm:gap-2.5"
            >
              {[
                { icon: Apple, label: 'Real fruit' },
                { icon: CheckCircle2, label: 'No added sugar' },
                { icon: Snowflake, label: 'Freeze-dried' },
              ].map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.label}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-2.5 py-1.5 text-[10px] font-bold text-[#1B432C] shadow-xs ring-1 ring-[#0D4A2B]/8 backdrop-blur-sm sm:gap-2 sm:rounded-2xl sm:px-3.5 sm:py-2 sm:text-xs"
                  >
                    <Icon className="h-3 w-3 text-[#16A34A] sm:h-3.5 sm:w-3.5" />
                    {pill.label}
                  </div>
                );
              })}
            </motion.div>

            <button
              onClick={() =>
                onScrollToShowcase
                  ? onScrollToShowcase()
                  : document.getElementById('flavor-showcase')?.scrollIntoView({ behavior: 'smooth' })
              }
              aria-label="Scroll to package showcase"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D4A2B] shadow-lg transition hover:scale-110 sm:h-11 sm:w-11 cursor-pointer"
            >
              <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
