import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasDiscount = promoCode?.toUpperCase() === 'FROST15';
  const discount = hasDiscount ? Math.round(subtotal * 0.15) : 0;
  const finalTotal = Math.max(0, subtotal - discount);
  const freeShipThreshold = 699;
  const remainingForFreeShip = Math.max(0, freeShipThreshold - finalTotal);

  const handleApplyCode = (e) => {
    e.preventDefault();
    onApplyPromo(promoInput.trim().toUpperCase());
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#133A23]/35 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col rounded-l-[32px] bg-[#FAFBF6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#165B33]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#165B33] text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-black text-[#133A23]">
                    Your Snack Box
                  </h2>
                  <p className="text-xs font-semibold text-[#4C735B]">
                    {items.reduce((a, b) => a + b.qty, 0)} items selected
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#133A23] ring-1 ring-[#165B33]/10 transition hover:bg-[#EFF5E7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping indicator */}
            <div className="bg-[#EFF5E7] px-6 py-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#165B33]">
                <Truck className="h-4 w-4 shrink-0" />
                {remainingForFreeShip === 0 ? (
                  <span>You unlocked FREE Pan-India Express Shipping!</span>
                ) : (
                  <span>Add ₹{remainingForFreeShip} more for FREE Express Shipping</span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#165B33] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (finalTotal / freeShipThreshold) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-16 w-16 text-[#165B33]" />
                  <h3 className="mt-4 font-display text-2xl font-black text-[#133A23]">
                    Order Confirmed!
                  </h3>
                  <p className="mt-2 text-sm text-[#4C735B]">
                    Thank you for snacking naturally with Frost Farms. Your crunchy fruit chips are being packed!
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF5E7] text-[#165B33]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-lg font-extrabold text-[#133A23]">
                    Your snack box is empty
                  </p>
                  <p className="mt-1 text-sm text-[#4C735B]">
                    Explore our 6 signature flavours or combo boxes to start crunching.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-[22px] bg-white p-3.5 shadow-xs ring-1 ring-[#165B33]/8"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.pouchImage}
                          alt={item.name}
                          className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                        />
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#133A23]">
                            {item.name}
                          </p>
                          <p className="text-[11px] font-semibold text-[#4C735B]">
                            {item.weight}
                          </p>
                          <p className="mt-1 font-display text-sm font-black text-[#165B33]">
                            ₹{item.price * item.qty}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#7D9988] hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <div className="flex items-center gap-2 rounded-full bg-[#F4F6EE] p-1">
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#133A23] shadow-xs"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-4 text-center text-xs font-black text-[#133A23]">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#165B33] text-white shadow-xs"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && !checkedOut && (
              <div className="border-t border-[#165B33]/10 bg-white p-6">
                <form onSubmit={handleApplyCode} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4C735B]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try FROST15)"
                      className="w-full rounded-full bg-[#F4F6EE] py-2.5 pr-4 pl-9 text-xs font-bold text-[#133A23] outline-none ring-1 ring-[#165B33]/10 focus:ring-[#165B33]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#EFF5E7] px-4 py-2.5 text-xs font-extrabold text-[#165B33] transition hover:bg-[#E1EED3]"
                  >
                    Apply
                  </button>
                </form>

                <div className="mt-4 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#4C735B]">
                    <span>Subtotal</span>
                    <span className="font-bold text-[#133A23]">₹{subtotal}</span>
                  </div>
                  {hasDiscount && (
                    <div className="flex justify-between text-[#165B33]">
                      <span>Promo (FROST15 - 15% Off)</span>
                      <span className="font-extrabold">-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#165B33]/10 pt-2 font-display text-lg font-black text-[#133A23]">
                    <span>Total</span>
                    <span>₹{finalTotal}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="mt-4 w-full rounded-full bg-[#165B33] py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#114627]"
                >
                  Checkout • ₹{finalTotal}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
