import React, { memo } from 'react';

// Cada filósofo tem uma moldura com construção própria, ligada à sua obra: o
// templo, o Liceu, a mecânica cartesiana, a substância única, o fluxo, as
// doze categorias, a vontade, o império, a libertação, a escada, o salto.
export type FrameMotif =
  | 'academy' | 'lyceum' | 'mechanism' | 'unity' | 'empiricism' | 'critique'
  | 'will' | 'empire' | 'freedom' | 'language' | 'existence';

// Sistema de coordenadas comum: a foto ocupa (26,26)–(346,426), 320 × 400, e a
// moldura vive nos 26 à volta. Como a foto é sempre 4:5, o SVG nunca distorce.
const W = 372;
const H = 452;
const VIEW_BOX = `0 0 ${W} ${H}`;
const HOLE = 23; // a moldura morde 3 unidades da foto: nunca se vê uma fresta

const rounded = (inset: number, r: number) => {
  const x2 = W - inset;
  const y2 = H - inset;
  return `M${inset + r} ${inset}H${x2 - r}Q${x2} ${inset} ${x2} ${inset + r}V${y2 - r}Q${x2} ${y2} ${x2 - r} ${y2}H${inset + r}Q${inset} ${y2} ${inset} ${y2 - r}V${inset + r}Q${inset} ${inset} ${inset + r} ${inset}Z`;
};
const range = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Régua maciça à volta da foto: metal com um biselado claro e outro escuro. */
const Band: React.FC<{ id: string; fill?: 'metal' | 'dark'; outer?: number; r?: number; inner?: number }> = ({
  id, fill = 'metal', outer = 2, r = 10, inner = 6,
}) => (
  <>
    <path d={rounded(outer, r) + rounded(HOLE, inner)} fillRule="evenodd" fill={fill === 'metal' ? `url(#${id})` : '#100c12'} />
    <path d={rounded(outer + 0.8, r)} className="frame-light" />
    <path d={rounded(HOLE - 1, inner)} className="frame-metal" strokeWidth={2} />
    <path d={rounded(HOLE + 1, inner)} className="frame-shade" />
  </>
);

