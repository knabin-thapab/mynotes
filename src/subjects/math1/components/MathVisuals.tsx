import React, {useMemo, useState} from 'react';
import {VisualId} from '../types/textbook';
import {MathText} from './MathBlock';

interface MathVisualProps {
  visualId: VisualId;
  title: string;
  explanation: string;
}

const W = 420;
const H = 250;

function toSvgX(x: number, xMin: number, xMax: number, padL = 40, padR = 20): number {
  return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
}

function toSvgY(y: number, yMin: number, yMax: number, padT = 20, padB = 34): number {
  return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
}

function buildPath(
  fn: (x: number) => number | null,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  samples = 160
): string {
  let d = '';
  let penDown = false;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + (i / samples) * (xMax - xMin);
    const y = fn(x);
    if (y === null || !Number.isFinite(y) || y < yMin - 2 || y > yMax + 2) {
      penDown = false;
      continue;
    }
    const sx = toSvgX(x, xMin, xMax);
    const sy = toSvgY(y, yMin, yMax);
    d += `${penDown ? 'L' : 'M'}${sx.toFixed(1)},${sy.toFixed(1)} `;
    penDown = true;
  }
  return d.trim();
}

const AxesGrid: React.FC<{
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xLabel?: string;
  yLabel?: string;
  xTicks?: number[];
  yTicks?: number[];
}> = ({xMin, xMax, yMin, yMax, xLabel = 'x', yLabel = 'y', xTicks = [], yTicks = []}) => {
  const ox = toSvgX(0, xMin, xMax);
  const oy = toSvgY(0, yMin, yMax);
  const showXAxis = yMin <= 0 && yMax >= 0;
  const showYAxis = xMin <= 0 && xMax >= 0;

  return (
    <g className="select-none">
      {xTicks.map((t) => {
        const sx = toSvgX(t, xMin, xMax);
        return (
          <g key={`xt-${t}`}>
            <line
              x1={sx}
              y1={20}
              x2={sx}
              y2={H - 34}
              className="stroke-slate-200 dark:stroke-slate-800"
              strokeWidth={1}
            />
            {showXAxis && (
              <text
                x={sx}
                y={Math.min(H - 18, Math.max(32, oy + 14))}
                textAnchor="middle"
                className="fill-slate-500 text-[10px] dark:fill-slate-400"
              >
                {t}
              </text>
            )}
          </g>
        );
      })}
      {yTicks.map((t) => {
        const sy = toSvgY(t, yMin, yMax);
        return (
          <g key={`yt-${t}`}>
            <line
              x1={40}
              y1={sy}
              x2={W - 20}
              y2={sy}
              className="stroke-slate-200 dark:stroke-slate-800"
              strokeWidth={1}
            />
            {showYAxis && t !== 0 && (
              <text
                x={Math.max(34, ox - 6)}
                y={sy + 3}
                textAnchor="end"
                className="fill-slate-500 text-[10px] dark:fill-slate-400"
              >
                {t}
              </text>
            )}
          </g>
        );
      })}
      {showXAxis && (
        <line
          x1={40}
          y1={oy}
          x2={W - 20}
          y2={oy}
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth={1.3}
        />
      )}
      {showYAxis && (
        <line
          x1={ox}
          y1={20}
          x2={ox}
          y2={H - 34}
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth={1.3}
        />
      )}
      {showXAxis && (
        <text
          x={W - 14}
          y={oy + 4}
          className="fill-slate-600 text-[11px] font-semibold dark:fill-slate-300"
        >
          {xLabel}
        </text>
      )}
      {showYAxis && (
        <text
          x={ox + 6}
          y={16}
          className="fill-slate-600 text-[11px] font-semibold dark:fill-slate-300"
        >
          {yLabel}
        </text>
      )}
    </g>
  );
};

