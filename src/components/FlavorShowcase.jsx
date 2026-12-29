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
          className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-6 py-8 shadow-[0_24px_70px_-20px_rgba(13,74,43,0.16)] transition-colors duration-700 sm:px-12 sm:py-10 lg:px-16"
        >
          {/* Layer 1: Giant Background Watermark (Slow Parallax + Blur) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-16 select-none text-center sm:top-12"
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
                className="block font-display text-[19vw] leading-none font-black tracking-tighter uppercase lg:text-[210px]"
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
            <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold text-[#0D4A2B] shadow-2xs backdrop-blur-md">
              Flavour {activeIndex + 1} / {flavors.length}
            </span>

            <button
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute whoosh sound' : 'Mute whoosh sound'}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#0D4A2B] shadow-2xs ring-1 ring-black/5 backdrop-blur-md transition hover:bg-white cursor-pointer"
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
          <div className="pointer-events-none relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-8">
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
                  className="pointer-events-auto max-w-sm"
                >
                  <h2 className="font-display text-4xl font-black tracking-tight text-[#0D4A2B] sm:text-5xl">
                    {flavor.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed font-medium text-[#2E4F3B] sm:text-base">
                    {flavor.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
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

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <span className="font-display text-3xl font-black text-[#0D4A2B]">
                      ₹{flavor.price}
                    </span>

                    <button
                      onClick={() => onAddToCart(flavor)}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#0D4A2B] py-3 pr-3 pl-6 text-sm font-bold text-white shadow-lg transition hover:bg-[#093820] active:scale-[0.98] cursor-pointer"
                    >
                      Add to cart
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0D4A2B] transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-3.5 w-3.5" />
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
                      className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 bg-white/20 blur-[2px]"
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
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                      src={flavor.pouchImage}
                      alt={flavor.name}
                      draggable={false}
                      className="relative z-10 h-[320px] w-auto object-contain drop-shadow-[0_28px_30px_rgba(13,74,43,0.22)] sm:h-[400px]"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Layer 4b: Right 2x2 White Stat Cards */}
            <div className="order-3 overflow-hidden lg:col-span-4 lg:flex lg:justify-end">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`stats-${flavor.id}`}
                  custom={direction}
                  variants={LAYER_VARIANTS.rightStats}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="pointer-events-auto grid w-full max-w-[340px] grid-cols-2 gap-3.5"
                >
                  {flavor.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[24px] bg-white/90 px-5 py-5 shadow-[0_12px_28px_rgba(13,74,43,0.06)] ring-1 ring-white backdrop-blur-md"
                    >
                      <p className="font-display text-2xl font-black text-[#0D4A2B] sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#5C7866]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Center Controls: Swatch Selector Pill + "Change flavour ->" Button */}
          <div className="pointer-events-none relative z-20 mt-4 flex flex-wrap items-center justify-center gap-3">
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-white/92 p-1.5 shadow-md ring-1 ring-black/5 backdrop-blur-md">
              <button
                onClick={handlePrev}
                aria-label="Previous flavour"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#0D4A2B] transition hover:bg-[#F2F6EC] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {flavors.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => handlePickDot(idx)}
                    title={item.name}
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full p-1 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0D4A2B]/10 ring-2 ring-[#0D4A2B] scale-110'
                        : 'opacity-75 hover:opacity-100 hover:bg-[#FAF7EE]'
                    }`}
                  >
                    <img
                      src={item.fruitPieces[0]}
                      alt={item.shortName}
                      className="h-6 w-6 object-contain"
                    />
                  </button>
                );
              })}

              <button
                onClick={handleNext}
                aria-label="Next flavour"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#0D4A2B] transition hover:bg-[#F2F6EC] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleNext}
              style={{ backgroundColor: flavor.theme.pillAccentBg }}
              className="pointer-events-auto group inline-flex items-center gap-3 rounded-full py-2.5 pr-2.5 pl-5 text-xs font-extrabold text-[#0D4A2B] shadow-md transition hover:brightness-105 active:scale-[0.98] sm:text-sm cursor-pointer"
            >
              Change flavour
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D4A2B] text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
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