const FrontArt: React.FC<{ motif: FrameMotif; id: string }> = ({ motif, id }) => {
  switch (motif) {
    // Platão: cerâmica ática. Meandro dourado sobre verniz negro.
    case 'academy': {
      const key = (n: number, step: number) =>
        `M0 14.5H${n * step}` + range(n).map((i) => `M${i * step} 14.5V0H${i * step + step - 4}V10.5H${i * step + 4.5}V5H${i * step + step - 8.5}`).join('');
      const h = key(20, 16.6);
      const v = key(24, 17.17);
      return (
        <>
          <Band id={id} fill="dark" r={3} inner={2} />
          <g className="frame-metal" strokeWidth={1.7}>
            <path d={h} transform="translate(20 3)" />
            <path d={h} transform={`translate(${W - 20} ${H - 3}) rotate(180)`} />
            <path d={v} transform={`translate(3 ${H - 20}) rotate(-90)`} />
            <path d={v} transform={`translate(${W - 3} 20) rotate(90)`} />
          </g>
        </>
      );
    }
    // Aristóteles: duas colunas dóricas suportam o entablamento.
    case 'lyceum':
      return (
        <>
          <Band id={id} fill="dark" r={2} inner={1} />
          {[2, W - 24].map((x) => (
            <g key={x}>
              <rect x={x + 2} y={34} width={18} height={H - 68} fill={`url(#${id})`} />
              {range(4).map((i) => (
                <path key={i} d={`M${x + 5 + i * 4} 36V${H - 36}`} className="frame-shade" strokeWidth={1.4} />
              ))}
              <rect x={x - 5} y={22} width={32} height={8} rx={1} fill={`url(#${id})`} />
              <rect x={x - 2} y={30} width={26} height={5} rx={2} fill={`url(#${id})`} />
              <rect x={x - 2} y={H - 35} width={26} height={5} rx={2} fill={`url(#${id})`} />
              <rect x={x - 5} y={H - 30} width={32} height={8} rx={1} fill={`url(#${id})`} />
            </g>
          ))}
          {/* Entablamento com tríglifos; estilóbata em três degraus. */}
          <rect x={-6} y={0} width={W + 12} height={22} fill={`url(#${id})`} />
          {range(13).map((i) => (
            <path key={i} d={`M${10 + i * 28.6} 5V18m4 -13V18m4 -13V18`} className="frame-shade" strokeWidth={1.8} />
          ))}
          <path d={`M-6 1H${W + 6}`} className="frame-light" />
          <rect x={-6} y={H - 22} width={W + 12} height={7} fill={`url(#${id})`} />
          <rect x={-11} y={H - 14} width={W + 22} height={7} fill={`url(#${id})`} />
          <rect x={-16} y={H - 6} width={W + 32} height={7} fill={`url(#${id})`} />
        </>
      );
    // Descartes: régua graduada, dois eixos, parafusos. Tudo se mede.
    case 'mechanism':
      return (
        <>
          <Band id={id} r={8} inner={3} />
          <path d={rounded(12, 4)} className="frame-shade" strokeWidth={5} />
          <g className="frame-light" strokeWidth={1}>
            {range(39).map((i) => (
              <path key={`h${i}`} d={`M${34 + i * 8} 21v${i % 5 ? -4 : -9}M${34 + i * 8} ${H - 21}v${i % 5 ? 4 : 9}`} />
            ))}
            {range(49).map((i) => (
              <path key={`v${i}`} d={`M21 ${34 + i * 8}h${i % 5 ? -4 : -9}M${W - 21} ${34 + i * 8}h${i % 5 ? 4 : 9}`} />
            ))}
          </g>
        </>
      );
    // Espinosa: uma só substância — anéis concêntricos, sem cantos nem emendas.
    case 'unity':
      return (
        <>
          <path d={rounded(0, 54) + rounded(HOLE, 26)} fillRule="evenodd" fill="#0b1210" />
          {[0, 5, 10, 15, 20].map((inset, i) => (
            <path key={inset} d={rounded(inset + 1, 54 - i * 6)} className="frame-metal" strokeWidth={[3.4, 1, 2.2, 1, 3.4][i]} />
          ))}
          {/* Fecha os cantos da foto por baixo do anel interior. */}
          <path d={rounded(HOLE, 26)} stroke="#0b1210" strokeWidth={2} fill="none" />
        </>
      );
    // Hume: nada é fixo — a régua é água.
    case 'empiricism': {
      const wave = (length: number, n: number) => {
        const s = length / n;
        return `M0 0${range(n).map(() => `q${s / 4} -5 ${s / 2} 0t${s / 2} 0`).join('')}`;
      };
      return (
        <>
          <Band id={id} fill="dark" r={16} inner={8} />
          <g className="frame-metal" strokeWidth={1.5}>
            {[7, 12, 17].map((o, i) => (
              <g key={o} opacity={[1, 0.75, 0.5][i]}>
                <path d={wave(W - 36, 11)} transform={`translate(18 ${o})`} />
                <path d={wave(W - 36, 11)} transform={`translate(${W - 18} ${H - o}) rotate(180)`} />
                <path d={wave(H - 36, 14)} transform={`translate(${o} ${H - 18}) rotate(-90)`} />
                <path d={wave(H - 36, 14)} transform={`translate(${W - o} 18) rotate(90)`} />
              </g>
            ))}
          </g>
        </>
      );
    }
    // Kant: simetria estrita, meia-esquadria e doze almofadas: as categorias.
    case 'critique':
      return (
        <>
          <Band id={id} r={0} inner={0} />
          <path d={`M2 2L${HOLE} ${HOLE}M${W - 2} 2L${W - HOLE} ${HOLE}M2 ${H - 2}L${HOLE} ${H - HOLE}M${W - 2} ${H - 2}L${W - HOLE} ${H - HOLE}`} className="frame-shade" strokeWidth={1.4} />
          {[-1, 0, 1].map((k) => (
            <React.Fragment key={k}>
              {[12.5, H - 12.5].map((y) => (
                <g key={y} transform={`translate(${W / 2 + k * 98} ${y})`}><rect x={-36} y={-5} width={72} height={10} fill="#0e0a14" /><rect x={-36} y={-5} width={72} height={10} className="frame-light" /></g>
              ))}
              {[12.5, W - 12.5].map((x) => (
                <g key={x} transform={`translate(${x} ${H / 2 + k * 122})`}><rect x={-5} y={-46} width={10} height={92} fill="#0e0a14" /><rect x={-5} y={-46} width={10} height={92} className="frame-light" /></g>
              ))}
            </React.Fragment>
          ))}
        </>
      );
    // Nietzsche: régua lascada a martelo.
    case 'will': {
      const chips = [[2, 60], [2, 172], [2, 330], [W - 2, 96], [W - 2, 246], [W - 2, 372]] as const;
      return (
        <>
          <path d={`M22 0H${W - 40}L${W} 34V${H - 20}L${W - 24} ${H}H38L0 ${H - 36}V20Z${rounded(HOLE, 1)}`} fillRule="evenodd" fill={`url(#${id})`} />
          <path d={`M22 0H${W - 40}L${W} 34V${H - 20}L${W - 24} ${H}H38L0 ${H - 36}V20Z`} className="frame-light" />
          <path d={rounded(HOLE - 1, 1)} className="frame-shade" strokeWidth={2} />
          {/* Facetas: cada golpe abre um plano claro e outro escuro. */}
          {chips.map(([x, y], i) => {
            const s = x < 10 ? 1 : -1;
            return (
              <g key={i}>
                <path d={`M${x - s * 2} ${y - 26}L${x + s * 17} ${y}L${x - s * 2} ${y + 8}Z`} fill="#fff" opacity={0.2} />
                <path d={`M${x - s * 2} ${y + 8}L${x + s * 17} ${y}L${x - s * 2} ${y + 34}Z`} fill="#000" opacity={0.42} />
              </g>
            );
          })}
          <path d="M70 0L92 20L128 0ZM232 0L262 21L282 0Z" fill="#000" opacity={0.36} />
          <path d={`M88 ${H}L112 ${H - 20}L142 ${H}ZM246 ${H}L272 ${H - 21}L300 ${H}Z`} fill="#fff" opacity={0.16} />
        </>
      );
    }
    // Marco Aurélio: silhares de pedra em fiadas desencontradas.
    case 'empire':
      return (
        <>
          <Band id={id} r={2} inner={1} />
          <g className="frame-shade" strokeWidth={1.6}>
            {range(17).map((i) => (
              <path key={i} d={`M2 ${26 + i * 25}H${HOLE}M${W - 2} ${26 + i * 25}H${W - HOLE}M${i % 2 ? 9 : 16} ${26 + i * 25}v25M${W - (i % 2 ? 9 : 16)} ${26 + i * 25}v25`} />
            ))}
            {range(11).map((i) => (
              <path key={`t${i}`} d={`M${26 + i * 32} 2V${HOLE}M${26 + i * 32} ${H - 2}V${H - HOLE}`} />
            ))}
          </g>
        </>
      );
    // Beauvoir: a moldura não fecha. A linha parte-se em cima e segue para fora.
    case 'freedom':
      return (
        <>
          <path d={`M282 12H34Q12 12 12 34V${H - 34}Q12 ${H - 12} 34 ${H - 12}H${W - 34}Q${W - 12} ${H - 12} ${W - 12} ${H - 34}V96`} fill="none" stroke="#120b10" strokeWidth={22} strokeLinecap="round" />
          <path d={`M282 12H34Q12 12 12 34V${H - 34}Q12 ${H - 12} 34 ${H - 12}H${W - 34}Q${W - 12} ${H - 12} ${W - 12} ${H - 34}V96`} fill="none" stroke={`url(#${id})`} strokeWidth={13} strokeLinecap="round" />
          <path d={`M276 8H34Q8 8 8 34V${H - 34}`} className="frame-light" />
          <path d={rounded(HOLE, 10)} className="frame-metal" strokeWidth={1.6} />
          <g className="frame-metal" strokeWidth={2.2} strokeLinecap="round">
            <path d="M296 12C330 10 346 -8 372 -26" />
            <path d={`M${W - 12} 80C${W - 12} 48 ${W + 6} 24 ${W + 26} 6`} opacity={0.6} />
          </g>
          <circle cx={377} cy={-30} r={3.4} className="frame-dot" />
        </>
      );
    // Wittgenstein: a escada do Tractatus, que se larga depois de subir.
    case 'language':
      return (
        <>
          <path d={rounded(1, 0) + rounded(HOLE, 0)} fillRule="evenodd" fill="#0f0c14" opacity={0.9} />
          <g className="frame-metal" strokeWidth={2.4}>
            <path d={`M4 -22V${H + 14}M20 -22V${H + 14}M${W - 4} -22V${H + 14}M${W - 20} -22V${H + 14}`} />
            {range(18).map((i) => (
              <path key={i} d={`M4 ${14 + i * 25}H20M${W - 20} ${14 + i * 25}H${W - 4}`} strokeWidth={2} />
            ))}
            <path d={`M20 12H${W - 20}M20 ${H - 12}H${W - 20}`} strokeWidth={1} />
            <path d={`M20 21H${W - 20}M20 ${H - 21}H${W - 20}`} />
          </g>
        </>
      );
    // Kierkegaard: nave gótica. Uma arcaria de ogivas à volta da foto.
    case 'existence': {
      const lancets = (n: number, step: number) =>
        range(n).map((i) => `M${i * step + 2} 18V11Q${i * step + 2} 5 ${i * step + step / 2} 1Q${(i + 1) * step - 2} 5 ${(i + 1) * step - 2} 11V18`).join('');
      return (
        <>
          <Band id={id} fill="dark" r={2} inner={1} />
          <g className="frame-metal" strokeWidth={1.5}>
            <path d={lancets(20, 16.6)} transform="translate(20 3)" />
            <path d={lancets(20, 16.6)} transform={`translate(${W - 20} ${H - 3}) rotate(180)`} />
            <path d={lancets(25, 16.48)} transform={`translate(3 ${H - 20}) rotate(-90)`} />
            <path d={lancets(25, 16.48)} transform={`translate(${W - 3} 20) rotate(90)`} />
          </g>
        </>
      );
    }
  }
};