/* 1. MVT Tangent & Secant */
const MvtVisual: React.FC = () => {
  const [x0, setX0] = useState(1.2);
  // f(x) = -0.35(x - 2.2)^2 + 3.2 on [0.4, 4.0]
  const f = (x: number) => -0.35 * (x - 2.2) * (x - 2.2) + 3.2;
  const df = (x: number) => -0.7 * (x - 2.2);
  const a = 0.6;
  const b = 3.8;
  const secSlope = (f(b) - f(a)) / (b - a);
  const tanSlope = df(x0);
  const y0 = f(x0);
  const cExact = (a + b) / 2; // 2.2 for quadratic, wait symmetric: (f(b)-f(a))/(b-a) = -0.7((a+b)/2 - 2.2) = 0

  const curvePath = useMemo(() => buildPath(f, 0, 4.4, -0.5, 4.0), []);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible">
        <AxesGrid xMin={0} xMax={4.5} yMin={-0.5} yMax={4.0} xTicks={[1, 2, 3, 4]} yTicks={[1, 2, 3]} />
        <path d={curvePath} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        {/* Secant line AB */}
        <line
          x1={toSvgX(a, 0, 4.5)}
          y1={toSvgY(f(a), -0.5, 4.0)}
          x2={toSvgX(b, 0, 4.5)}
          y2={toSvgY(f(b), -0.5, 4.0)}
          className="stroke-amber-600 dark:stroke-amber-400"
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
        {/* Tangent at x0 */}
        <line
          x1={toSvgX(x0 - 1.1, 0, 4.5)}
          y1={toSvgY(y0 - 1.1 * tanSlope, -0.5, 4.0)}
          x2={toSvgX(x0 + 1.1, 0, 4.5)}
          y2={toSvgY(y0 + 1.1 * tanSlope, -0.5, 4.0)}
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth={2.2}
        />
        <circle cx={toSvgX(a, 0, 4.5)} cy={toSvgY(f(a), -0.5, 4.0)} r={4} className="fill-amber-600" />
        <circle cx={toSvgX(b, 0, 4.5)} cy={toSvgY(f(b), -0.5, 4.0)} r={4} className="fill-amber-600" />
        <circle cx={toSvgX(x0, 0, 4.5)} cy={toSvgY(y0, -0.5, 4.0)} r={5} className="fill-emerald-600" />
        <text
          x={toSvgX(a, 0, 4.5) - 6}
          y={toSvgY(f(a), -0.5, 4.0) - 8}
          className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
        >
          A(a, f(a))
        </text>
        <text
          x={toSvgX(b, 0, 4.5) - 18}
          y={toSvgY(f(b), -0.5, 4.0) - 8}
          className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
        >
          B(b, f(b))
        </text>
        <text
          x={toSvgX(x0, 0, 4.5) + 8}
          y={toSvgY(y0, -0.5, 4.0) - 8}
          className="fill-emerald-700 text-[10px] font-semibold dark:fill-emerald-300"
        >
          P(x = {x0.toFixed(1)})
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="mvt-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Slide point <span className="font-mono-num">x = {x0.toFixed(2)}</span> (MVT match at{' '}
            <span className="font-mono-num">c = {cExact.toFixed(1)}</span>)
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            Tangent slope: {tanSlope.toFixed(2)} | Secant slope: {secSlope.toFixed(2)}
          </span>
        </div>
        <input
          id="mvt-slider"
          type="range"
          min={0.6}
          max={3.8}
          step={0.05}
          value={x0}
          onChange={(e) => setX0(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 2. L'Hospital sin(x)/x near 0 */
const LhospitalVisual: React.FC = () => {
  const [xVal, setXVal] = useState(0.8);
  const f = (x: number) => (Math.abs(x) < 0.001 ? null : Math.sin(x) / x);
  const curve = useMemo(() => buildPath(f, -4, 4, -0.4, 1.3, 200), []);
  const val = Math.abs(xVal) < 0.01 ? 1 : Math.sin(xVal) / xVal;

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={-4} xMax={4} yMin={-0.4} yMax={1.3} xTicks={[-3, -2, -1, 1, 2, 3]} yTicks={[0.5, 1]} />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        {/* Hole at (0,1) */}
        <circle
          cx={toSvgX(0, -4, 4)}
          cy={toSvgY(1, -0.4, 1.3)}
          r={4.5}
          className="fill-white stroke-red-600 dark:fill-slate-900 dark:stroke-red-400"
          strokeWidth={2}
        />
        <text
          x={toSvgX(0, -4, 4) + 8}
          y={toSvgY(1, -0.4, 1.3) - 8}
          className="fill-red-600 text-[10px] font-semibold dark:fill-red-400"
        >
          0/0 hole approaches y = 1
        </text>
        <circle
          cx={toSvgX(xVal, -4, 4)}
          cy={toSvgY(val, -0.4, 1.3)}
          r={4.5}
          className="fill-emerald-600"
        />
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="lhop-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Approach <span className="font-mono-num">x = {xVal.toFixed(2)}</span>
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            sin(x)/x = {val.toFixed(5)}
          </span>
        </div>
        <input
          id="lhop-slider"
          type="range"
          min={-2.5}
          max={2.5}
          step={0.05}
          value={xVal}
          onChange={(e) => setXVal(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 3. Taylor / Maclaurin polynomial approximating sin(x) */
const TaylorVisual: React.FC = () => {
  const [deg, setDeg] = useState<1 | 3 | 5 | 7>(3);
  const exactPath = useMemo(() => buildPath((x) => Math.sin(x), -4.5, 4.5, -2.2, 2.2), []);
  const approxPath = useMemo(() => {
    const poly = (x: number) => {
      let sum = x;
      if (deg >= 3) sum -= Math.pow(x, 3) / 6;
      if (deg >= 5) sum += Math.pow(x, 5) / 120;
      if (deg >= 7) sum -= Math.pow(x, 7) / 5040;
      return sum;
    };
    return buildPath(poly, -4.5, 4.5, -2.2, 2.2);
  }, [deg]);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={-4.5} xMax={4.5} yMin={-2.2} yMax={2.2} xTicks={[-3, -1, 1, 3]} yTicks={[-1, 1]} />
        <path d={exactPath} fill="none" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth={2} strokeDasharray="5 4" />
        <path d={approxPath} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.5} />
        <text x={52} y={32} className="fill-slate-500 text-[10px] dark:fill-slate-400">
          Dashed: exact sin(x) | Solid: Maclaurin P_{deg}(x)
        </text>
      </svg>
      <div className="flex flex-wrap items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <span className="font-medium text-slate-700 dark:text-slate-300">Polynomial Degree:</span>
        {([1, 3, 5, 7] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDeg(d)}
            className={`min-h-[36px] rounded-md px-3 py-1 font-mono-num font-semibold transition-colors ${
              deg === d
                ? 'bg-blue-600 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            n = {d}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 4. Asymptotes to hyperbola / rational curve */
const AsymptotesVisual: React.FC = () => {
  // Cissoid / Rational: y = x + 1/x (oblique asymptote y = x, vertical asymptote x = 0)
  const curve = useMemo(() => buildPath((x) => (Math.abs(x) < 0.12 ? null : x + 1 / x), -4, 4, -4.5, 4.5, 220), []);
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={-4} xMax={4} yMin={-4.5} yMax={4.5} xTicks={[-3, -2, -1, 1, 2, 3]} yTicks={[-3, -1, 1, 3]} />
        {/* Oblique asymptote y = x */}
        <line
          x1={toSvgX(-4, -4, 4)}
          y1={toSvgY(-4, -4.5, 4.5)}
          x2={toSvgX(4, -4, 4)}
          y2={toSvgY(4, -4.5, 4.5)}
          className="stroke-amber-600 dark:stroke-amber-400"
          strokeWidth={1.6}
          strokeDasharray="6 4"
        />
        {/* Vertical asymptote x = 0 */}
        <line
          x1={toSvgX(0, -4, 4)}
          y1={20}
          x2={toSvgX(0, -4, 4)}
          y2={H - 34}
          className="stroke-red-500 dark:stroke-red-400"
          strokeWidth={1.6}
          strokeDasharray="4 4"
        />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        <text x={toSvgX(2.1, -4, 4)} y={toSvgY(1.6, -4.5, 4.5)} className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300">
          Oblique: y = x
        </text>
        <text x={toSvgX(0.15, -4, 4)} y={34} className="fill-red-600 text-[10px] font-semibold dark:fill-red-400">
          Vertical: x = 0
        </text>
      </svg>
    </div>
  );
};

/* 5. Curvature & Osculating Circle on y = 0.4 x^2 */
const CurvatureVisual: React.FC = () => {
  const [x0, setX0] = useState(0.5);
  const a = 0.4;
  const f = (x: number) => a * x * x;
  const yp = 2 * a * x0;
  const ypp = 2 * a;
  const R = Math.pow(1 + yp * yp, 1.5) / Math.abs(ypp);
  // Center of curvature (xc, yc)
  const xc = x0 - (yp * (1 + yp * yp)) / ypp;
  const yc = f(x0) + (1 + yp * yp) / ypp;

  const xMin = -3;
  const xMax = 3;
  const yMin = -0.5;
  const yMax = 4.0;
  const curve = useMemo(() => buildPath(f, xMin, xMax, yMin, yMax), []);

  // SVG scale ratio for circle rx, ry
  const pxPerX = (W - 60) / (xMax - xMin);
  const pxPerY = (H - 54) / (yMax - yMin);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} xTicks={[-2, -1, 1, 2]} yTicks={[1, 2, 3]} />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        <ellipse
          cx={toSvgX(xc, xMin, xMax)}
          cy={toSvgY(yc, yMin, yMax)}
          rx={R * pxPerX}
          ry={R * pxPerY}
          fill="none"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
        <line
          x1={toSvgX(x0, xMin, xMax)}
          y1={toSvgY(f(x0), yMin, yMax)}
          x2={toSvgX(xc, xMin, xMax)}
          y2={toSvgY(yc, yMin, yMax)}
          className="stroke-amber-600 dark:stroke-amber-400"
          strokeWidth={1.6}
        />
        <circle cx={toSvgX(x0, xMin, xMax)} cy={toSvgY(f(x0), yMin, yMax)} r={4.5} className="fill-blue-600" />
        <circle cx={toSvgX(xc, xMin, xMax)} cy={toSvgY(yc, yMin, yMax)} r={3.5} className="fill-emerald-600" />
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="curv-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Point on <span className="font-mono-num">y = 0.4x²</span>: x = {x0.toFixed(2)}
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            Radius of curvature R = {R.toFixed(2)} | κ = {(1 / R).toFixed(2)}
          </span>
        </div>
        <input
          id="curv-slider"
          type="range"
          min={-1.5}
          max={1.5}
          step={0.05}
          value={x0}
          onChange={(e) => setX0(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 6. Area Under Curve */
const AreaIntegralVisual: React.FC = () => {
  const [b, setB] = useState(2.2);
  const f = (x: number) => 0.35 * x * x + 0.6;
  const xMin = 0;
  const xMax = 3.2;
  const yMin = 0;
  const yMax = 4.2;
  const curve = useMemo(() => buildPath(f, xMin, xMax, yMin, yMax), []);

  const shadedPath = useMemo(() => {
    const a = 0.4;
    let d = `M${toSvgX(a, xMin, xMax)},${toSvgY(0, yMin, yMax)} `;
    for (let i = 0; i <= 50; i++) {
      const x = a + (i / 50) * (b - a);
      d += `L${toSvgX(x, xMin, xMax)},${toSvgY(f(x), yMin, yMax)} `;
    }
    d += `L${toSvgX(b, xMin, xMax)},${toSvgY(0, yMin, yMax)} Z`;
    return d;
  }, [b]);

  const area = (0.35 / 3) * (Math.pow(b, 3) - Math.pow(0.4, 3)) + 0.6 * (b - 0.4);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} xTicks={[1, 2, 3]} yTicks={[1, 2, 3, 4]} />
        <path d={shadedPath} className="fill-blue-500/20 stroke-none dark:fill-blue-400/25" />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        <line
          x1={toSvgX(0.4, xMin, xMax)}
          y1={toSvgY(0, yMin, yMax)}
          x2={toSvgX(0.4, xMin, xMax)}
          y2={toSvgY(f(0.4), yMin, yMax)}
          className="stroke-slate-500"
          strokeDasharray="3 3"
        />
        <line
          x1={toSvgX(b, xMin, xMax)}
          y1={toSvgY(0, yMin, yMax)}
          x2={toSvgX(b, xMin, xMax)}
          y2={toSvgY(f(b), yMin, yMax)}
          className="stroke-blue-700 dark:stroke-blue-300"
          strokeWidth={1.6}
        />
        <text x={toSvgX(0.4, xMin, xMax) - 4} y={H - 18} className="fill-slate-600 text-[10px] dark:fill-slate-400">
          a=0.4
        </text>
        <text x={toSvgX(b, xMin, xMax) - 4} y={H - 18} className="fill-blue-700 text-[10px] font-semibold dark:fill-blue-300">
          b={b.toFixed(1)}
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="area-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Upper limit <span className="font-mono-num">b = {b.toFixed(2)}</span>
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            Shaded Area ∫ y dx = {area.toFixed(3)} sq. units
          </span>
        </div>
        <input
          id="area-slider"
          type="range"
          min={0.8}
          max={2.9}
          step={0.05}
          value={b}
          onChange={(e) => setB(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 7. Volume of Revolution (Disk Method) */
const VolumeRevolutionVisual: React.FC = () => {
  const [sliceX, setSliceX] = useState(1.8);
  const f = (x: number) => Math.sqrt(x);
  const r = f(sliceX);
  const xMin = 0;
  const xMax = 3.6;
  const yMin = -2.1;
  const yMax = 2.1;
  const topCurve = useMemo(() => buildPath(f, 0, 3.2, yMin, yMax), []);
  const botCurve = useMemo(() => buildPath((x) => -f(x), 0, 3.2, yMin, yMax), []);

  const sx = toSvgX(sliceX, xMin, xMax);
  const oy = toSvgY(0, yMin, yMax);
  const pxPerY = (H - 54) / (yMax - yMin);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} xTicks={[1, 2, 3]} yTicks={[-1, 1]} />
        <path d={topCurve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.2} />
        <path d={botCurve} fill="none" className="stroke-blue-400/70 dark:stroke-blue-500/50" strokeWidth={1.8} strokeDasharray="4 3" />
        {/* End cap ellipse at x = 3.2 */}
        <ellipse
          cx={toSvgX(3.2, xMin, xMax)}
          cy={oy}
          rx={14}
          ry={Math.sqrt(3.2) * pxPerY}
          className="fill-blue-500/10 stroke-blue-500"
          strokeWidth={1.5}
        />
        {/* Interactive disk at sliceX */}
        <ellipse
          cx={sx}
          cy={oy}
          rx={10}
          ry={r * pxPerY}
          className="fill-emerald-500/25 stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth={2}
        />
        <line
          x1={sx}
          y1={oy}
          x2={sx}
          y2={toSvgY(r, yMin, yMax)}
          className="stroke-emerald-700 dark:stroke-emerald-300"
          strokeWidth={1.8}
        />
        <text x={sx + 12} y={toSvgY(r / 2, yMin, yMax)} className="fill-emerald-700 text-[10px] font-semibold dark:fill-emerald-300">
          r = √x = {r.toFixed(2)}
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="vol-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Cross-section disk at <span className="font-mono-num">x = {sliceX.toFixed(2)}</span>
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            Disk Area πy² = {(Math.PI * r * r).toFixed(2)}
          </span>
        </div>
        <input
          id="vol-slider"
          type="range"
          min={0.4}
          max={3.0}
          step={0.05}
          value={sliceX}
          onChange={(e) => setSliceX(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 8. Centroid & Moment of Inertia of Parabolic Spandrel */
const CentroidInertiaVisual: React.FC = () => {
  // Region under y = x^2 from 0 to 1 (scaled for display)
  const curve = useMemo(() => buildPath((x) => x * x, 0, 1.15, -0.1, 1.2), []);
  const xBar = 0.75; // 3/4
  const yBar = 0.3; // 3/10

  const shaded = useMemo(() => {
    let d = `M${toSvgX(0, -0.1, 1.2)},${toSvgY(0, -0.1, 1.2)} `;
    for (let i = 0; i <= 40; i++) {
      const x = i / 40;
      d += `L${toSvgX(x, -0.1, 1.2)},${toSvgY(x * x, -0.1, 1.2)} `;
    }
    d += `L${toSvgX(1, -0.1, 1.2)},${toSvgY(0, -0.1, 1.2)} Z`;
    return d;
  }, []);

  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={-0.1} xMax={1.2} yMin={-0.1} yMax={1.2} xTicks={[0.5, 1]} yTicks={[0.5, 1]} />
        <path d={shaded} className="fill-blue-500/20 stroke-none" />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.3} />
        {/* Vertical elemental strip */}
        <rect
          x={toSvgX(0.55, -0.1, 1.2)}
          y={toSvgY(0.55 * 0.55, -0.1, 1.2)}
          width={10}
          height={toSvgY(0, -0.1, 1.2) - toSvgY(0.55 * 0.55, -0.1, 1.2)}
          className="fill-amber-500/30 stroke-amber-600"
          strokeWidth={1.2}
        />
        {/* Centroid */}
        <circle cx={toSvgX(xBar, -0.1, 1.2)} cy={toSvgY(yBar, -0.1, 1.2)} r={5} className="fill-red-600" />
        <text
          x={toSvgX(xBar, -0.1, 1.2) + 8}
          y={toSvgY(yBar, -0.1, 1.2) + 4}
          className="fill-red-600 text-[10px] font-semibold dark:fill-red-400"
        >
          Centroid (3/4, 3/10)
        </text>
        <text x={toSvgX(0.45, -0.1, 1.2)} y={toSvgY(0.42, -0.1, 1.2)} className="fill-amber-700 text-[10px] dark:fill-amber-300">
          Strip dA = y dx
        </text>
      </svg>
    </div>
  );
};

/* 9. Improper Integral 1/x^p convergence */
const ImproperIntegralVisual: React.FC = () => {
  const [p, setP] = useState(1.5);
  const f = (x: number) => 1 / Math.pow(x, p);
  const xMin = 0.5;
  const xMax = 6.0;
  const yMin = 0;
  const yMax = 2.2;
  const curve = useMemo(() => buildPath(f, 0.7, xMax, yMin, yMax), [p]);
  const shaded = useMemo(() => {
    let d = `M${toSvgX(1, xMin, xMax)},${toSvgY(0, yMin, yMax)} `;
    for (let i = 0; i <= 60; i++) {
      const x = 1 + (i / 60) * 5;
      d += `L${toSvgX(x, xMin, xMax)},${toSvgY(Math.min(yMax, f(x)), yMin, yMax)} `;
    }
    d += `L${toSvgX(6, xMin, xMax)},${toSvgY(0, yMin, yMax)} Z`;
    return d;
  }, [p]);

  const converges = p > 1;

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} xTicks={[1, 2, 3, 4, 5]} yTicks={[1, 2]} />
        <path
          d={shaded}
          className={converges ? 'fill-emerald-500/20' : 'fill-red-500/20'}
        />
        <path
          d={curve}
          fill="none"
          className={converges ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-red-600 dark:stroke-red-400'}
          strokeWidth={2.4}
        />
        <text x={180} y={40} className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-200">
          {converges
            ? `p = ${p.toFixed(1)} > 1: Converges to 1/(p-1) = ${(1 / (p - 1)).toFixed(2)}`
            : `p = ${p.toFixed(1)} ≤ 1: Tail diverges (∞)`}
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label htmlFor="p-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Exponent <span className="font-mono-num">p = {p.toFixed(1)}</span> in ∫₁^∞ (1/xᵖ) dx
          </label>
          <span className={`font-semibold ${converges ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {converges ? 'Convergent' : 'Divergent'}
          </span>
        </div>
        <input
          id="p-slider"
          type="range"
          min={0.5}
          max={2.5}
          step={0.1}
          value={p}
          onChange={(e) => setP(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 10. RL Circuit Current Response */
const RlCircuitVisual: React.FC = () => {
  const [R, setR] = useState(100);
  const L = 0.5;
  const E = 20;
  const iMax = E / R;
  const tau = L / R;
  const tMax = 0.03;

  const curve = useMemo(
    () => buildPath((t) => (E / R) * (1 - Math.exp((-R * t) / L)), 0, tMax, 0, 0.45),
    [R]
  );

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={0} xMax={tMax} yMin={0} yMax={0.45} xLabel="t (s)" yLabel="i (A)" xTicks={[0.01, 0.02, 0.03]} yTicks={[0.1, 0.2, 0.3, 0.4]} />
        {/* Steady-state asymptote */}
        <line
          x1={toSvgX(0, 0, tMax)}
          y1={toSvgY(iMax, 0, 0.45)}
          x2={toSvgX(tMax, 0, tMax)}
          y2={toSvgY(iMax, 0, 0.45)}
          className="stroke-amber-600 dark:stroke-amber-400"
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.5} />
        <text x={220} y={toSvgY(iMax, 0, 0.45) - 6} className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300">
          Steady state E/R = {iMax.toFixed(2)} A
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="rl-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Resistance <span className="font-mono-num">R = {R} Ω</span> (L = 0.5 H, E = 20 V)
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            Time constant τ = L/R = {(tau * 1000).toFixed(1)} ms
          </span>
        </div>
        <input
          id="rl-slider"
          type="range"
          min={50}
          max={200}
          step={10}
          value={R}
          onChange={(e) => setR(parseInt(e.target.value, 10))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 11. Damped Mass-Spring System */
const MassSpringVisual: React.FC = () => {
  const [zeta, setZeta] = useState(0.25);
  const w0 = 3.0;
  const xFn = (t: number) => {
    if (zeta < 0.99) {
      const wd = w0 * Math.sqrt(1 - zeta * zeta);
      return Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t));
    }
    if (Math.abs(zeta - 1) <= 0.02) {
      return Math.exp(-w0 * t) * (1 + w0 * t);
    }
    const r1 = -w0 * (zeta - Math.sqrt(zeta * zeta - 1));
    const r2 = -w0 * (zeta + Math.sqrt(zeta * zeta - 1));
    return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
  };

  const curve = useMemo(() => buildPath(xFn, 0, 5, -0.9, 1.15, 200), [zeta]);
  const regime =
    zeta < 0.99 ? 'Underdamped (Oscillatory)' : Math.abs(zeta - 1) <= 0.02 ? 'Critically Damped' : 'Overdamped';

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={0} xMax={5} yMin={-0.9} yMax={1.15} xLabel="t" yLabel="x(t)" xTicks={[1, 2, 3, 4]} yTicks={[-0.5, 0.5, 1]} />
        <path d={curve} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        <text x={210} y={32} className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-200">
          {regime}
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="zeta-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Damping ratio <span className="font-mono-num">ζ = {zeta.toFixed(2)}</span>
          </label>
          <span className="font-semibold text-blue-700 dark:text-blue-400">{regime}</span>
        </div>
        <input
          id="zeta-slider"
          type="range"
          min={0.05}
          max={1.6}
          step={0.05}
          value={zeta}
          onChange={(e) => setZeta(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 12. Rotation of Axes */
const AxesRotationVisual: React.FC = () => {
  const [deg, setDeg] = useState(30);
  const rad = (deg * Math.PI) / 180;
  const cx = W / 2;
  const cy = H / 2;
  const L = 95;

  const px = 65;
  const py = -45; // screen y up is negative
  const X = px * Math.cos(rad) + -py * Math.sin(rad);
  const Y = -px * Math.sin(rad) + -py * Math.cos(rad);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {/* Original x, y axes */}
        <line x1={cx - 120} y1={cy} x2={cx + 120} y2={cy} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth={1.5} />
        <line x1={cx} y1={cy - 105} x2={cx} y2={cy + 105} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth={1.5} />
        <text x={cx + 124} y={cy + 4} className="fill-slate-500 text-[11px] font-semibold">
          x
        </text>
        <text x={cx + 6} y={cy - 102} className="fill-slate-500 text-[11px] font-semibold">
          y
        </text>
        {/* Rotated X, Y axes */}
        <line
          x1={cx - L * Math.cos(rad)}
          y1={cy + L * Math.sin(rad)}
          x2={cx + L * Math.cos(rad)}
          y2={cy - L * Math.sin(rad)}
          className="stroke-blue-600 dark:stroke-blue-400"
          strokeWidth={2}
        />
        <line
          x1={cx + L * Math.sin(rad)}
          y1={cy + L * Math.cos(rad)}
          x2={cx - L * Math.sin(rad)}
          y2={cy - L * Math.cos(rad)}
          className="stroke-blue-600 dark:stroke-blue-400"
          strokeWidth={2}
        />
        <text
          x={cx + (L + 10) * Math.cos(rad)}
          y={cy - (L + 10) * Math.sin(rad)}
          className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300"
        >
          X
        </text>
        <text
          x={cx - (L + 10) * Math.sin(rad)}
          y={cy - (L + 10) * Math.cos(rad)}
          className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300"
        >
          Y
        </text>
        <circle cx={cx + px} cy={cy + py} r={5} className="fill-emerald-600" />
        <text x={cx + px + 8} y={cy + py} className="fill-emerald-700 text-[10px] font-semibold dark:fill-emerald-300">
          P(X={(X / 20).toFixed(1)}, Y={(Y / 20).toFixed(1)})
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label htmlFor="rot-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Rotation angle <span className="font-mono-num">θ = {deg}°</span>
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            <MathText text="$x = X\\cos\\theta - Y\\sin\\theta$" />
          </span>
        </div>
        <input
          id="rot-slider"
          type="range"
          min={0}
          max={75}
          step={5}
          value={deg}
          onChange={(e) => setDeg(parseInt(e.target.value, 10))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 13. Polar Conics r = l / (1 + e cos theta) */
const PolarConicVisual: React.FC = () => {
  const [ecc, setEcc] = useState(0.6);
  const l = 1.6;
  const xMin = -3.5;
  const xMax = 3.5;
  const yMin = -2.4;
  const yMax = 2.4;

  const conicPath = useMemo(() => {
    let d = '';
    let penDown = false;
    for (let i = 0; i <= 360; i += 2) {
      const th = (i * Math.PI) / 180;
      const denom = 1 + ecc * Math.cos(th);
      if (Math.abs(denom) < 0.08) {
        penDown = false;
        continue;
      }
      const r = l / denom;
      if (r < 0 || r > 8) {
        penDown = false;
        continue;
      }
      const x = r * Math.cos(th);
      const y = r * Math.sin(th);
      if (x < xMin - 0.5 || x > xMax + 0.5 || y < yMin - 0.5 || y > yMax + 0.5) {
        penDown = false;
        continue;
      }
      d += `${penDown ? 'L' : 'M'}${toSvgX(x, xMin, xMax).toFixed(1)},${toSvgY(y, yMin, yMax).toFixed(1)} `;
      penDown = true;
    }
    return d.trim();
  }, [ecc]);

  const kind = ecc < 0.99 ? 'Ellipse (e < 1)' : Math.abs(ecc - 1) <= 0.03 ? 'Parabola (e = 1)' : 'Hyperbola (e > 1)';
  const dirX = l / ecc;

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        <AxesGrid xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} xTicks={[-3, -2, -1, 1, 2, 3]} yTicks={[-2, -1, 1, 2]} />
        {dirX <= xMax && (
          <line
            x1={toSvgX(dirX, xMin, xMax)}
            y1={20}
            x2={toSvgX(dirX, xMin, xMax)}
            y2={H - 34}
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth={1.4}
            strokeDasharray="4 4"
          />
        )}
        <path d={conicPath} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.4} />
        <circle cx={toSvgX(0, xMin, xMax)} cy={toSvgY(0, yMin, yMax)} r={4} className="fill-red-600" />
        <text x={toSvgX(0, xMin, xMax) + 6} y={toSvgY(0, yMin, yMax) - 6} className="fill-red-600 text-[10px] font-semibold dark:fill-red-400">
          Focus (pole)
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="ecc-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Eccentricity <span className="font-mono-num">e = {ecc.toFixed(2)}</span>
          </label>
          <span className="font-semibold text-blue-700 dark:text-blue-400">{kind}</span>
        </div>
        <input
          id="ecc-slider"
          type="range"
          min={0.2}
          max={1.6}
          step={0.05}
          value={ecc}
          onChange={(e) => setEcc(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 14. 3D Skew Lines & Shortest Distance */
const Lines3dVisual: React.FC = () => {
  const [az, setAz] = useState(35);
  const rad = (az * Math.PI) / 180;
  const project = (x: number, y: number, z: number): [number, number] => {
    const xr = x * Math.cos(rad) - y * Math.sin(rad);
    const yr = x * Math.sin(rad) + y * Math.cos(rad);
    return [W / 2 + xr * 26, H / 2 + 12 + yr * 11 - z * 24];
  };

  const [x1a, y1a] = project(-3, -1.5, -1);
  const [x1b, y1b] = project(3, -1.5, -1);
  const [x2a, y2a] = project(0, -3, 1.5);
  const [x2b, y2b] = project(0, 3, 1.5);
  const [px, py] = project(0, -1.5, -1);
  const [qx, qy] = project(0, -1.5, 1.5);

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {/* Coordinate triad */}
        {(() => {
          const [ox, oy] = project(0, 0, 0);
          const [xx, xy] = project(2.5, 0, 0);
          const [yx, yy] = project(0, 2.5, 0);
          const [zx, zy] = project(0, 0, 2.5);
          return (
            <g className="stroke-slate-300 dark:stroke-slate-700" strokeWidth={1.2}>
              <line x1={ox} y1={oy} x2={xx} y2={xy} />
              <line x1={ox} y1={oy} x2={yx} y2={yy} />
              <line x1={ox} y1={oy} x2={zx} y2={zy} />
            </g>
          );
        })()}
        {/* Line L1 (lower) */}
        <line x1={x1a} y1={y1a} x2={x1b} y2={y1b} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.5} />
        <text x={x1b + 4} y={y1b} className="fill-blue-700 text-[11px] font-semibold dark:fill-blue-300">
          L₁
        </text>
        {/* Line L2 (upper) */}
        <line x1={x2a} y1={y2a} x2={x2b} y2={y2b} className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={2.5} />
        <text x={x2b + 4} y={y2b} className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-300">
          L₂
        </text>
        {/* Common perpendicular SD */}
        <line x1={px} y1={py} x2={qx} y2={qy} className="stroke-red-600 dark:stroke-red-400" strokeWidth={2.2} strokeDasharray="4 3" />
        <circle cx={px} cy={py} r={4} className="fill-red-600" />
        <circle cx={qx} cy={qy} r={4} className="fill-red-600" />
        <text x={(px + qx) / 2 + 6} y={(py + qy) / 2} className="fill-red-600 text-[10px] font-semibold dark:fill-red-400">
          Shortest Distance (⊥ to both)
        </text>
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <label htmlFor="az-slider" className="font-medium text-slate-700 dark:text-slate-300">
          Rotate 3D view azimuth: <span className="font-mono-num">{az}°</span>
        </label>
        <input
          id="az-slider"
          type="range"
          min={-60}
          max={80}
          step={5}
          value={az}
          onChange={(e) => setAz(parseInt(e.target.value, 10))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 15. Sphere, Plane Section & Tangent Plane */
const SpherePlaneVisual: React.FC = () => {
  const [d, setD] = useState(0.5); // fraction of radius
  const R = 78;
  const cx = W / 2;
  const cy = H / 2;
  const distPx = d * R;
  const rSec = Math.sqrt(Math.max(0, R * R - distPx * distPx));

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {/* Sphere outline */}
        <circle cx={cx} cy={cy} r={R} className="fill-blue-500/10 stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.2} />
        {/* Equator */}
        <ellipse cx={cx} cy={cy} rx={R} ry={20} fill="none" className="stroke-blue-400/50" strokeDasharray="4 4" />
        {/* Cutting plane circle */}
        {rSec > 2 && (
          <ellipse
            cx={cx}
            cy={cy - distPx}
            rx={rSec}
            ry={rSec * 0.28}
            className="fill-emerald-500/25 stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2}
          />
        )}
        {/* Distance p from center C to plane */}
        <line x1={cx} y1={cy} x2={cx} y2={cy - distPx} className="stroke-amber-600" strokeWidth={2} />
        <line x1={cx} y1={cy} x2={cx + rSec} y2={cy - distPx} className="stroke-slate-500" strokeDasharray="3 3" strokeWidth={1.4} />
        <circle cx={cx} cy={cy} r={3.5} className="fill-slate-800 dark:fill-slate-200" />
        <text x={cx - 14} y={cy + 14} className="fill-slate-700 text-[10px] font-semibold dark:fill-slate-300">
          C
        </text>
        <text x={cx + 6} y={cy - distPx / 2} className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300">
          p = {d.toFixed(2)}R
        </text>
        {d >= 0.99 && (
          <g>
            <line x1={cx - 90} y1={cy - R} x2={cx + 90} y2={cy - R} className="stroke-red-600" strokeWidth={2} />
            <text x={cx + 35} y={cy - R - 6} className="fill-red-600 text-[10px] font-semibold">
              Tangent Plane (p = R)
            </text>
          </g>
        )}
      </svg>
      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="sphere-slider" className="font-medium text-slate-700 dark:text-slate-300">
            Plane distance <span className="font-mono-num">p / R = {d.toFixed(2)}</span>
          </label>
          <span className="font-mono-num text-slate-600 dark:text-slate-400">
            Section radius r = √(R² − p²) = {Math.sqrt(Math.max(0, 1 - d * d)).toFixed(2)}R
          </span>
        </div>
        <input
          id="sphere-slider"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={d}
          onChange={(e) => setD(parseFloat(e.target.value))}
          className="h-2 w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

/* 16. Right Circular Cone & Cylinder */
const ConeCylinderVisual: React.FC = () => {
  const [mode, setMode] = useState<'cone' | 'cylinder'>('cone');
  const cx = W / 2;

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {mode === 'cone' ? (
          <g>
            {/* Axis */}
            <line x1={cx} y1={28} x2={cx} y2={215} className="stroke-slate-400" strokeDasharray="5 4" strokeWidth={1.5} />
            {/* Base ellipse */}
            <ellipse cx={cx} cy={195} rx={82} ry={22} className="fill-blue-500/15 stroke-blue-600 dark:stroke-blue-400" strokeWidth={2} />
            {/* Generators */}
            <line x1={cx} y1={42} x2={cx - 82} y2={195} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.2} />
            <line x1={cx} y1={42} x2={cx + 82} y2={195} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.2} />
            <circle cx={cx} cy={42} r={4} className="fill-red-600" />
            <text x={cx + 8} y={44} className="fill-red-600 text-[10px] font-semibold dark:fill-red-400">
              Vertex V(α, β, γ)
            </text>
            <text x={cx + 12} y={100} className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300">
              Semi-vertical angle θ
            </text>
            <text x={cx + 52} y={135} className="fill-blue-700 text-[10px] font-semibold dark:fill-blue-300">
              Generator
            </text>
          </g>
        ) : (
          <g>
            {/* Axis */}
            <line x1={cx} y1={28} x2={cx} y2={215} className="stroke-slate-400" strokeDasharray="5 4" strokeWidth={1.5} />
            {/* Top and bottom ellipses */}
            <ellipse cx={cx} cy={62} rx={68} ry={18} className="fill-blue-500/15 stroke-blue-600 dark:stroke-blue-400" strokeWidth={2} />
            <ellipse cx={cx} cy={188} rx={68} ry={18} className="fill-blue-500/15 stroke-blue-600 dark:stroke-blue-400" strokeWidth={2} />
            {/* Side generators */}
            <line x1={cx - 68} y1={62} x2={cx - 68} y2={188} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.2} />
            <line x1={cx + 68} y1={62} x2={cx + 68} y2={188} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.2} />
            {/* Radius */}
            <line x1={cx} y1={188} x2={cx + 68} y2={188} className="stroke-emerald-600" strokeWidth={2} />
            <text x={cx + 22} y={182} className="fill-emerald-700 text-[10px] font-semibold dark:fill-emerald-300">
              Radius r
            </text>
            <text x={cx + 74} y={128} className="fill-blue-700 text-[10px] font-semibold dark:fill-blue-300">
              Generator ∥ Axis
            </text>
          </g>
        )}
      </svg>
      <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-950/60">
        <span className="font-medium text-slate-700 dark:text-slate-300">Surface:</span>
        <button
          type="button"
          onClick={() => setMode('cone')}
          className={`min-h-[36px] rounded-md px-3 py-1 font-semibold transition-colors ${
            mode === 'cone'
              ? 'bg-blue-600 text-white'
              : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          Right Circular Cone
        </button>
        <button
          type="button"
          onClick={() => setMode('cylinder')}
          className={`min-h-[36px] rounded-md px-3 py-1 font-semibold transition-colors ${
            mode === 'cylinder'
              ? 'bg-blue-600 text-white'
              : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          Right Circular Cylinder
        </button>
      </div>
    </div>
  );
};

export const MathVisual: React.FC<MathVisualProps> = ({visualId, title, explanation}) => {
  const renderVisual = () => {
    switch (visualId) {
      case 'mvt-tangent':
        return <MvtVisual />;
      case 'lhospital-sinc':
        return <LhospitalVisual />;
      case 'taylor-series':
        return <TaylorVisual />;
      case 'asymptotes-cissoid':
        return <AsymptotesVisual />;
      case 'curvature-circle':
        return <CurvatureVisual />;
      case 'area-integral':
        return <AreaIntegralVisual />;
      case 'volume-revolution':
        return <VolumeRevolutionVisual />;
      case 'centroid-inertia':
        return <CentroidInertiaVisual />;
      case 'improper-integral':
        return <ImproperIntegralVisual />;
      case 'ode-rl-circuit':
        return <RlCircuitVisual />;
      case 'ode-mass-spring':
        return <MassSpringVisual />;
      case 'axes-rotation':
        return <AxesRotationVisual />;
      case 'conics-polar':
        return <PolarConicVisual />;
      case 'lines-3d-distance':
        return <Lines3dVisual />;
      case 'sphere-plane-3d':
        return <SpherePlaneVisual />;
      case 'cone-cylinder-3d':
        return <ConeCylinderVisual />;
    }
  };

  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60 print-break-inside-avoid">
      <figcaption className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
        Visual Geometry: {title}
      </figcaption>
      {renderVisual()}
      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">
        <MathText text={explanation} />
      </p>
    </figure>
  );
};
