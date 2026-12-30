import React, { memo } from 'react';

type ShapeKind = 'geometric' | 'organic' | 'line-v' | 'line-h' | 'bokeh';

interface DepthShape {
  kind: ShapeKind;
  /** Posição inicial, em % do ecrã. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** Fração do scroll: < 1 fica para trás do texto, > 1 passa à frente dele. */
  speed: number;
  radius?: string;
  rotate?: number;
  opacity: number;
}

// As mesmas formas de sempre (quadrados, manchas, linhas), agora cada uma na
// sua distância: as mais lentas são menores e mais ténues.
const BACK_SHAPES: DepthShape[] = [
  { kind: 'geometric', left: 46, top: 18, width: 54, height: 54, speed: 0.08, radius: '8px', rotate: 24, opacity: 0.5 },
  { kind: 'organic', left: 68, top: 70, width: 110, height: 110, speed: 0.12, opacity: 0.6 },
  { kind: 'line-h', left: 30, top: 84, width: 130, height: 1, speed: 0.14, opacity: 0.6 },
  { kind: 'geometric', left: 84, top: 26, width: 92, height: 92, speed: 0.22, radius: '50%', opacity: 0.7 },
  { kind: 'organic', left: 10, top: 52, width: 170, height: 170, speed: 0.28, rotate: 15, opacity: 0.8 },
  { kind: 'line-v', left: 58, top: 38, width: 1, height: 150, speed: 0.34, opacity: 0.8 },
  { kind: 'geometric', left: 62, top: 88, width: 128, height: 128, speed: 0.46, radius: '16px', rotate: 12, opacity: 0.85 },
  { kind: 'line-h', left: 76, top: 58, width: 200, height: 2, speed: 0.56, opacity: 0.9 },
];

// Primeiro plano: só nas margens, para nunca pousar em cima do que se lê.
const FRONT_SHAPES: DepthShape[] = [
  { kind: 'bokeh', left: -7, top: 78, width: 300, height: 300, speed: 1.35, opacity: 0.7 },
  { kind: 'bokeh', left: 88, top: 8, width: 250, height: 250, speed: 1.55, opacity: 0.6 },
  { kind: 'line-v', left: 97, top: 60, width: 3, height: 340, speed: 1.9, opacity: 0.6 },
  { kind: 'bokeh', left: 45, top: 132, width: 190, height: 190, speed: 1.75, opacity: 0.35 },
];

const SHAPES = { back: BACK_SHAPES, front: FRONT_SHAPES };

const KIND_CLASS: Record<ShapeKind, string> = {
  geometric: 'geometric-shape',
  organic: 'organic-blob',
  'line-v': 'ethereal-line ethereal-line--v',
  'line-h': 'ethereal-line',
  bokeh: 'bokeh-shape',
};

const KIND_ANIMATION: Partial<Record<ShapeKind, string>> = {
  geometric: 'float-geometric',
  organic: 'float-organic',
  'line-v': 'float-line-v',
  'line-h': 'float-line-h',
};

// Folga acima e abaixo do ecrã: a forma dá a volta sempre fora de vista.
const WRAP_MARGIN = 360;

/** Chamado pelo loop rAF da página. Escreve só transforms; não lê layout. */
export const moveDepthShapes = (
  container: HTMLElement | null,
  motion: { sy: number; mx: number; my: number },
  viewportHeight: number
) => {
  if (!container) return;
  const shapes = SHAPES[container.dataset.plane as keyof typeof SHAPES];
  const span = viewportHeight + WRAP_MARGIN * 2;
  shapes.forEach((shape, i) => {
    const el = container.children[i] as HTMLElement | undefined;
    if (!el) return;
    const base = (shape.top / 100) * viewportHeight;
    const travelled = base - motion.sy * shape.speed + WRAP_MARGIN;
    const y = ((travelled % span) + span) % span - WRAP_MARGIN - base;
    const reach = shape.speed * 90;
    el.style.transform = `translate3d(${(motion.mx * reach).toFixed(1)}px, ${(y + motion.my * reach * 0.6).toFixed(1)}px, 0)`;
  });
};

export const resetDepthShapes = (container: HTMLElement | null) => {
  if (!container) return;
  Array.from(container.children).forEach((el) => (el as HTMLElement).style.removeProperty('transform'));
};

interface DepthShapesProps {
  plane: 'back' | 'front';
  containerRef: React.RefObject<HTMLDivElement>;
  prefersReducedMotion: boolean;
}

export const DepthShapes = memo<DepthShapesProps>(({ plane, containerRef, prefersReducedMotion }) => (
  <div ref={containerRef} className={`depth-shapes depth-shapes--${plane}`} data-plane={plane} aria-hidden="true">
    {SHAPES[plane].map((shape, i) => {
      const animation = KIND_ANIMATION[shape.kind];
      return (
        // Fora: paralaxe (JS). Dentro: a flutuação própria da forma (CSS).
        <div key={i} className="depth-shape" style={{ left: `${shape.left}%`, top: `${shape.top}%`, opacity: shape.opacity }}>
          <div
            className={`floating-element ${KIND_CLASS[shape.kind]}`}
            style={{
              position: 'relative',
              width: shape.width,
              height: shape.height,
              borderRadius: shape.radius,
              transform: shape.rotate ? `rotate(${shape.rotate}deg)` : undefined,
              animation: animation && !prefersReducedMotion ? `${animation} ${16 + i * 2}s ease-in-out infinite` : 'none',
            }}
          />
        </div>
      );
    })}
  </div>
));
DepthShapes.displayName = 'DepthShapes';
