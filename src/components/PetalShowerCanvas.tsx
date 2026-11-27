import React, { useEffect, useRef } from 'react';
import { FloralThemeKey } from '../data/wardrobeData';

export interface PetalBurstSignal {
  id: number;
  intensity: 'grand' | 'gentle';
  theme: FloralThemeKey;
}

interface PetalShowerCanvasProps {
  activeTheme: FloralThemeKey;
  burstSignal: PetalBurstSignal | null;
}

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  rotation: number;
  rotationSpeed: number;
  tumble: number;
  tumbleSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  swirlTimer: number;
  toneIndex: number;
  spriteTheme: FloralThemeKey;
  opacity: number;
  shapeVariant: 0 | 1 | 2;
  isBurst: boolean;
}

interface GoldDustMote {
  x: number;
  y: number;
  vy: number;
  vx: number;
  radius: number;
  phase: number;
  opacity: number;
  isBurst: boolean;
}

const PETAL_PALETTES: Record<FloralThemeKey, Array<{ main: string; highlight: string }>> = {
  royal: [
    { main: '#B8797D', highlight: '#DDA9AD' },
    { main: '#D99EA4', highlight: '#F3CFD2' },
    { main: '#7B213C', highlight: '#A43A58' },
    { main: '#F6EADF', highlight: '#FFF8EE' },
    { main: '#D8B36C', highlight: '#F2D699' },
  ],
  mehendi: [
    { main: '#B8797D', highlight: '#E4B3B7' },
    { main: '#F6EADF', highlight: '#FFF8EE' },
    { main: '#A3BE91', highlight: '#D2E2C5' },
    { main: '#D99EA4', highlight: '#F3CFD2' },
    { main: '#D8B36C', highlight: '#F2D699' },
  ],
  haldi: [
    { main: '#E4A629', highlight: '#F9D67A' },
    { main: '#F4C64E', highlight: '#FFF1B8' },
    { main: '#FFF5DE', highlight: '#FFF8EE' },
    { main: '#D99EA4', highlight: '#F3CFD2' },
    { main: '#D8B36C', highlight: '#F2D699' },
  ],
  sangeet: [
    { main: '#D8B36C', highlight: '#F5DBA3' },
    { main: '#B8797D', highlight: '#E4B3B7' },
    { main: '#D99EA4', highlight: '#F4D4D7' },
    { main: '#7B213C', highlight: '#A43A58' },
    { main: '#F6EADF', highlight: '#FFF8EE' },
  ],
  wedding: [
    { main: '#8A213F', highlight: '#B53D5E' },
    { main: '#D99EA4', highlight: '#F4D4D7' },
    { main: '#B8797D', highlight: '#E1AEB2' },
    { main: '#F6EADF', highlight: '#FFF8EE' },
    { main: '#DFBC74', highlight: '#F7DFAA' },
  ],
  finale: [
    { main: '#D99EA4', highlight: '#F5D8DA' },
    { main: '#B8797D', highlight: '#E1AEB2' },
    { main: '#8A213F', highlight: '#B53D5E' },
    { main: '#F6EADF', highlight: '#FFF8EE' },
    { main: '#DFBC74', highlight: '#F7DFAA' },
  ],
};

// Offscreen sprite cache eliminates per-frame radial gradient allocations
const SPRITE_SIZE = 40;
const SPRITE_HALF = SPRITE_SIZE / 2;
const spriteCache = new Map<string, HTMLCanvasElement>();

