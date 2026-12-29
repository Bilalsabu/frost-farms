import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

/**
 * Curated evenly-spread starting positions matching the balanced showcase alignment.
 */
const INITIAL_PARTICLE_SLOTS = [
  { slotKey: 1, pieceIdx: 0, xPct: 10, yPct: 14, burstX: 220, burstY: 160, parallax: 340, size: 84, dur: 5.8, delay: 0.0, rot: -16, dx: 10, dy: -16 },
  { slotKey: 2, pieceIdx: 1, xPct: 34, yPct: 23, burstX: 90, burstY: 120, parallax: 260, size: 78, dur: 6.4, delay: 0.04, rot: 14, dx: -10, dy: -14 },
  { slotKey: 3, pieceIdx: 2, xPct: 61, yPct: 27, burstX: -90, burstY: 110, parallax: 300, size: 74, dur: 5.5, delay: 0.08, rot: -12, dx: 12, dy: 14 },
  { slotKey: 4, pieceIdx: 1, xPct: 84, yPct: 11, burstX: -220, burstY: 160, parallax: 380, size: 92, dur: 6.2, delay: 0.03, rot: 18, dx: -12, dy: -16 },
  { slotKey: 5, pieceIdx: 3, xPct: 34, yPct: 62, burstX: 100, burstY: -60, parallax: 240, size: 68, dur: 5.2, delay: 0.12, rot: 28, dx: 8, dy: 12 },
  { slotKey: 6, pieceIdx: 2, xPct: 58, yPct: 66, burstX: -85, burstY: -75, parallax: 290, size: 82, dur: 6.0, delay: 0.1, rot: -20, dx: -10, dy: 14 },
  { slotKey: 7, pieceIdx: 0, xPct: 15, yPct: 79, burstX: 200, burstY: -150, parallax: 360, size: 94, dur: 6.6, delay: 0.07, rot: 12, dx: 12, dy: -14 },
  { slotKey: 8, pieceIdx: 1, xPct: 77, yPct: 77, burstX: -190, burstY: -140, parallax: 320, size: 96, dur: 5.9, delay: 0.06, rot: -14, dx: -14, dy: -14 },
  { slotKey: 9, pieceIdx: 3, xPct: 90, yPct: 26, burstX: -230, burstY: 10, parallax: 400, size: 64, dur: 5.4, delay: 0.14, rot: -24, dx: -8, dy: 12 },
];

function buildInitialParticles(flavorId) {
  return INITIAL_PARTICLE_SLOTS.map((slot) => ({
    ...slot,
    uid: `${flavorId}-init-${slot.slotKey}`,
    isSpawned: false,
  }));
}

const MOBILE_PARTICLE_POSITIONS = [
  { xPct: 7, yPct: 10 },
  { xPct: 24, yPct: 22 },
  { xPct: 72, yPct: 18 },
  { xPct: 86, yPct: 9 },
  { xPct: 10, yPct: 35 },
  { xPct: 78, yPct: 34 },
  { xPct: 20, yPct: 43 },
  { xPct: 82, yPct: 44 },
  { xPct: 85, yPct: 23 },
];

/**
 * Picks a random open screen position away from center pouch, text, stats, controls,
 * and existing fruit pieces so each spawned piece lands cleanly somewhere visible.
 */
