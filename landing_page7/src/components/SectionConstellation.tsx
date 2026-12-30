import React, { memo } from 'react';
import { CONSTELLATIONS, PHILOSOPHER_CONSTELLATIONS } from './AtmosphereCanvas';

/**
 * Plano mais fundo de cada página: a constelação do próprio filósofo, ao longe,
 * atrás do retrato. É a mesma que se abre com →, por isso abri-la passa a ser
 * uma aproximação a algo que já lá estava.
 *
 * As linhas ligam-se à medida que a página chega ao centro (stroke-dashoffset
 * em função de --d). Só CSS: sem estado, sem rAF próprio.
 */
export const SectionConstellation = memo<{ name: string }>(({ name }) => {
  const index = PHILOSOPHER_CONSTELLATIONS[name];
  if (index === undefined) return null;
  const { color, stars, edges } = CONSTELLATIONS[index];

  return (
    <svg
      className="section-constellation"
      viewBox="-1 -1 2 2"
      aria-hidden="true"
      focusable="false"
      style={{ color: `rgb(${color})` }}
    >
      <defs>
        <radialGradient id={`halo-${index}`}>
          <stop offset="0" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      {edges.map(([from, to], i) => (
        <line
          key={i}
          pathLength={1}
          x1={stars[from].x}
          y1={stars[from].y}
          x2={stars[to].x}
          y2={stars[to].y}
        />
      ))}
      {stars.map((star, i) => {
        // Magnitude menor = estrela mais brilhante = ponto maior.
        const r = 0.0085 - star.mag * 0.0011;
        return (
          <g key={i}>
            <circle cx={star.x} cy={star.y} r={(r * 5).toFixed(4)} fill={`url(#halo-${index})`} />
            <circle className="core" cx={star.x} cy={star.y} r={r.toFixed(4)} />
          </g>
        );
      })}
    </svg>
  );
});
SectionConstellation.displayName = 'SectionConstellation';