function getPetalSprite(
  theme: FloralThemeKey,
  toneIndex: number,
  shapeVariant: 0 | 1 | 2
): HTMLCanvasElement | null {
  const key = `${theme}-${toneIndex}-${shapeVariant}`;
  const cached = spriteCache.get(key);
  if (cached) return cached;

  if (typeof document === 'undefined') return null;
  const off = document.createElement('canvas');
  off.width = SPRITE_SIZE;
  off.height = SPRITE_SIZE;
  const octx = off.getContext('2d');
  if (!octx) return null;

  const palette = PETAL_PALETTES[theme];
  const tone = palette[toneIndex % palette.length];
  const s = 14;

  octx.translate(SPRITE_HALF, SPRITE_HALF);
  const grad = octx.createRadialGradient(-s * 0.2, -s * 0.2, s * 0.1, 0, 0, s * 1.1);
  grad.addColorStop(0, tone.highlight);
  grad.addColorStop(1, tone.main);

  octx.fillStyle = grad;
  octx.beginPath();
  if (shapeVariant === 0) {
    octx.moveTo(0, -s * 0.85);
    octx.bezierCurveTo(s * 0.85, -s * 0.95, s * 1.05, s * 0.15, 0, s * 0.92);
    octx.bezierCurveTo(-s * 1.05, s * 0.15, -s * 0.85, -s * 0.95, 0, -s * 0.85);
  } else if (shapeVariant === 1) {
    octx.moveTo(0, -s * 0.9);
    octx.bezierCurveTo(s * 0.9, -s * 0.4, s * 0.75, s * 0.75, -s * 0.1, s * 0.9);
    octx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.65, -s * 0.55, 0, -s * 0.9);
  } else {
    octx.moveTo(-s * 0.15, -s * 0.78);
    octx.bezierCurveTo(s * 0.75, -s * 0.9, s * 0.95, s * 0.25, s * 0.15, s * 0.85);
    octx.bezierCurveTo(-s * 0.85, s * 0.45, -s * 0.9, -s * 0.55, -s * 0.15, -s * 0.78);
  }
  octx.closePath();
  octx.fill();

  spriteCache.set(key, off);
  return off;
}

function createPetal(
  width: number,
  height: number,
  theme: FloralThemeKey,
  options?: { spawnTop?: boolean; isBurst?: boolean; xOverride?: number; yOverride?: number }
): PetalParticle {
  const depth = 0.5 + Math.random() * 0.65;
  const isBurst = Boolean(options?.isBurst);

  return {
    x: options?.xOverride ?? Math.random() * width,
    y:
      options?.yOverride ??
      (options?.spawnTop ? -18 - Math.random() * 90 : Math.random() * height),
    vx: (Math.random() - 0.5) * (isBurst ? 0.95 : 0.32),
    vy: (isBurst ? 1.15 : 0.52) * depth + Math.random() * (isBurst ? 1.1 : 0.55),
    size: (6.2 + Math.random() * 6.5) * depth,
    depth,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.022,
    tumble: Math.random() * Math.PI * 2,
    tumbleSpeed: 0.018 + Math.random() * 0.025,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.016,
    swayAmp: (0.35 + Math.random() * 0.65) * depth,
    swirlTimer: Math.random() < 0.25 ? Math.random() * 120 : 0,
    toneIndex: Math.floor(Math.random() * 5),
    spriteTheme: theme,
    opacity: isBurst ? 0.78 : 0.42 + depth * 0.34,
    shapeVariant: Math.floor(Math.random() * 3) as 0 | 1 | 2,
    isBurst,
  };
}

function createGoldMote(
  width: number,
  height: number,
  options?: { spawnTop?: boolean; isBurst?: boolean; xOverride?: number; yOverride?: number }
): GoldDustMote {
  const isBurst = Boolean(options?.isBurst);
  return {
    x: options?.xOverride ?? Math.random() * width,
    y:
      options?.yOverride ??
      (options?.spawnTop ? -10 - Math.random() * 60 : Math.random() * height),
    vx: (Math.random() - 0.5) * (isBurst ? 0.8 : 0.2),
    vy: isBurst ? 0.7 + Math.random() * 0.9 : 0.28 + Math.random() * 0.42,
    radius: 0.9 + Math.random() * (isBurst ? 1.9 : 1.4),
    phase: Math.random() * Math.PI * 2,
    opacity: isBurst ? 0.85 : 0.45 + Math.random() * 0.35,
    isBurst,
  };
}

function drawPetalFromSprite(ctx: CanvasRenderingContext2D, p: PetalParticle) {
  const sprite = getPetalSprite(p.spriteTheme, p.toneIndex, p.shapeVariant);
  if (!sprite) return;

  const scaleFactor = p.size / 14;
  const tumbleX = 0.45 + 0.55 * Math.abs(Math.cos(p.tumble));

  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.scale(scaleFactor * tumbleX, scaleFactor);
  ctx.drawImage(sprite, -SPRITE_HALF, -SPRITE_HALF);
  ctx.restore();
}

