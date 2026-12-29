import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Search, X } from 'lucide-react';
import { FLAVORS } from './data/products';
import HeroSection from './components/HeroSection';
import FlavorShowcase from './components/FlavorShowcase';
import FlavorsGrid from './components/FlavorsGrid';
import ComboBanner from './components/ComboBanner';
import WhyFreezeDried from './components/WhyFreezeDried';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import Footer from './components/Footer';
import ComboOffersPage from './components/ComboOffersPage';
import ProductPage from './components/ProductPage';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const lenisRef = useRef(null);
  const [page, setPage] = useState('home'); // 'home' | 'products' | 'combos'
  const [selectedProductId, setSelectedProductId] = useState(FLAVORS[0].id);
  const [combosFocus, setCombosFocus] = useState('combos');
  const [activeFlavorIndex, setActiveFlavorIndex] = useState(0);
  const [cartItems, setCartItems] = useState([
    {
      id: FLAVORS[0].id,
      name: FLAVORS[0].name,
      price: FLAVORS[0].price,
      weight: FLAVORS[0].weight,
      pouchImage: FLAVORS[0].pouchImage,
      qty: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [toast, setToast] = useState('');

  // Framer-style buttery inertia scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background scroll while overlays are open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isCartOpen || isSearchOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isCartOpen, isSearchOpen]);

  const smoothScrollTo = (target, options = {}) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.15, ...options });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2300);
  };

  const handleAddToCart = (product) => {
    const qtyToAdd = product.qty || 1;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qtyToAdd } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          weight: product.weight,
          pouchImage: product.pouchImage,
          qty: qtyToAdd,
        },
      ];
    });
    showToast(
      qtyToAdd > 1
        ? `Added ${qtyToAdd}× ${product.name} to your snack box!`
        : `Added ${product.name} to your snack box!`
    );
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleNavigateProducts = (flavorId) => {
    if (flavorId) {
      setSelectedProductId(flavorId);
    }
    setPage('products');
    smoothScrollTo(0, { immediate: true });
  };

  const handleScrollToProducts = () => {
    handleNavigateProducts();
  };

  const handleNavigateCombos = () => {
    setCombosFocus('combos');
    setPage('combos');
    smoothScrollTo(0, { immediate: true });
  };

  const handleNavigateOffers = () => {
    setCombosFocus('offers');
    setPage('combos');
    smoothScrollTo(0, { immediate: true });
    setTimeout(() => {
      smoothScrollTo('#active-offers');
    }, 320);
  };

  const handleNavigateBuildCombo = () => {
    setCombosFocus('custom');
    setPage('combos');
    smoothScrollTo(0, { immediate: true });
    setTimeout(() => {
      smoothScrollTo('#custom-box');
    }, 340);
  };

  const handleInspectFlavor = (flavorId) => {
    const idx = FLAVORS.findIndex((f) => f.id === flavorId);
    if (idx !== -1) {
      setActiveFlavorIndex(idx);
      smoothScrollTo('#flavor-showcase');
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const searchResults = FLAVORS.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.origin.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {page === 'home' ? (
          <motion.main
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Section 1: Hero with Happy Family, Tagline & Top Inside-Image Pill Navbar */}
            <HeroSection
              cartCount={totalCartCount}
              onOpenCart={() => setIsCartOpen(true)}
              onOpenSearch={() => setIsSearchOpen(true)}
              onNavigateHome={() => smoothScrollTo(0)}
              onScrollToProducts={handleScrollToProducts}
              onScrollToShowcase={() => smoothScrollTo('#flavor-showcase')}
              onNavigateCombos={handleNavigateCombos}
              onNavigateOffers={handleNavigateOffers}
            />

            {/* Section 2: Full-Screen Package Showcase + Realistic Cut-Fruit Pieces + Flavour Switcher */}
            <FlavorShowcase
              flavors={FLAVORS}
              activeIndex={activeFlavorIndex}
              onChangeIndex={setActiveFlavorIndex}
              onAddToCart={handleAddToCart}
            />

            {/* Section 3: Pick Your Crunch — 6 Flavours 3x2 Grid */}
            <FlavorsGrid
              flavors={FLAVORS}
              onAddToCart={handleAddToCart}
              onInspectFlavor={handleInspectFlavor}
              onViewProduct={handleNavigateProducts}
            />

            {/* Section 4: Combo Packages + Redirect Button to Build Own Combos Page */}
            <ComboBanner
              flavors={FLAVORS}
              onNavigateCombos={handleNavigateCombos}
              onNavigateBuildCombo={handleNavigateBuildCombo}
              onAddComboToCart={handleAddToCart}
            />

            {/* Section 5: Why Freeze-Dried + Testimonials + FAQ */}
            <WhyFreezeDried />
            <TestimonialsAndFaq />
          </motion.main>
        ) : page === 'products' ? (
          <ProductPage
            key="products-view"
            flavors={FLAVORS}
            selectedFlavorId={selectedProductId}
            cartCount={totalCartCount}
            onSelectFlavor={setSelectedProductId}
            onBackHome={() => {
              setPage('home');
              smoothScrollTo(0, { immediate: true });
            }}
            onNavigateCombos={handleNavigateCombos}
            onNavigateOffers={handleNavigateOffers}
            onNavigateBuildCombo={handleNavigateBuildCombo}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <ComboOffersPage
            key="combos-view"
            flavors={FLAVORS}
            cartCount={totalCartCount}
            initialFocus={combosFocus}
            onBackHome={() => {
              setPage('home');
              smoothScrollTo(0, { immediate: true });
            }}
            onNavigateProducts={() => handleNavigateProducts()}
            onOpenCart={() => setIsCartOpen(true)}
            onAddComboToCart={handleAddToCart}
            onApplyPromo={(code) => {
              setPromoCode(code);
              showToast(`Promo code ${code} applied!`);
            }}
          />
        )}
      </AnimatePresence>

      <Footer
        onNavigateHome={() => {
          setPage('home');
          smoothScrollTo(0);
        }}
        onScrollToProducts={handleScrollToProducts}
        onNavigateCombos={handleNavigateCombos}
        onNavigateOffers={handleNavigateOffers}
      />

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        promoCode={promoCode}
        onApplyPromo={(code) => {
          setPromoCode(code);
          showToast(
            code === 'FROST15'
              ? 'FROST15 applied — 15% off!'
              : `Code ${code} saved`
          );
        }}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Quick Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="fixed inset-0 z-50 bg-[#0D4A2B]/35 backdrop-blur-xs"
            />
            <div className="pointer-events-none fixed inset-x-0 top-16 z-50 mx-auto max-w-lg px-4">
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                className="pointer-events-auto overflow-hidden rounded-[28px] bg-white p-4 shadow-2xl ring-1 ring-[#0D4A2B]/10"
              >
                <div className="flex items-center gap-2.5 rounded-full bg-[#FBF9F2] px-4 py-2.5 ring-1 ring-[#0D4A2B]/10">
                  <Search className="h-4 w-4 text-[#5C7866]" />
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Mango, Banana, Jackfruit, Jamun, Chikoo..."
                    className="w-full bg-transparent text-sm font-semibold text-[#0D4A2B] focus:outline-none"
                  />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="rounded-full p-1 hover:bg-[#EFECE4] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div data-lenis-prevent className="mt-3 max-h-72 space-y-1.5 overflow-y-auto">
                  {searchResults.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery('');
                        handleNavigateProducts(f.id);
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl p-2 text-left hover:bg-[#FBF9F2] cursor-pointer"
                    >
                      <img
                        src={f.pouchImage}
                        alt={f.name}
                        className="h-12 w-12 rounded-xl bg-[#FAF7EE] object-contain p-1"
                      />
                      <div className="flex-1">
                        <p className="font-display text-sm font-extrabold text-[#0D4A2B]">
                          {f.name}
                        </p>
                        <p className="text-xs font-medium text-[#5C7866]">{f.origin}</p>
                      </div>
                      <span className="font-display text-sm font-black text-[#0D4A2B]">
                        ₹{f.price}
                      </span>
                    </button>
                  ))}
                  {searchResults.length === 0 && (
                    <p className="py-6 text-center text-sm font-semibold text-[#5C7866]">
                      No matching flavours found.
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0D4A2B] px-5 py-3 text-xs font-bold text-white shadow-xl sm:text-sm"
          >
            <Check className="h-4 w-4 text-[#84CC16]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
