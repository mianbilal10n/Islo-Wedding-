import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#A8874E] via-[#E5D3A5] to-[#C6A46A] origin-left z-[70] pointer-events-none"
    />
  );
}

export function CustomCursor() {
  const { lang, isRtl } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'view' | 'interactive'>('default');
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let rafId = 0;
    const update = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.22;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(update);
    };
    rafId = window.requestAnimationFrame(update);

    const handleMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target.closest('a, button, [role="button"], input, select, textarea')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  const viewText = lang === 'ur' ? 'دیکھیں' : 'View';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`fixed top-0 left-0 z-[80] pointer-events-none hidden lg:flex items-center justify-center rounded-full transition-[width,height,opacity,background-color,border-color] duration-200 ease-out ${
        !visible ? 'opacity-0' : 'opacity-100'
      } ${
        mode === 'view'
          ? 'w-16 h-16 bg-[#211C19]/85 border border-[#C6A46A] text-[#FAF7F0] backdrop-blur-xs shadow-lg'
          : mode === 'interactive'
            ? 'w-9 h-9 border border-[#C6A46A] bg-[#C6A46A]/15'
            : 'w-5 h-5 border border-[#C6A46A]/70 bg-transparent'
      }`}
    >
      {mode === 'view' && (
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#E5D3A5]">
          {viewText}
        </span>
      )}
    </div>
  );
}
