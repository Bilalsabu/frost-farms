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
        <div className="relative z-20 px-4 pt-4 sm:px-8 sm:pt-6">
          <header className="flex w-full flex-wrap items-center justify-between gap-3 rounded-full border border-white/80 bg-white/88 px-4 py-2.5 shadow-[0_10px_32px_rgba(13,74,43,0.08)] backdrop-blur-md sm:px-6">
            {/* Left: Brand Logo inside header */}
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D4A2B] text-white shadow-xs">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-[#0D4A2B] sm:text-xl">
                frost farms<span className="text-[#16A34A]">.</span>
              </span>
            </button>

            {/* Center: Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="order-3 flex w-full items-center justify-center gap-1 pt-1 sm:order-2 sm:w-auto sm:pt-0"
            >
              <button
                onClick={onNavigateHome}
                className="rounded-full bg-[#0D4A2B] px-4 py-1.5 text-xs font-bold text-white transition sm:text-sm cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={onScrollToProducts}
                className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#133A23] transition hover:bg-[#EFF5E7] sm:text-sm cursor-pointer"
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

            {/* Right: Search, Account & Cart inside header */}
            <div className="order-2 flex items-center gap-2 sm:order-3">
              <button
                onClick={onOpenSearch}
                aria-label="Search flavours"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7EE] text-[#0D4A2B] ring-1 ring-[#0D4A2B]/10 transition hover:bg-[#EFF5E7] cursor-pointer"
              >
                <Search className="h-4 w-4" />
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
                className="relative flex h-9 items-center gap-2 rounded-full bg-[#0D4A2B] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#093820] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Cart</span>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FACC15] px-1 text-[11px] font-black text-[#0D4A2B]">
                  {cartCount}
                </span>
              </button>
            </div>
          </header>
        </div>

        {/* HERO BODY */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pt-8 pb-8 sm:px-10 sm:pb-10 lg:px-14">
          {/* LEFT PLAIN HERO COPY */}
          <div className="my-auto py-6 lg:max-w-[46%]">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-[#1E4D31] shadow-2xs ring-1 ring-[#0D4A2B]/8 backdrop-blur-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
              Healthy snacking, made simple
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 font-display text-5xl leading-[1.01] font-black tracking-tight text-[#0D4A2B] sm:text-6xl lg:text-[66px]"
            >
              Real fruit.
              <span className="block">Real crunch.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-5 max-w-md text-base leading-relaxed font-medium text-[#3D5D49] sm:text-lg"
            >
              Pure freeze-dried fruit chips with zero added sugar, no added oil, and no preservatives — made for happy families.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <button
                onClick={onScrollToProducts}
                className="group inline-flex items-center gap-3 rounded-full bg-[#0D4A2B] py-3 pr-3 pl-6 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(13,74,43,0.45)] transition hover:bg-[#093820] cursor-pointer"
              >
                Shop now
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0D4A2B] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                onClick={onNavigateCombos}
                className="group inline-flex items-center gap-3 rounded-full bg-white/95 py-3 pr-3 pl-6 text-sm font-bold text-[#0D4A2B] shadow-sm ring-1 ring-[#0D4A2B]/12 transition hover:bg-[#FEF6D8] cursor-pointer"
              >
                View combo packs
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0D4A2B] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </motion.div>
          </div>

          {/* BOTTOM BAR: Purity Pills Left + Scroll Indicator Right */}
          <div className="flex items-end justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-2.5"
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
                    className="inline-flex items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2 text-xs font-bold text-[#1B432C] shadow-xs ring-1 ring-[#0D4A2B]/8 backdrop-blur-sm"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#16A34A]" />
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
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D4A2B] shadow-lg transition hover:scale-110 cursor-pointer"
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
