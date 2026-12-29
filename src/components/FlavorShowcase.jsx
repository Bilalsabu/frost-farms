import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Leaf,
  Snowflake,
  Volume2,
  VolumeX,
} from 'lucide-react';
import FruitParticles from './FruitParticles';
import { playWhooshSound } from '../utils/sound';

// Layered parallax left/right shift variants with motion blur
const LAYER_VARIANTS = {
  watermark: {
    enter: (dir) => ({
      x: dir * 280,
      opacity: 0,
      filter: 'blur(18px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      x: -dir * 280,
      opacity: 0,
      filter: 'blur(18px)',
      transition: { duration: 0.34, ease: [0.4, 0, 1, 1] },
    }),
  },
  pouch: {
    enter: (dir) => ({
      x: dir * 210,
      scale: 0.9,
      rotate: dir * 8,
      opacity: 0,
      filter: 'blur(14px)',
    }),
    center: {
      x: 0,
      scale: 1,
      rotate: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      x: -dir * 210,
      scale: 0.9,
      rotate: -dir * 8,
      opacity: 0,
      filter: 'blur(14px)',
      transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
    }),
  },
  leftText: {
    enter: () => ({
      opacity: 0.08,
    }),
    center: {
      opacity: 1,
      transition: { duration: 0.18, ease: 'easeInOut' },
    },
    exit: () => ({
      opacity: 0.08,
      transition: { duration: 0.12, ease: 'easeInOut' },
    }),
  },
  rightStats: {
    enter: () => ({
      opacity: 0.08,
    }),
    center: {
      opacity: 1,
      transition: { duration: 0.18, ease: 'easeInOut' },
    },
    exit: () => ({
      opacity: 0.08,
      transition: { duration: 0.12, ease: 'easeInOut' },
    }),
  },
};

