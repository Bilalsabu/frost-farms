import { useState } from 'react';
import { ArrowRight, Check, Instagram, Facebook, Youtube, Leaf } from 'lucide-react';

export default function Footer({
  onNavigateHome,
  onScrollToProducts,
  onNavigateCombos,
  onNavigateOffers,
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="mx-auto mt-10 max-w-[1440px] px-4 pb-5 sm:mt-16 sm:px-10 sm:pb-6 lg:px-14">
      {/* Dark Forest Green Rounded Newsletter + Footer Container */}
      <div className="overflow-hidden rounded-[26px] bg-[#0D4A2B] text-white shadow-[0_24px_60px_-20px_rgba(13,74,43,0.35)] sm:rounded-[38px]">
        {/* Top Newsletter Band */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/12 px-5 py-6 sm:gap-6 sm:px-10 sm:py-8 lg:flex-row lg:items-center lg:py-9">
          <div>
            <h2 className="font-display text-xl font-black tracking-tight sm:text-3xl">
              Get 10% off your first box.
            </h2>
            <p className="mt-1 text-[11px] font-medium text-white/75 sm:mt-1.5 sm:text-sm">
              Seasonal fruit drops & combo deals — no spam.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md items-center gap-2 rounded-full bg-white p-1.5 shadow-md"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full bg-transparent px-4 py-2 text-xs font-semibold text-[#0D4A2B] placeholder:text-[#6B8575] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F59E0B] py-2 pr-2.5 pl-4 text-xs font-extrabold text-[#0D4A2B] transition hover:bg-[#FBBF24] sm:text-sm cursor-pointer"
            >
              {subscribed ? (
                <>
                  Subscribed <Check className="h-4 w-4" />
                </>
              ) : (
                <>
                  Subscribe
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D4A2B] text-white">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Bottom Columns */}
        <div className="grid grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0D4A2B]">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                frost farms<span className="text-[#FDE047]">.</span>
              </span>
            </button>
            <p className="mt-4 max-w-xs text-xs leading-relaxed font-medium text-white/70">
              Real fruit snacks, freeze-dried to perfection. Zero added sugar, zero oil, zero preservatives — healthy, crispy, and natural.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-[#0D4A2B]"
                  aria-label="Social media link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold tracking-wider text-white/60 uppercase">
              Shop
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs font-semibold text-white/85 sm:text-sm">
              <li>
                <button onClick={onScrollToProducts} className="hover:text-[#FDE047] cursor-pointer">
                  All Products
                </button>
              </li>
              <li>
                <button onClick={onNavigateCombos} className="hover:text-[#FDE047] cursor-pointer">
                  Combo Packs
                </button>
              </li>
              <li>
                <button onClick={onNavigateOffers} className="hover:text-[#FDE047] cursor-pointer">
                  Offers & Deals
                </button>
              </li>
              <li>
                <button onClick={onScrollToProducts} className="hover:text-[#FDE047] cursor-pointer">
                  Bestsellers
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold tracking-wider text-white/60 uppercase">
              Company
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs font-semibold text-white/85 sm:text-sm">
              <li>
                <button onClick={onNavigateHome} className="hover:text-[#FDE047] cursor-pointer">
                  Our Story
                </button>
              </li>
              <li>
                <a href="#why-frost" className="hover:text-[#FDE047]">
                  Why Freeze-Dried?
                </a>
              </li>
              <li>
                <span className="text-white/75">info.frostfarms@gmail.com</span>
              </li>
              <li>
                <span className="text-white/75">FSSAI: 21326248001161</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold tracking-wider text-white/60 uppercase">
              Info
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs font-semibold text-white/85 sm:text-sm">
              <li>Shipping & Delivery</li>
              <li>Bulk & School Packs</li>
              <li>Wayanad, Kerala</li>
              <li>FAQs</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-[11px] font-medium text-white/60 sm:px-10">
          <span>© {new Date().getFullYear()} Frost Farms Private Limited. All rights reserved.</span>
          <div className="flex gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
