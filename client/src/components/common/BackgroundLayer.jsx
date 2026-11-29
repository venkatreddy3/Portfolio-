import React, { useEffect, useRef } from 'react';

export const BackgroundLayer = () => {
  const layerRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!layerRef.current) return;
      layerRef.current.style.setProperty('--mx', `${e.clientX}px`);
      layerRef.current.style.setProperty('--my', `${e.clientY}px`);
    };
    const handleScroll = () => {
      if (!layerRef.current) return;
      layerRef.current.style.setProperty('--sy', `${window.scrollY * 0.08}px`);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {/* Visible Architectural Blueprint Grid */}
      <div className="absolute inset-0 bg-arch-grid" />

      {/* Warm Atmospheric Color Washes (theme-calibrated) */}
      <div
        className="bg-drift-slow absolute -top-28 -left-24 w-[540px] h-[540px] rounded-full blur-[105px]"
        style={{
          background:
            'radial-gradient(circle, var(--bg-wash-primary) 0%, rgba(255,140,66,0.14) 48%, transparent 72%)',
        }}
      />
      <div
        className="bg-drift-reverse absolute top-[30%] -right-28 w-[520px] h-[520px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, var(--bg-wash-secondary) 0%, transparent 72%)',
        }}
      />
      <div
        className="bg-drift-slow absolute -bottom-36 left-[18%] w-[560px] h-[560px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, var(--bg-wash-primary) 0%, transparent 72%)',
        }}
      />

      {/* Interactive Cursor Spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(200px circle at var(--mx, 55%) var(--my, 25%), var(--bg-spotlight), transparent 68%)',
        }}
      />

      {/* Floating Geometric Wireframe Shapes (Scroll Parallax) */}
      <div
        className="absolute inset-0"
        style={{
          transform: 'translateY(calc(var(--sy, 0px) * -0.5))',
          opacity: 'var(--bg-wire-opacity)',
        }}
      >
        <div
          className="hidden md:block absolute top-24 right-[8%] w-56 h-56 rounded-[2.5rem] border-[1.5px] border-dashed rotate-12"
          style={{ borderColor: 'var(--accent)' }}
        />
        <div
          className="hidden md:block absolute top-[44%] left-[4%] w-40 h-40 rounded-full border-[1.5px]"
          style={{ borderColor: 'var(--border-strong)' }}
        />
        <div
          className="hidden lg:block absolute bottom-[18%] right-[12%] w-48 h-48 border-[1.5px] rotate-45"
          style={{
            borderColor: 'var(--lime)',
            clipPath: 'polygon(14% 0%, 100% 0%, 100% 86%, 86% 100%, 0% 100%, 0% 14%)',
          }}
        />
      </div>

      {/* Crisp SVG Orbital Arcs, Contours & Registration Crosshairs */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 'var(--bg-vector-opacity)' }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <circle cx="1190" cy="170" r="320" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="6 8" />
        <circle cx="1190" cy="170" r="200" stroke="var(--accent)" strokeWidth="1.2" strokeOpacity="0.65" />
        <circle cx="200" cy="730" r="360" stroke="var(--border-strong)" strokeWidth="1.2" />
        <circle cx="200" cy="730" r="240" stroke="var(--accent)" strokeWidth="1.1" strokeOpacity="0.5" strokeDasharray="4 10" />
        <path
          d="M-80 540 C 280 410, 520 690, 880 510 C 1140 380, 1320 460, 1540 360"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <path
          d="M-60 580 C 300 450, 540 730, 900 550 C 1160 420, 1340 500, 1560 400"
          stroke="var(--accent)"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
        <g stroke="var(--border-strong)" strokeWidth="1.4">
          <path d="M110 140 h14 M117 133 v14" />
          <path d="M1320 690 h14 M1327 683 v14" />
          <path d="M715 210 h14 M722 203 v14" />
        </g>
      </svg>

      {/* Tactile Film/Paper Grain */}
      <div className="bg-grain-layer absolute inset-0" />
    </div>
  );
};
