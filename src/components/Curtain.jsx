import { useEffect, useState } from 'react';

const OPEN_DELAY_MS = 700;
const TOTAL_DURATION_MS = 4700;

// Each half of the curtain is a row of velvet folds. Slightly uneven widths stop it looking
// like a pattern. The half starts a little off screen so the swaying hem never shows a gap.
const FOLD_WIDTHS = [1, 0.86, 1.14, 0.94, 1.1, 0.9, 1.06, 1, 0.88, 1.12, 0.96, 1.08, 0.92, 1.04];
const HALF_START_VW = -6;
const HALF_WIDTH_VW = 56.5; // reaches just past the middle so the halves overlap
const GATHERED_SCALE = 0.3; // how tightly the folds bunch up at the side

// Lays out `count` folds across one half. Phones get fewer, wider folds so the velvet still
// reads as fabric rather than pinstripes.
function layoutFolds(count) {
  const weights = FOLD_WIDTHS.slice(0, count);
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.reduce((list, weight, index) => {
    const left = index ? list[index - 1].left + list[index - 1].width : 0;
    const width = (weight / totalWeight) * HALF_WIDTH_VW;
    // Folds nearest the middle are pulled first; the ones at the side follow.
    const delay = ((count - 1 - index) / (count - 1)) * 0.28;
    return [...list, { left, width, delay }];
  }, []);
}

const foldCountForScreen = () =>
  Math.max(6, Math.min(FOLD_WIDTHS.length, Math.round(window.innerWidth / 105)));

// Wavy bottom edge of the top valance, drawn right to left on a 100 x 24 canvas.
const VALANCE_EDGE =
  'M100 8 C96 12 92 14 88 13 C86 12 85 9 84 11 C80 15 76 16 70 13 C66 11 62 9 58 13 ' +
  'C52 19 46 21 40 18 C34 15 30 11 26 11 C22 11 20 12 18 9 C16 6 12 6 8 9 C5 10 2 9 0 10';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function CurtainHalf({ side, folds }) {
  return (
    <div className={`curtain-half curtain-half-${side}`}>
      <div className="curtain-exit">
        <div className="curtain-sway">
          {folds.map((fold, index) => (
            <div
              key={index}
              className="curtain-fold"
              style={{
                left: `${HALF_START_VW + fold.left}vw`,
                width: `${fold.width + 0.15}vw`,
                '--gather-x': `${-(1 - GATHERED_SCALE) * fold.left}vw`,
                '--gather-scale': GATHERED_SCALE,
                '--delay': `${fold.delay}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// The top valance: a red band with a wavy, gold-edged bottom.
function Valance() {
  return (
    <svg className="curtain-valance" viewBox="0 0 100 24" preserveAspectRatio="none">
      <defs>
        <linearGradient id="curtain-valance-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a050a" />
          <stop offset="1" stopColor="#8c1120" />
        </linearGradient>
      </defs>
      <path d={`${VALANCE_EDGE} V0 H100 Z`} fill="url(#curtain-valance-fill)" />
      <path
        d={VALANCE_EDGE}
        fill="none"
        stroke="#d7b66d"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// Red velvet stage curtain that opens when the site first loads, then removes itself.
// The folds bunch up at the sides as they're drawn, the hem sways behind the top, and the
// gathered drapes and valance then clear the screen.
export default function Curtain() {
  const [isMounted, setIsMounted] = useState(() => !prefersReducedMotion());
  const [isOpen, setIsOpen] = useState(false);
  const [folds] = useState(() => layoutFolds(foldCountForScreen()));

  useEffect(() => {
    if (!isMounted) return undefined;

    document.body.classList.add('curtain-active');
    const openTimer = setTimeout(() => setIsOpen(true), OPEN_DELAY_MS);
    const removeTimer = setTimeout(() => setIsMounted(false), TOTAL_DURATION_MS);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(removeTimer);
      document.body.classList.remove('curtain-active');
    };
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <div className={`curtain ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
      <CurtainHalf side="left" folds={folds} />
      <CurtainHalf side="right" folds={folds} />
      <div className="curtain-spotlight" />
      <Valance />
    </div>
  );
}
