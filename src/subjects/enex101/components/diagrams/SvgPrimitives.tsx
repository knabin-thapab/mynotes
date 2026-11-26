import React from 'react';

export const Wire: React.FC<{ d: string; highlight?: boolean; dashed?: boolean }> = ({
  d,
  highlight = false,
  dashed = false,
}) => (
  <path
    d={d}
    fill="none"
    strokeWidth={highlight ? 2.4 : 1.8}
    strokeDasharray={dashed ? '5 4' : undefined}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={
      highlight
        ? 'stroke-sky-600 dark:stroke-sky-400'
        : 'stroke-slate-800 dark:stroke-slate-200'
    }
  />
);

export const NodeDot: React.FC<{ x: number; y: number; label?: string; lx?: number; ly?: number }> = ({
  x,
  y,
  label,
  lx = 0,
  ly = -10,
}) => (
  <g>
    <circle cx={x} cy={y} r={3.5} className="fill-slate-900 dark:fill-slate-100" />
    {label && (
      <text
        x={x + lx}
        y={y + ly}
        textAnchor="middle"
        className="fill-sky-700 dark:fill-sky-300 text-[11px] font-semibold font-mono"
      >
        {label}
      </text>
    )}
  </g>
);

export const TerminalDot: React.FC<{ x: number; y: number; label?: string; lx?: number; ly?: number }> = ({
  x,
  y,
  label,
  lx = 10,
  ly = 4,
}) => (
  <g>
    <circle
      cx={x}
      cy={y}
      r={3.8}
      strokeWidth={1.8}
      className="fill-white dark:fill-slate-900 stroke-slate-900 dark:stroke-slate-100"
    />
    {label && (
      <text
        x={x + lx}
        y={y + ly}
        textAnchor="middle"
        className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold font-mono"
      >
        {label}
      </text>
    )}
  </g>
);

export const Ground: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g className="stroke-slate-800 dark:stroke-slate-200" strokeWidth={1.8} strokeLinecap="round">
    <line x1={x} y1={y} x2={x} y2={y + 10} />
    <line x1={x - 11} y1={y + 10} x2={x + 11} y2={y + 10} />
    <line x1={x - 7} y1={y + 14} x2={x + 7} y2={y + 14} />
    <line x1={x - 3} y1={y + 18} x2={x + 3} y2={y + 18} />
  </g>
);