function createRandomSpawnedParticle(flavorId, piecePoolSize, existingParticles, seq, isMobile = false) {
  const safePool = Math.max(1, piecePoolSize);
  let xPct = isMobile ? 14 : 22;
  let yPct = isMobile ? 22 : 18;

  for (let attempt = 0; attempt < 36; attempt++) {
    const cx = isMobile ? 5 + Math.random() * 86 : 6 + Math.random() * 82;
    const cy = isMobile ? 8 + Math.random() * 35 : 8 + Math.random() * 75;

    if (isMobile) {
      // Strictly keep around the package (left/right edges in upper half, above details)
      const inCenterPouch = cx > 28 && cx < 68 && cy > 12;
      if (inCenterPouch) continue;
    } else {
      const inCenterPouch = cx > 36 && cx < 61 && cy > 22 && cy < 70;
      const inLeftCopy = cx > 4 && cx < 30 && cy > 26 && cy < 72;
      const inRightStats = cx > 65 && cx < 92 && cy > 30 && cy < 68;
      const inBottomBar = cx > 24 && cx < 74 && cy > 79;
      const inTopPills = (cx < 20 || cx > 78) && cy < 13;

      if (inCenterPouch || inLeftCopy || inRightStats || inBottomBar || inTopPills) {
        continue;
      }
    }

    const tooClose = existingParticles.some(
      (p) => Math.hypot(p.xPct - cx, p.yPct - cy) < (isMobile ? 10 : 12)
    );
    if (!tooClose || attempt === 35) {
      xPct = cx;
      yPct = cy;
      break;
    }
  }

  return {
    uid: `${flavorId}-spawn-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    pieceIdx: Math.floor(Math.random() * safePool),
    xPct,
    yPct,
    burstX: 0,
    burstY: 0,
    parallax: 300,
    size: Math.round(64 + Math.random() * 32),
    dur: 5.0 + Math.random() * 1.8,
    delay: 0,
    rot: Math.round((Math.random() - 0.5) * 48),
    dx: (Math.random() - 0.5) * 20,
    dy: (Math.random() - 0.5) * 20,
    isSpawned: true,
  };
}

/**
 * Floating realistic photographic cut-fruit pieces & botanical leaves:
 * - Initially & on flavour changes, evenly aligned in curated balanced positions
 *   with layered horizontal parallax + motion blur transitions.
 * - Clicking a LEAF (pieceIdx === 3) sends it flying OUT of the section;
 *   clicking a FRUIT (pieceIdx 0..2) sends it flying INTO the center package.
 * - Both play a whoosh sound and spawn a new random piece somewhere on the screen.
 */
export default function FruitParticles({
  flavorId,
  fruitPieces = [],
  direction = 1,
  switchCount = 0,
  mouseOffset = { x: 0, y: 0 },
  onParticleClick,
  onParticleArrive,
}) {
  const containerRef = useRef(null);
  const activeFlavorRef = useRef(flavorId);
  const spawnSeqRef = useRef(0);
  const timersRef = useRef([]);
  const isInView = useInView(containerRef, { once: false, amount: 0.18 });
  const [stageSize, setStageSize] = useState({ width: 1280, height: 760 });
  const [particles, setParticles] = useState(() => buildInitialParticles(flavorId));

  // Track showcase stage dimensions for exact center-pouch target vectors
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Reset to evenly aligned slots whenever flavour changes
  useEffect(() => {
    activeFlavorRef.current = flavorId;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setParticles(buildInitialParticles(flavorId));
  }, [flavorId]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleClickParticle = (e, clickedSlot) => {
    e.stopPropagation();
    const clickFlavor = flavorId;
    const isLeaf = clickedSlot.pieceIdx === 3;

    setParticles((prev) => prev.filter((item) => item.uid !== clickedSlot.uid));
    onParticleClick?.(isLeaf);

    const timer = setTimeout(() => {
      if (activeFlavorRef.current !== clickFlavor) return;
      if (!isLeaf) {
        onParticleArrive?.();
      }
      spawnSeqRef.current += 1;
      setParticles((prev) => [
        ...prev,
        createRandomSpawnedParticle(
          clickFlavor,
          fruitPieces.length,
          prev,
          spawnSeqRef.current,
          stageSize.width < 640
        ),
      ]);
    }, 260);

    timersRef.current.push(timer);
  };

  const isSwitching = switchCount > 0;

  const isMobile = stageSize.width < 640;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[9] overflow-hidden"
      aria-hidden="true"
    >
      {/* Outer flavour-switch layered parallax group transition */}
      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={flavorId}
          custom={direction}
          initial={
            isSwitching
              ? { x: direction * 260, opacity: 0, filter: 'blur(12px)' }
              : { opacity: 1 }
          }
          animate={{
            x: 0,
            opacity: 1,
            filter: 'blur(0px)',
            transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={{
            x: -direction * 260,
            opacity: 0,
            filter: 'blur(14px)',
            transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
          }}
          className="pointer-events-none absolute inset-0"
        >
          {/* Inner AnimatePresence: leaves go out of section; fruits go into the center packet */}
          <AnimatePresence>
            {particles.map((slot, idx) => {
              const src = fruitPieces[slot.pieceIdx % fruitPieces.length];
              if (!src) return null;

              const isLeaf = slot.pieceIdx === 3;
              const renderSize = isMobile ? Math.round(slot.size * 0.54) : slot.size;

              // On mobile, keep initial particles strictly around the upper package (never over details/stats/slider)
              const mobileSpot =
                isMobile && !slot.isSpawned
                  ? MOBILE_PARTICLE_POSITIONS[idx % MOBILE_PARTICLE_POSITIONS.length]
                  : null;
              const posXPct = mobileSpot ? mobileSpot.xPct : slot.xPct;
              const posYPct = mobileSpot
                ? mobileSpot.yPct
                : isMobile
                ? Math.min(44, slot.yPct)
                : slot.yPct;

              // Vector into the center package (used when clicking a fruit)
              const dxToPkg =
                stageSize.width * 0.5 -
                ((posXPct / 100) * stageSize.width + renderSize / 2);
              const dyToPkg =
                stageSize.height * (isMobile ? 0.3 : 0.48) -
                ((posYPct / 100) * stageSize.height + renderSize / 2);

              // Outward vector out of the section (used when clicking a leaf)
              const vx = posXPct - 50;
              const vy = posYPct - (isMobile ? 30 : 48);
              const len = Math.hypot(vx, vy) || 1;
              const nx = vx / len;
              const ny = vy / len;
              const outDist = Math.max(stageSize.width, stageSize.height) * 0.72;
              const dxOut = nx * outDist;
              const dyOut = ny * outDist;

              return (
                <motion.button
                  type="button"
                  key={slot.uid}
                  onClick={(e) => handleClickParticle(e, slot)}
                  style={{
                    left: `${posXPct}%`,
                    top: `${posYPct}%`,
                    width: renderSize,
                    height: renderSize,
                  }}
                  className="pointer-events-auto absolute cursor-pointer rounded-full bg-transparent p-0 focus:outline-none will-change-transform"
                  initial={
                    slot.isSpawned
                      ? {
                          opacity: 0,
                          scale: 0.16,
                          rotate: slot.rot - 35,
                          filter: 'blur(6px)',
                        }
                      : isSwitching
                      ? {
                          opacity: 0,
                          scale: 0.85,
                          rotate: slot.rot + direction * 18,
                          filter: 'blur(6px)',
                        }
                      : {
                          opacity: 0,
                          scale: 0.2,
                          x: slot.burstX,
                          y: slot.burstY,
                          rotate: slot.rot - 42,
                          filter: 'blur(4px)',
                        }
                  }
                  animate={
                    isInView || slot.isSpawned
                      ? {
                          opacity: 0.96,
                          scale: 1,
                          x: 0,
                          y: 0,
                          rotate: slot.rot,
                          filter: 'blur(0px)',
                        }
                      : {
                          opacity: 0,
                          scale: 0.25,
                          x: slot.burstX,
                          y: slot.burstY,
                          rotate: slot.rot - 35,
                          filter: 'blur(6px)',
                        }
                  }
                  exit={
                    isLeaf
                      ? {
                          opacity: 0,
                          scale: 1.15,
                          x: dxOut,
                          y: dyOut,
                          rotate: slot.rot + (nx >= 0 ? 80 : -80),
                          filter: 'blur(12px)',
                          transition: {
                            duration: 0.42,
                            ease: [0.4, 0, 1, 1],
                          },
                        }
                      : {
                          opacity: 0,
                          scale: 0.12,
                          x: dxToPkg,
                          y: dyToPkg,
                          rotate: slot.rot + 95,
                          filter: 'blur(10px)',
                          transition: {
                            duration: 0.4,
                            ease: [0.55, 0.05, 0.72, 0.22],
                          },
                        }
                  }
                  transition={{
                    duration: slot.isSpawned ? 0.52 : isSwitching ? 0.45 : 0.7,
                    ease: slot.isSpawned ? [0.16, 1, 0.3, 1] : [0.22, 1, 0.36, 1],
                    delay: slot.isSpawned ? 0 : slot.delay,
                  }}
                >
                  {/* Continuous Gentle Float + Mouse Parallax + Hover Feedback */}
                  <motion.div
                    whileHover={{ scale: 1.14 }}
                    whileTap={{ scale: 0.88 }}
                    className="h-full w-full drop-shadow-[0_14px_20px_rgba(13,74,43,0.18)]"
                    animate={{
                      x: [
                        mouseOffset.x * 20,
                        mouseOffset.x * 20 + slot.dx,
                        mouseOffset.x * 20 - slot.dx * 0.6,
                        mouseOffset.x * 20,
                      ],
                      y: [
                        mouseOffset.y * 15,
                        mouseOffset.y * 15 + slot.dy,
                        mouseOffset.y * 15 + 5,
                        mouseOffset.y * 15,
                      ],
                      rotate: [0, 10, -8, 0],
                    }}
                    transition={{
                      x: { duration: slot.dur, delay: slot.delay, repeat: Infinity, ease: 'easeInOut' },
                      y: { duration: slot.dur, delay: slot.delay, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: slot.dur + 1, delay: slot.delay, repeat: Infinity, ease: 'easeInOut' },
                    }}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full select-none object-contain"
                      draggable={false}
                    />
                  </motion.div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