export default function FlavorShowcase({
  flavors,
  activeIndex,
  onChangeIndex,
  onAddToCart,
}) {
  const sectionRef = useRef(null);
  const prevActiveRef = useRef(activeIndex);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState(1);
  const [switchCount, setSwitchCount] = useState(0);
  const [pouchPulseKey, setPouchPulseKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [restPadX, setRestPadX] = useState(24);
  const [restRadius, setRestRadius] = useState(40);

  // Match HeroSection's exact initial card width (max-w-[1480px] px-3 sm:px-6)
  useEffect(() => {
    const updateRestMetrics = () => {
      const vw = window.innerWidth;
      if (vw >= 640) {
        setRestPadX(Math.max(24, (vw - 1432) / 2));
        setRestRadius(40);
      } else {
        setRestPadX(12);
        setRestRadius(32);
      }
    };
    updateRestMetrics();
    window.addEventListener('resize', updateRestMetrics);
    return () => window.removeEventListener('resize', updateRestMetrics);
  }, []);

  // Sync external flavour changes (e.g. clicking a product card in Grid or Search modal)
  useEffect(() => {
    if (prevActiveRef.current !== activeIndex) {
      const dir = activeIndex >= prevActiveRef.current ? 1 : -1;
      prevActiveRef.current = activeIndex;
      setDirection(dir);
      setSwitchCount((c) => c + 1);
    }
  }, [activeIndex]);

  const flavor = flavors[activeIndex];

  // Same size as Hero initially; expands edge-to-edge full-screen ONLY after Hero ends
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.26', 'start start'],
  });

  // Small scroll-brake dwell while pinned full-screen (42vh sticky hold)
  const { scrollYProgress: rawBrakeProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Framer-like spring smoothing on scroll-linked values
  const scrollYProgress = useSpring(rawScrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });
  const brakeProgress = useSpring(rawBrakeProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });

  const outerPadX = useTransform(scrollYProgress, [0, 1], [restPadX, 0]);
  const cardRadius = useTransform(scrollYProgress, [0, 1], [restRadius, 0]);
  const pouchBrakeScale = useTransform(brakeProgress, [0, 0.5, 1], [1, 1.045, 1]);
  const brakeBarScale = useTransform(brakeProgress, [0, 1], [0.08, 1]);

  const triggerSelect = (nextIdx, dir) => {
    prevActiveRef.current = nextIdx;
    setDirection(dir);
    setSwitchCount((c) => c + 1);
    onChangeIndex(nextIdx);
  };

  const handleParticleClick = (isLeaf) => {
    playWhooshSound({
      pitchShift: (isLeaf ? 1.15 : 0.96) + Math.random() * 0.1,
      muted: isMuted,
    });
  };

  const handleParticleArrive = () => {
    setPouchPulseKey((p) => p + 1);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + flavors.length) % flavors.length;
    triggerSelect(prevIdx, -1);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % flavors.length;
    triggerSelect(nextIdx, 1);
  };

  const handlePickDot = (idx) => {
    if (idx === activeIndex) return;
    triggerSelect(idx, idx > activeIndex ? 1 : -1);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  };

  return (
    <section
      id="flavor-showcase"
      ref={sectionRef}
      className="relative w-full min-h-[142vh] overflow-x-clip"
    >
      <motion.div
        style={{
          paddingLeft: outerPadX,
          paddingRight: outerPadX,
        }}
        className="sticky top-0 w-full"
      >
        <motion.div
          onMouseMove={handleMouseMove}
          style={{
            borderRadius: cardRadius,
            background: flavor.theme.stageBg,
          }}
          className="relative flex h-[100svh] sm:h-auto min-h-0 sm:min-h-screen w-full flex-col justify-between overflow-hidden px-4 py-4 shadow-[0_24px_70px_-20px_rgba(13,74,43,0.16)] transition-colors duration-700 sm:px-12 sm:py-10 lg:px-16"
        >
          {/* Layer 1: Giant Background Watermark (Slow Parallax + Blur) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-14 select-none text-center sm:top-12"
            aria-hidden="true"
          >
            <AnimatePresence mode="popLayout" custom={direction}>
              <motion.span
                key={flavor.watermark}
                custom={direction}
                variants={LAYER_VARIANTS.watermark}
                initial="enter"
                animate="center"
                exit="exit"
                className="block font-display text-[17vw] leading-none font-black tracking-tighter uppercase sm:text-[19vw] lg:text-[210px]"
                style={{ color: flavor.theme.watermarkColor }}
              >
                {flavor.watermark}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Layer 2: Flowing Realistic Cut-Fruit Pieces & Leaves */}
          <FruitParticles
            flavorId={flavor.id}
            fruitPieces={flavor.fruitPieces}
            direction={direction}
            switchCount={switchCount}
            mouseOffset={mouseOffset}
            onParticleClick={handleParticleClick}
            onParticleArrive={handleParticleArrive}
          />

          {/* Top Bar: Counter Pill Left + Whoosh Sound Toggle Right */}
          <div className="pointer-events-none relative z-20 flex items-center justify-between">
            <span className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold text-[#0D4A2B] shadow-2xs backdrop-blur-md sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
              Flavour {activeIndex + 1} / {flavors.length}
            </span>

            <button
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute whoosh sound' : 'Mute whoosh sound'}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#0D4A2B] shadow-2xs ring-1 ring-black/5 backdrop-blur-md transition hover:bg-white sm:px-3.5 sm:py-1.5 sm:text-xs cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-[#5C7866]" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#16A34A]" />
              )}
              <span className="hidden sm:inline">{isMuted ? 'Sound off' : 'Sound on'}</span>
            </button>
          </div>

          {/* 3-Column Center Stage */}
          <div className="pointer-events-none relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-3 py-2 sm:gap-8 sm:py-6 lg:grid-cols-12 lg:gap-8">
            {/* Layer 4a: Left Flavour Info & CTA */}
            <div className="order-2 overflow-hidden lg:order-1 lg:col-span-4">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`left-${flavor.id}`}
                  custom={direction}
                  variants={LAYER_VARIANTS.leftText}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="pointer-events-auto mx-auto max-w-sm text-center lg:mx-0 lg:text-left"
                >
                  <h2 className="font-display text-2xl font-black tracking-tight text-[#0D4A2B] sm:text-5xl">
                    {flavor.name}
                  </h2>
                  <p className="mt-1 text-[11px] font-semibold text-[#2E4F3B] sm:hidden">
                    {flavor.shortDesc} • {flavor.weight}
                  </p>
                  <p className="mt-3 hidden text-sm leading-relaxed font-medium text-[#2E4F3B] sm:block sm:text-base">
                    {flavor.description}
                  </p>

                  <ul className="mt-5 hidden space-y-2.5 sm:block">
                    {[
                      { icon: Leaf, text: flavor.nutrition.a },
                      { icon: CheckCircle2, text: flavor.nutrition.b },
                      { icon: Snowflake, text: flavor.nutrition.c },
                    ].map((row) => {
                      const Icon = row.icon;
                      return (
                        <li
                          key={row.text}
                          className="flex items-center gap-2.5 text-xs font-bold text-[#143D26] sm:text-sm"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#16A34A] shadow-2xs">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          {row.text}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:justify-start sm:gap-4">
                    <span className="font-display text-2xl font-black text-[#0D4A2B] sm:text-3xl">
                      ₹{flavor.price}
                    </span>

                    <button
                      onClick={() => onAddToCart(flavor)}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#0D4A2B] py-2 pr-2 pl-4 text-xs font-bold text-white shadow-lg transition hover:bg-[#093820] active:scale-[0.98] sm:gap-3 sm:py-3 sm:pr-3 sm:pl-6 sm:text-sm cursor-pointer"
                    >
                      Add to cart
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0D4A2B] transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7">
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Layer 3: Center Real Cutout Package (Non-clickable; reacts only when a clicked fruit enters it) */}
            <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-4">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`pouch-${flavor.id}`}
                  custom={direction}
                  variants={LAYER_VARIANTS.pouch}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{ scale: pouchBrakeScale }}
                  className="pointer-events-auto relative flex flex-col items-center select-none"
                >
                  {pouchPulseKey > 0 && (
                    <motion.div
                      key={`ring-${pouchPulseKey}`}
                      initial={{ scale: 0.55, opacity: 0.55 }}
                      animate={{ scale: 1.45, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 bg-white/20 blur-[2px] sm:h-52 sm:w-52"
                    />
                  )}

                  <motion.div
                    key={`gulp-${pouchPulseKey}`}
                    initial={pouchPulseKey > 0 ? { scale: 0.96 } : false}
                    animate={
                      pouchPulseKey > 0
                        ? { scale: [0.96, 1.06, 0.99, 1], rotate: [0, -1.5, 1.2, 0] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.img
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                      src={flavor.pouchImage}
                      alt={flavor.name}
                      draggable={false}
                      className="relative z-10 h-[215px] w-auto object-contain drop-shadow-[0_24px_26px_rgba(13,74,43,0.22)] sm:h-[400px]"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Layer 4b: Right 2x2 White Stat Cards (4 compact across on mobile) */}
            <div className="order-3 overflow-hidden lg:col-span-4 lg:flex lg:justify-end">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`stats-${flavor.id}`}
                  custom={direction}
                  variants={LAYER_VARIANTS.rightStats}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="pointer-events-auto mx-auto grid w-full max-w-[360px] grid-cols-4 gap-1.5 sm:max-w-[340px] sm:grid-cols-2 sm:gap-3.5 lg:mx-0"
                >
                  {flavor.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[16px] bg-white/90 px-2 py-2.5 text-center shadow-[0_10px_22px_rgba(13,74,43,0.06)] ring-1 ring-white backdrop-blur-md sm:rounded-[24px] sm:px-5 sm:py-5 sm:text-left"
                    >
                      <p className="font-display text-sm font-black text-[#0D4A2B] sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[9px] leading-tight font-semibold text-[#5C7866] sm:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Center Controls: Swatch Selector Pill + "Change flavour ->" Button */}
          <div className="pointer-events-none relative z-20 mt-2 flex flex-wrap items-center justify-center gap-2 sm:mt-4 sm:gap-3">
            <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-white/92 p-1 shadow-md ring-1 ring-black/5 backdrop-blur-md sm:gap-1.5 sm:p-1.5">
              <button
                onClick={handlePrev}
                aria-label="Previous flavour"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#0D4A2B] transition hover:bg-[#F2F6EC] sm:h-8 sm:w-8 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>

              {flavors.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => handlePickDot(idx)}
                    title={item.name}
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full p-0.5 transition-all sm:h-9 sm:w-9 sm:p-1 cursor-pointer ${
                      isActive
                        ? 'bg-[#0D4A2B]/10 ring-2 ring-[#0D4A2B] scale-110'
                        : 'opacity-75 hover:opacity-100 hover:bg-[#FAF7EE]'
                    }`}
                  >
                    <img
                      src={item.fruitPieces[0]}
                      alt={item.shortName}
                      className="h-5 w-5 object-contain sm:h-6 sm:w-6"
                    />
                  </button>
                );
              })}

              <button
                onClick={handleNext}
                aria-label="Next flavour"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#0D4A2B] transition hover:bg-[#F2F6EC] sm:h-8 sm:w-8 cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>

            <button
              onClick={handleNext}
              style={{ backgroundColor: flavor.theme.pillAccentBg }}
              className="pointer-events-auto group inline-flex items-center gap-2 rounded-full py-1.5 pr-1.5 pl-4 text-xs font-extrabold text-[#0D4A2B] shadow-md transition hover:brightness-105 active:scale-[0.98] sm:gap-3 sm:py-2.5 sm:pr-2.5 sm:pl-5 sm:text-sm cursor-pointer"
            >
              Change flavour
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D4A2B] text-white transition-transform group-hover:translate-x-0.5 sm:h-8 sm:w-8">
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </button>
          </div>

          {/* Subtle Full-Screen Scroll-Brake Progress Indicator */}
          <div className="relative z-10 mx-auto mt-2 flex items-center gap-2.5 opacity-75">
            <div className="h-1 w-20 overflow-hidden rounded-full bg-[#0D4A2B]/15">
              <motion.div
                style={{ scaleX: brakeBarScale, transformOrigin: 'left' }}
                className="h-full w-full rounded-full bg-[#0D4A2B]"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