export const ResistorH: React.FC<{
  x: number;
  y: number;
  w?: number;
  label?: string;
  subLabel?: string;
  labelPos?: 'top' | 'bottom';
}> = ({ x, y, w = 60, label, subLabel, labelPos = 'top' }) => {
  const lead = (w - 36) / 2;
  const x0 = x + lead;
  const d = `M ${x} ${y} L ${x0} ${y} l 3 -6 l 6 12 l 6 -12 l 6 12 l 6 -12 l 6 12 l 3 -6 L ${x + w} ${y}`;
  const ly = labelPos === 'top' ? y - 11 : y + 18;
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      {label && (
        <text
          x={x + w / 2}
          y={ly}
          textAnchor="middle"
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
      {subLabel && (
        <text
          x={x + w / 2}
          y={labelPos === 'top' ? y + 17 : y - 11}
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
        >
          {subLabel}
        </text>
      )}
    </g>
  );
};

export const ResistorV: React.FC<{
  x: number;
  y: number;
  h?: number;
  label?: string;
  labelPos?: 'left' | 'right';
}> = ({ x, y, h = 60, label, labelPos = 'right' }) => {
  const lead = (h - 36) / 2;
  const y0 = y + lead;
  const d = `M ${x} ${y} L ${x} ${y0} l -6 3 l 12 6 l -12 6 l 12 6 l -12 6 l 12 6 l -6 3 L ${x} ${y + h}`;
  const lx = labelPos === 'right' ? x + 12 : x - 12;
  const anchor = labelPos === 'right' ? 'start' : 'end';
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      {label && (
        <text
          x={lx}
          y={y + h / 2 + 4}
          textAnchor={anchor}
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const InductorH: React.FC<{
  x: number;
  y: number;
  w?: number;
  label?: string;
  labelPos?: 'top' | 'bottom';
}> = ({ x, y, w = 60, label, labelPos = 'top' }) => {
  const lead = (w - 36) / 2;
  const x0 = x + lead;
  const d = `M ${x} ${y} L ${x0} ${y} a 4.5 6 0 0 1 9 0 a 4.5 6 0 0 1 9 0 a 4.5 6 0 0 1 9 0 a 4.5 6 0 0 1 9 0 L ${x + w} ${y}`;
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeWidth={1.8}
        strokeLinecap="round"
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      {label && (
        <text
          x={x + w / 2}
          y={labelPos === 'top' ? y - 12 : y + 18}
          textAnchor="middle"
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const CapacitorH: React.FC<{
  x: number;
  y: number;
  w?: number;
  label?: string;
  labelPos?: 'top' | 'bottom';
}> = ({ x, y, w = 50, label, labelPos = 'top' }) => {
  const mid = x + w / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={mid - 4} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={mid - 4} y1={y - 11} x2={mid - 4} y2={y + 11} strokeWidth={2.2} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={mid + 4} y1={y - 11} x2={mid + 4} y2={y + 11} strokeWidth={2.2} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={mid + 4} y1={y} x2={x + w} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {label && (
        <text
          x={mid}
          y={labelPos === 'top' ? y - 15 : y + 23}
          textAnchor="middle"
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const CapacitorV: React.FC<{
  x: number;
  y: number;
  h?: number;
  label?: string;
  labelPos?: 'left' | 'right';
}> = ({ x, y, h = 50, label, labelPos = 'right' }) => {
  const mid = y + h / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={mid - 4} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={x - 11} y1={mid - 4} x2={x + 11} y2={mid - 4} strokeWidth={2.2} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={x - 11} y1={mid + 4} x2={x + 11} y2={mid + 4} strokeWidth={2.2} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={x} y1={mid + 4} x2={x} y2={y + h} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {label && (
        <text
          x={labelPos === 'right' ? x + 15 : x - 15}
          y={mid + 4}
          textAnchor={labelPos === 'right' ? 'start' : 'end'}
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const DCSourceV: React.FC<{
  x: number;
  y: number;
  h?: number;
  label?: string;
  labelPos?: 'left' | 'right';
  plusTop?: boolean;
}> = ({ x, y, h = 60, label, labelPos = 'left', plusTop = true }) => {
  const mid = y + h / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={mid - 6} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {/* Long thin plate vs short thick plate */}
      <line
        x1={plusTop ? x - 12 : x - 6}
        y1={mid - 6}
        x2={plusTop ? x + 12 : x + 6}
        y2={mid - 6}
        strokeWidth={plusTop ? 1.8 : 3}
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      <line
        x1={plusTop ? x - 6 : x - 12}
        y1={mid + 6}
        x2={plusTop ? x + 6 : x + 12}
        y2={mid + 6}
        strokeWidth={plusTop ? 3 : 1.8}
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      <line x1={x} y1={mid + 6} x2={x} y2={y + h} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <text x={x + 12} y={plusTop ? mid - 9 : mid + 14} className="fill-amber-700 dark:fill-amber-400 text-[11px] font-bold">
        +
      </text>
      <text x={x + 12} y={plusTop ? mid + 15 : mid - 8} className="fill-slate-500 dark:fill-slate-400 text-[12px] font-bold">
        -
      </text>
      {label && (
        <text
          x={labelPos === 'left' ? x - 16 : x + 22}
          y={mid + 4}
          textAnchor={labelPos === 'left' ? 'end' : 'start'}
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const DCSourceH: React.FC<{
  x: number;
  y: number;
  w?: number;
  label?: string;
  plusRight?: boolean;
}> = ({ x, y, w = 50, label, plusRight = true }) => {
  const mid = x + w / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={mid - 5} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <line
        x1={mid - 5}
        y1={plusRight ? y - 6 : y - 12}
        x2={mid - 5}
        y2={plusRight ? y + 6 : y + 12}
        strokeWidth={plusRight ? 3 : 1.8}
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      <line
        x1={mid + 5}
        y1={plusRight ? y - 12 : y - 6}
        x2={mid + 5}
        y2={plusRight ? y + 12 : y + 6}
        strokeWidth={plusRight ? 1.8 : 3}
        className="stroke-slate-800 dark:stroke-slate-200"
      />
      <line x1={mid + 5} y1={y} x2={x + w} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <text
        x={plusRight ? mid + 9 : mid - 14}
        y={y - 10}
        className="fill-amber-700 dark:fill-amber-400 text-[11px] font-bold"
      >
        +
      </text>
      {label && (
        <text
          x={mid}
          y={y + 23}
          textAnchor="middle"
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const ACSourceV: React.FC<{
  x: number;
  y: number;
  h?: number;
  label?: string;
  labelPos?: 'left' | 'right' | 'bottom';
}> = ({ x, y, h = 60, label, labelPos = 'left' }) => {
  const mid = y + h / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={mid - 15} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <circle cx={x} cy={mid} r={15} strokeWidth={1.8} className="fill-white dark:fill-slate-900 stroke-slate-800 dark:stroke-slate-200" />
      <path
        d={`M ${x - 8} ${mid} q 4 -8 8 0 t 8 0`}
        fill="none"
        strokeWidth={1.6}
        className="stroke-sky-600 dark:stroke-sky-400"
      />
      <line x1={x} y1={mid + 15} x2={x} y2={y + h} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {label && (
        <text
          x={labelPos === 'left' ? x - 20 : labelPos === 'right' ? x + 20 : x}
          y={labelPos === 'bottom' ? mid + 30 : mid + 4}
          textAnchor={labelPos === 'left' ? 'end' : labelPos === 'right' ? 'start' : 'middle'}
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const ACSourceH: React.FC<{
  x: number;
  y: number;
  w?: number;
  label?: string;
}> = ({ x, y, w = 60, label }) => {
  const mid = x + w / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={mid - 15} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <circle cx={mid} cy={y} r={15} strokeWidth={1.8} className="fill-white dark:fill-slate-900 stroke-slate-800 dark:stroke-slate-200" />
      <path
        d={`M ${mid - 8} ${y} q 4 -8 8 0 t 8 0`}
        fill="none"
        strokeWidth={1.6}
        className="stroke-sky-600 dark:stroke-sky-400"
      />
      <line x1={mid + 15} y1={y} x2={x + w} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {label && (
        <text x={mid} y={y + 28} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono">
          {label}
        </text>
      )}
    </g>
  );
};

export const CurrentSourceV: React.FC<{
  x: number;
  y: number;
  h?: number;
  dir?: 'up' | 'down';
  label?: string;
  labelPos?: 'left' | 'right';
}> = ({ x, y, h = 60, dir = 'up', label, labelPos = 'left' }) => {
  const mid = y + h / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={mid - 15} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <circle cx={x} cy={mid} r={15} strokeWidth={1.8} className="fill-white dark:fill-slate-900 stroke-slate-800 dark:stroke-slate-200" />
      <line x1={x} y1={mid - 9} x2={x} y2={mid + 9} strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
      {dir === 'up' ? (
        <path d={`M ${x - 4} ${mid - 3} L ${x} ${mid - 10} L ${x + 4} ${mid - 3}`} fill="none" strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
      ) : (
        <path d={`M ${x - 4} ${mid + 3} L ${x} ${mid + 10} L ${x + 4} ${mid + 3}`} fill="none" strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
      )}
      <line x1={x} y1={mid + 15} x2={x} y2={y + h} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {label && (
        <text
          x={labelPos === 'left' ? x - 20 : x + 20}
          y={mid + 4}
          textAnchor={labelPos === 'left' ? 'end' : 'start'}
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const CurrentSourceH: React.FC<{
  x: number;
  y: number;
  w?: number;
  dir?: 'right' | 'left';
  label?: string;
}> = ({ x, y, w = 60, dir = 'right', label }) => {
  const mid = x + w / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={mid - 15} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <circle cx={mid} cy={y} r={15} strokeWidth={1.8} className="fill-white dark:fill-slate-900 stroke-slate-800 dark:stroke-slate-200" />
      <line x1={mid - 9} y1={y} x2={mid + 9} y2={y} strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
      {dir === 'right' ? (
        <path d={`M ${mid + 3} ${y - 4} L ${mid + 10} ${y} L ${mid + 3} ${y + 4}`} fill="none" strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
      ) : (
        <path d={`M ${mid - 3} ${y - 4} L ${mid - 10} ${y} L ${mid - 3} ${y + 4}`} fill="none" strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
      )}
      <line x1={mid + 15} y1={y} x2={x + w} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      {label && (
        <text x={mid} y={y - 20} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono">
          {label}
        </text>
      )}
    </g>
  );
};

export const CurrentArrow: React.FC<{
  x: number;
  y: number;
  dir: 'right' | 'left' | 'up' | 'down';
  label?: string;
  lx?: number;
  ly?: number;
}> = ({ x, y, dir, label, lx = 0, ly = -8 }) => {
  const points =
    dir === 'right'
      ? `${x - 6},${y - 4} ${x + 5},${y} ${x - 6},${y + 4}`
      : dir === 'left'
      ? `${x + 6},${y - 4} ${x - 5},${y} ${x + 6},${y + 4}`
      : dir === 'down'
      ? `${x - 4},${y - 6} ${x},${y + 5} ${x + 4},${y - 6}`
      : `${x - 4},${y + 6} ${x},${y - 5} ${x + 4},${y + 6}`;
  return (
    <g>
      <polygon points={points} className="fill-amber-600 dark:fill-amber-400" />
      {label && (
        <text x={x + lx} y={y + ly} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">
          {label}
        </text>
      )}
    </g>
  );
};

export const DiodeH: React.FC<{
  x: number;
  y: number;
  w?: number;
  dir?: 'right' | 'left';
  type?: 'pn' | 'zener' | 'led' | 'photo' | 'varactor' | 'tunnel';
  label?: string;
}> = ({ x, y, w = 50, dir = 'right', type = 'pn', label }) => {
  const mid = x + w / 2;
  const s = dir === 'right' ? 1 : -1;
  return (
    <g>
      <line x1={x} y1={y} x2={mid - 8} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={mid + 8} y1={y} x2={x + w} y2={y} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <polygon
        points={`${mid - 8 * s},${y - 9} ${mid - 8 * s},${y + 9} ${mid + 7 * s},${y}`}
        className="fill-sky-600/20 dark:fill-sky-400/20 stroke-slate-900 dark:stroke-slate-100"
        strokeWidth={1.8}
      />
      {/* Cathode bar */}
      {type === 'zener' ? (
        <path
          d={`M ${mid + 7 * s - 4 * s} ${y - 11} L ${mid + 7 * s} ${y - 9} L ${mid + 7 * s} ${y + 9} L ${mid + 7 * s + 4 * s} ${y + 11}`}
          fill="none"
          strokeWidth={2}
          className="stroke-slate-900 dark:stroke-slate-100"
        />
      ) : type === 'tunnel' ? (
        <path
          d={`M ${mid + 7 * s - 4 * s} ${y - 10} L ${mid + 7 * s} ${y - 10} L ${mid + 7 * s} ${y + 10} L ${mid + 7 * s - 4 * s} ${y + 10}`}
          fill="none"
          strokeWidth={2}
          className="stroke-slate-900 dark:stroke-slate-100"
        />
      ) : type === 'varactor' ? (
        <g className="stroke-slate-900 dark:stroke-slate-100" strokeWidth={2}>
          <line x1={mid + 7 * s} y1={y - 9} x2={mid + 7 * s} y2={y + 9} />
          <line x1={mid + 11 * s} y1={y - 9} x2={mid + 11 * s} y2={y + 9} />
        </g>
      ) : (
        <line
          x1={mid + 7 * s}
          y1={y - 9}
          x2={mid + 7 * s}
          y2={y + 9}
          strokeWidth={2.2}
          className="stroke-slate-900 dark:stroke-slate-100"
        />
      )}
      {type === 'led' && (
        <g className="stroke-amber-600 dark:stroke-amber-400" strokeWidth={1.5}>
          <line x1={mid - 2} y1={y - 12} x2={mid + 5} y2={y - 20} />
          <polygon points={`${mid + 5},${y - 20} ${mid + 1},${y - 19} ${mid + 4},${y - 16}`} className="fill-amber-600 dark:fill-amber-400" />
          <line x1={mid + 5} y1={y - 11} x2={mid + 12} y2={y - 19} />
          <polygon points={`${mid + 12},${y - 19} ${mid + 8},${y - 18} ${mid + 11},${y - 15}`} className="fill-amber-600 dark:fill-amber-400" />
        </g>
      )}
      {type === 'photo' && (
        <g className="stroke-amber-600 dark:stroke-amber-400" strokeWidth={1.5}>
          <line x1={mid - 6} y1={y - 22} x2={mid + 1} y2={y - 13} />
          <polygon points={`${mid + 1},${y - 13} ${mid - 3},${y - 14} ${mid},${y - 17}`} className="fill-amber-600 dark:fill-amber-400" />
          <line x1={mid + 2} y1={y - 22} x2={mid + 9} y2={y - 13} />
          <polygon points={`${mid + 9},${y - 13} ${mid + 5},${y - 14} ${mid + 8},${y - 17}`} className="fill-amber-600 dark:fill-amber-400" />
        </g>
      )}
      {label && (
        <text x={mid} y={y + 22} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono">
          {label}
        </text>
      )}
    </g>
  );
};

export const DiodeV: React.FC<{
  x: number;
  y: number;
  h?: number;
  dir?: 'down' | 'up';
  type?: 'pn' | 'zener';
  label?: string;
  labelPos?: 'left' | 'right';
}> = ({ x, y, h = 50, dir = 'down', type = 'pn', label, labelPos = 'right' }) => {
  const mid = y + h / 2;
  const s = dir === 'down' ? 1 : -1;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={mid - 8} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <line x1={x} y1={mid + 8} x2={x} y2={y + h} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
      <polygon
        points={`${x - 9},${mid - 8 * s} ${x + 9},${mid - 8 * s} ${x},${mid + 7 * s}`}
        className="fill-sky-600/20 dark:fill-sky-400/20 stroke-slate-900 dark:stroke-slate-100"
        strokeWidth={1.8}
      />
      {type === 'zener' ? (
        <path
          d={`M ${x - 11} ${mid + 7 * s - 3 * s} L ${x - 9} ${mid + 7 * s} L ${x + 9} ${mid + 7 * s} L ${x + 11} ${mid + 7 * s + 3 * s}`}
          fill="none"
          strokeWidth={2}
          className="stroke-slate-900 dark:stroke-slate-100"
        />
      ) : (
        <line x1={x - 9} y1={mid + 7 * s} x2={x + 9} y2={mid + 7 * s} strokeWidth={2.2} className="stroke-slate-900 dark:stroke-slate-100" />
      )}
      {label && (
        <text
          x={labelPos === 'right' ? x + 14 : x - 14}
          y={mid + 4}
          textAnchor={labelPos === 'right' ? 'start' : 'end'}
          className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold font-mono"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const BJTSymbol: React.FC<{
  cx: number;
  cy: number;
  type?: 'npn' | 'pnp';
  label?: string;
}> = ({ cx, cy, type = 'npn', label }) => (
  <g>
    <circle cx={cx} cy={cy} r={20} strokeWidth={1.6} className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" />
    {/* Base lead & vertical bar */}
    <line x1={cx - 28} y1={cy} x2={cx - 7} y2={cy} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
    <line x1={cx - 7} y1={cy - 12} x2={cx - 7} y2={cy + 12} strokeWidth={2.6} className="stroke-slate-900 dark:stroke-slate-100" />
    {/* Collector (top) */}
    <line x1={cx - 7} y1={cy - 6} x2={cx + 10} y2={cy - 16} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
    <line x1={cx + 10} y1={cy - 16} x2={cx + 10} y2={cy - 28} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
    {/* Emitter (bottom) */}
    <line x1={cx - 7} y1={cy + 6} x2={cx + 10} y2={cy + 16} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
    <line x1={cx + 10} y1={cy + 16} x2={cx + 10} y2={cy + 28} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
    {/* Emitter arrow */}
    {type === 'npn' ? (
      <polygon points={`${cx + 8},${cy + 15} ${cx + 1},${cy + 14} ${cx + 4},${cy + 9}`} className="fill-slate-900 dark:fill-slate-100" />
    ) : (
      <polygon points={`${cx - 5},${cy + 7} ${cx + 2},${cy + 8} ${cx - 1},${cy + 13}`} className="fill-slate-900 dark:fill-slate-100" />
    )}
    <text x={cx - 20} y={cy - 6} className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">B</text>
    <text x={cx + 14} y={cy - 18} className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">C</text>
    <text x={cx + 14} y={cy + 24} className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">E</text>
    {label && (
      <text x={cx + 24} y={cy + 4} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-semibold font-mono">
        {label}
      </text>
    )}
  </g>
);

export const OpAmpSymbol: React.FC<{
  cx: number;
  cy: number;
  invertTop?: boolean;
  label?: string;
}> = ({ cx, cy, invertTop = true, label }) => (
  <g>
    <polygon
      points={`${cx - 34},${cy - 32} ${cx - 34},${cy + 32} ${cx + 34},${cy}`}
      strokeWidth={2}
      className="fill-sky-50/70 dark:fill-slate-800/80 stroke-slate-900 dark:stroke-slate-100"
    />
    <text x={cx - 26} y={cy - 11} className="fill-slate-900 dark:fill-slate-100 text-[14px] font-bold font-mono">
      {invertTop ? '-' : '+'}
    </text>
    <text x={cx - 26} y={cy + 19} className="fill-slate-900 dark:fill-slate-100 text-[13px] font-bold font-mono">
      {invertTop ? '+' : '-'}
    </text>
    {label && (
      <text x={cx - 10} y={cy + 3} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-semibold font-mono">
        {label}
      </text>
    )}
  </g>
);