// Silhueta atrás da foto: um plano mais fundo, que o cursor separa da régua.
const BackArt: React.FC<{ motif: FrameMotif; id: string }> = ({ motif, id }) => {
  switch (motif) {
    case 'academy': // frontão
      return (
        <>
          <path d={`M-14 4L${W / 2} -58L${W + 14} 4Z`} fill={`url(#${id})`} />
          <path d={`M22 -3L${W / 2} -48L${W - 22} -3Z`} fill="#100c12" />
          <rect x={-14} y={H - 4} width={W + 28} height={9} fill={`url(#${id})`} />
        </>
      );
    case 'lyceum': // telhado baixo do Liceu
      return <path d={`M-10 2L${W / 2} -34L${W + 10} 2Z`} className="frame-metal" strokeWidth={3} fill="#0a1211" />;
    case 'mechanism': // eixos cartesianos
      return <path d={`M${W / 2} -44V${H + 34}M-34 ${H / 2}H${W + 34}M${W / 2 - 5} -36l5 -9l5 9M${W + 26} ${H / 2 - 5}l9 5l-9 5`} className="frame-metal" strokeWidth={1.4} />;
    case 'unity':
      return (
        <g className="frame-metal" strokeWidth={1}>
          <path d={rounded(-9, 62)} opacity={0.6} />
          <path d={rounded(-19, 72)} opacity={0.35} />
          <path d={rounded(-31, 84)} opacity={0.18} />
        </g>
      );
    case 'empiricism':
      return (
        <g className="frame-metal" strokeWidth={1.2}>
          {[0, 1, 2].map((i) => (
            <path key={i} opacity={0.55 - i * 0.16} d={`M${-26 - i * 6} ${H - 40 + i * 14}q58 -20 116 0t116 0t116 0t80 -4`} />
          ))}
        </g>
      );
    case 'critique':
      return <path d={rounded(-10, 0) + rounded(-15, 0)} className="frame-metal" strokeWidth={1} opacity={0.55} />;
    case 'will': // estilhaços a irradiar do centro
      return (
        <g fill={`url(#${id})`}>
          {range(26).map((i) => {
            const a = (i / 26) * Math.PI * 2 + 0.12;
            const reach = [44, 20, 32, 14, 54, 24][i % 6];
            const cos = Math.cos(a);
            const sin = Math.sin(a);
            // Ponto onde o raio sai do retângulo da moldura.
            const k = Math.min((W / 2) / Math.abs(cos), (H / 2) / Math.abs(sin)) - 8;
            const p = (d: number, side: number) => `${(W / 2 + cos * d - sin * side).toFixed(1)} ${(H / 2 + sin * d + cos * side).toFixed(1)}`;
            return <path key={i} d={`M${p(k, 11)}L${p(k + reach + 8, 0)}L${p(k, -11)}Z`} opacity={0.45 + (i % 3) * 0.2} />;
          })}
        </g>
      );
    case 'empire': // ramos de louro
      return (
        <g fill={`url(#${id})`}>
          {[0, 1].map((side) => (
            <g key={side} transform={side ? `translate(${W} 0) scale(-1 1)` : undefined}>
              <path d={`M60 ${H + 14}Q-34 ${H - 60} -14 70`} className="frame-metal" strokeWidth={2.4} fill="none" />
              {range(13).map((i) => (
                <g key={i} transform={`translate(${-14 - Math.sin((i / 12) * Math.PI) * 6} ${84 + i * 26})`}>
                  <ellipse rx={12} ry={4.6} transform="rotate(-142) translate(11 0)" />
                  <ellipse rx={12} ry={4.6} transform="rotate(-52) translate(11 0)" />
                </g>
              ))}
            </g>
          ))}
        </g>
      );
    case 'freedom': // elos soltos
      return (
        <g className="frame-metal" strokeWidth={2} opacity={0.6}>
          <ellipse cx={-10} cy={H - 60} rx={8} ry={14} />
          <ellipse cx={-10} cy={H - 36} rx={8} ry={14} />
          <path d={`M-18 ${H - 14}a8 14 0 0 0 12 13`} />
        </g>
      );
    case 'language':
      return <path d={`M-20 21H4M${W - 4} 21H${W + 20}M-20 ${H - 21}H4M${W - 4} ${H - 21}H${W + 20}`} className="frame-metal" strokeWidth={2.4} />;
    case 'existence': // ogiva
      return (
        <>
          <path d={`M-2 24Q${W * 0.16} -26 ${W / 2} -62Q${W * 0.84} -26 ${W + 2} 24Z`} fill="#0b1210" />
          <g className="frame-metal">
            <path d={`M-2 24Q${W * 0.16} -26 ${W / 2} -62Q${W * 0.84} -26 ${W + 2} 24`} strokeWidth={5} />
            <path d={`M26 10Q${W * 0.24} -22 ${W / 2} -48Q${W * 0.76} -22 ${W - 26} 10`} strokeWidth={1.2} />
            <path d={`M${W / 2} -84V-62M${W / 2 - 8} -76h16`} strokeWidth={3} />
          </g>
        </>
      );
  }
};

export const PhilosopherFrame = memo<{ motif: FrameMotif; plane: 'back' | 'front' }>(({ motif, plane }) => {
  const id = `metal-${plane}-${motif}`;
  return (
    <svg className={`frame-art frame-art--${plane}`} viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H}>
          <stop offset="0" className="metal-1" />
          <stop offset="0.24" className="metal-2" />
          <stop offset="0.46" className="metal-3" />
          <stop offset="0.7" className="metal-4" />
          <stop offset="1" className="metal-3" />
        </linearGradient>
      </defs>
      {plane === 'back' ? <BackArt motif={motif} id={id} /> : <FrontArt motif={motif} id={id} />}
    </svg>
  );
});
PhilosopherFrame.displayName = 'PhilosopherFrame';