export const PetalShowerCanvas: React.FC<PetalShowerCanvasProps> = ({
  activeTheme,
  burstSignal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<FloralThemeKey>(activeTheme);
  const petalsRef = useRef<PetalParticle[]>([]);
  const motesRef = useRef<GoldDustMote[]>([]);

  useEffect(() => {
    themeRef.current = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    if (!burstSignal) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isGrand = burstSignal.intensity === 'grand';
    const count = isGrand ? 28 : 12;
    const moteCount = isGrand ? 22 : 9;

    for (let i = 0; i < count; i++) {
      const clusterCenter = i < 6 ? width * (0.25 + Math.random() * 0.5) : undefined;
      petalsRef.current.push(
        createPetal(width, height, burstSignal.theme, {
          spawnTop: true,
          isBurst: true,
          xOverride: clusterCenter
            ? clusterCenter + (Math.random() - 0.5) * 44
            : Math.random() * width,
          yOverride: -15 - Math.random() * (isGrand ? 160 : 80),
        })
      );
    }

    for (let i = 0; i < moteCount; i++) {
      motesRef.current.push(
        createGoldMote(width, height, {
          spawnTop: false,
          isBurst: true,
          xOverride: width * (0.18 + Math.random() * 0.64),
          yOverride: height * (0.12 + Math.random() * 0.65),
        })
      );
    }
  }, [burstSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const ambientPetalCount = width < 640 ? 20 : 32;
    const ambientMoteCount = width < 640 ? 10 : 18;

    petalsRef.current = Array.from({ length: ambientPetalCount }, () =>
      createPetal(width, height, themeRef.current)
    );
    const clusterX = width * 0.35;
    for (let i = 0; i < 3; i++) {
      petalsRef.current.push(
        createPetal(width, height, themeRef.current, {
          xOverride: clusterX + (i - 1) * 18,
          yOverride: 40 + i * 16,
        })
      );
    }

    motesRef.current = Array.from({ length: ambientMoteCount }, () =>
      createGoldMote(width, height)
    );

    const drawStaticReducedFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of petalsRef.current.slice(0, 12)) {
        drawPetalFromSprite(ctx, p);
      }
    };

    const render = () => {
      if (document.hidden || motionQuery.matches) {
        animationId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Update & draw golden dust particles (soft glow without expensive shadowBlur)
      const nextMotes: GoldDustMote[] = [];
      for (const m of motesRef.current) {
        m.phase += 0.035;
        m.x += m.vx + Math.sin(m.phase) * 0.16;
        m.y += m.vy;

        if (m.y > height + 12) {
          if (m.isBurst) continue;
          nextMotes.push(createGoldMote(width, height, { spawnTop: true }));
          continue;
        }

        const twinkle = 0.55 + 0.45 * Math.sin(m.phase * 1.4);
        const alpha = m.opacity * twinkle;

        ctx.globalAlpha = alpha * 0.28;
        ctx.fillStyle = '#E9C178';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#FFF3CE';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();

        if (m.isBurst) {
          m.opacity *= 0.992;
          if (m.opacity < 0.06) continue;
        }
        nextMotes.push(m);
      }
      ctx.globalAlpha = 1;
      motesRef.current = nextMotes;

      // Update & draw multi-depth rose petals using cached sprites
      const nextPetals: PetalParticle[] = [];
      for (const p of petalsRef.current) {
        p.swayPhase += p.swaySpeed;
        p.rotation += p.rotationSpeed;
        p.tumble += p.tumbleSpeed;

        let swirlOffset = 0;
        if (p.swirlTimer > 0) {
          p.swirlTimer -= 1;
          swirlOffset = Math.cos(p.swayPhase * 2.1) * 0.65;
          p.rotation += 0.015;
        }

        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp + swirlOffset;
        p.y += p.vy;

        if (p.y > height + 24) {
          if (p.isBurst) continue;
          nextPetals.push(createPetal(width, height, themeRef.current, { spawnTop: true }));
          continue;
        }

        if (p.x < -30) p.x = width + 24;
        if (p.x > width + 30) p.x = -24;

        drawPetalFromSprite(ctx, p);
        nextPetals.push(p);
      }

      petalsRef.current =
        nextPetals.length > 84 ? nextPetals.slice(nextPetals.length - 84) : nextPetals;

      animationId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (motionQuery.matches) {
        if (animationId) {
          window.cancelAnimationFrame(animationId);
          animationId = 0;
        }
        drawStaticReducedFrame();
        return;
      }
      if (!document.hidden && !animationId) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      } else if (!document.hidden) {
        startLoop();
      }
    };

    startLoop();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', startLoop);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', startLoop);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
};
