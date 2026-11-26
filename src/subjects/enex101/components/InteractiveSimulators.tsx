import React, { useState } from 'react';
import { MathText } from './MathText';

interface InteractiveSimulatorProps {
  widgetId:
    | 'dc-divider'
    | 'ac-wave-phasor'
    | 'rlc-impedance'
    | 'rectifier-zener'
    | 'bjt-loadline'
    | 'opamp-oscillator';
}

export const InteractiveSimulator: React.FC<InteractiveSimulatorProps> = ({ widgetId }) => {
  switch (widgetId) {
    case 'dc-divider':
      return <DcDividerSim />;
    case 'ac-wave-phasor':
      return <AcWavePhasorSim />;
    case 'rlc-impedance':
      return <RlcImpedanceSim />;
    case 'rectifier-zener':
      return <RectifierZenerSim />;
    case 'bjt-loadline':
      return <BjtLoadLineSim />;
    case 'opamp-oscillator':
      return <OpAmpOscSim />;
    default:
      return null;
  }
};

const DcDividerSim: React.FC = () => {
  const [vs, setVs] = useState(12);
  const [r1, setR1] = useState(4);
  const [r2, setR2] = useState(8);
  const [mode, setMode] = useState<'series' | 'parallel'>('series');

  const req = mode === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const iTotal = vs / req;
  const v1 = mode === 'series' ? iTotal * r1 : vs;
  const v2 = mode === 'series' ? iTotal * r2 : vs;
  const i1 = mode === 'series' ? iTotal : vs / r1;
  const i2 = mode === 'series' ? iTotal : vs / r2;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Interactive Circuit Explorer: Series vs. Parallel
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Adjust source voltage and resistors to see how current and voltage divide.
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('series')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
              mode === 'series'
                ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Series
          </button>
          <button
            type="button"
            onClick={() => setMode('parallel')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
              mode === 'parallel'
                ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Parallel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-3">
          <SliderField label="Source Voltage (Vs)" value={vs} min={5} max={24} step={1} unit="V" onChange={setVs} />
          <SliderField label="Resistor R1" value={r1} min={2} max={20} step={1} unit="Ω" onChange={setR1} />
          <SliderField label="Resistor R2" value={r2} min={2} max={20} step={1} unit="Ω" onChange={setR2} />
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
          <MetricTile label="Req" value={`${req.toFixed(2)} Ω`} />
          <MetricTile label="Total Current (I)" value={`${iTotal.toFixed(2)} A`} />
          <MetricTile label="V across R1" value={`${v1.toFixed(2)} V`} sub={`I1 = ${i1.toFixed(2)} A`} />
          <MetricTile label="V across R2" value={`${v2.toFixed(2)} V`} sub={`I2 = ${i2.toFixed(2)} A`} />
        </div>
      </div>
    </div>
  );
};

const AcWavePhasorSim: React.FC = () => {
  const [vm, setVm] = useState(100);
  const [freq, setFreq] = useState(50);
  const [phaseDeg, setPhaseDeg] = useState(0);

  const periodMs = 1000 / freq;
  const omega = 2 * Math.PI * freq;
  const vrms = vm / Math.SQRT2;
  const vavgFull = (2 * vm) / Math.PI;
  const vavgHalf = vm / Math.PI;

  // Build SVG sine wave path
  const points: string[] = [];
  for (let x = 0; x <= 240; x += 4) {
    const angle = (x / 240) * 2 * Math.PI + (phaseDeg * Math.PI) / 180;
    const y = 75 - Math.sin(angle) * (vm / 200) * 55;
    points.push(`${x === 0 ? 'M' : 'L'} ${30 + x} ${y.toFixed(1)}`);
  }

  const rad = (phaseDeg * Math.PI) / 180;
  const px = 345 + Math.cos(rad) * 42;
  const py = 75 - Math.sin(rad) * 42;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
        Interactive AC Waveform &amp; Phasor Visualizer
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
        <MathText text="Explore $v(t) = V_m \sin(\omega t + \phi)$ and observe RMS, average, and phase shift." />
      </p>

      <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-2 mb-4">
        <svg viewBox="0 0 420 155" className="w-full h-auto max-w-[520px] mx-auto">
          <line x1={25} y1={75} x2={275} y2={75} strokeWidth={1.2} className="stroke-slate-400" />
          <line x1={30} y1={15} x2={30} y2={135} strokeWidth={1.2} className="stroke-slate-400" />
          <path d={points.join(' ')} fill="none" strokeWidth={2.3} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={30} y1={75 - (vrms / 200) * 55} x2={270} y2={75 - (vrms / 200) * 55} strokeDasharray="4 3" strokeWidth={1.3} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={36} y={70 - (vrms / 200) * 55} className="fill-amber-700 dark:fill-amber-300 text-[9px] font-mono">Vrms</text>
          {/* Phasor circle */}
          <circle cx={345} cy={75} r={42} fill="none" strokeWidth={1.2} className="stroke-slate-300 dark:stroke-slate-700" />
          <line x1={300} y1={75} x2={390} y2={75} strokeWidth={1} className="stroke-slate-400" />
          <line x1={345} y1={30} x2={345} y2={120} strokeWidth={1} className="stroke-slate-400" />
          <line x1={345} y1={75} x2={px} y2={py} strokeWidth={2.5} className="stroke-sky-600 dark:stroke-sky-400" />
          <circle cx={px} cy={py} r={3.5} className="fill-amber-600 dark:fill-amber-400" />
          <text x={345} y={138} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
            Phasor ({phaseDeg}°)
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-3">
          <SliderField label="Peak Voltage (Vm)" value={vm} min={20} max={200} step={10} unit="V" onChange={setVm} />
          <SliderField label="Frequency (f)" value={freq} min={25} max={100} step={5} unit="Hz" onChange={setFreq} />
          <SliderField label="Phase Angle (φ)" value={phaseDeg} min={-90} max={90} step={15} unit="°" onChange={setPhaseDeg} />
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
          <MetricTile label="Time Period (T)" value={`${periodMs.toFixed(1)} ms`} sub={`ω = ${omega.toFixed(0)} rad/s`} />
          <MetricTile label="Vrms (Full Sine)" value={`${vrms.toFixed(1)} V`} sub={`Vpp = ${2 * vm} V`} />
          <MetricTile label="Vavg (Full-Wave)" value={`${vavgFull.toFixed(1)} V`} />
          <MetricTile label="Vavg (Half-Wave)" value={`${vavgHalf.toFixed(1)} V`} />
        </div>
      </div>
    </div>
  );
};

const RlcImpedanceSim: React.FC = () => {
  const [r, setR] = useState(10);
  const [lMh, setLMh] = useState(31.8);
  const [cUf, setCUf] = useState(63.6);
  const [freq, setFreq] = useState(50);

  const omega = 2 * Math.PI * freq;
  const xl = omega * (lMh / 1000);
  const xc = 1 / (omega * (cUf / 1e6));
  const xNet = xl - xc;
  const z = Math.hypot(r, xNet);
  const thetaDeg = (Math.atan2(xNet, r) * 180) / Math.PI;
  const pf = Math.cos((thetaDeg * Math.PI) / 180);
  const nature = Math.abs(xNet) < 0.2 ? 'Resonant (Unity PF)' : xNet > 0 ? 'Inductive (Current Lags)' : 'Capacitive (Current Leads)';

  // Triangle scale
  const scale = 95 / Math.max(z, 1);
  const bx = 55 + r * scale;
  const by = 105 - xNet * scale;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
        Interactive Series RLC Impedance &amp; Power Factor Explorer
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
        Observe how inductance, capacitance, and frequency shift the impedance triangle and power factor.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          <SliderField label="Resistance (R)" value={r} min={5} max={50} step={1} unit="Ω" onChange={setR} />
          <SliderField label="Inductance (L)" value={lMh} min={10} max={100} step={2} unit="mH" onChange={setLMh} />
          <SliderField label="Capacitance (C)" value={cUf} min={20} max={200} step={5} unit="μF" onChange={setCUf} />
          <SliderField label="Frequency (f)" value={freq} min={25} max={120} step={5} unit="Hz" onChange={setFreq} />
        </div>

        <div className="space-y-3">
          <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-2">
            <svg viewBox="0 0 260 155" className="w-full h-auto max-w-[320px] mx-auto">
              <line x1={55} y1={105} x2={bx} y2={105} strokeWidth={2.2} className="stroke-amber-600 dark:stroke-amber-400" />
              <line x1={bx} y1={105} x2={bx} y2={by} strokeWidth={2.2} className="stroke-sky-600 dark:stroke-sky-400" />
              <line x1={55} y1={105} x2={bx} y2={by} strokeWidth={2.5} className="stroke-slate-900 dark:stroke-slate-100" />
              <text x={130} y={144} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold font-mono">
                {nature}
              </text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <MetricTile label="XL / XC" value={`${xl.toFixed(1)} / ${xc.toFixed(1)} Ω`} />
            <MetricTile label="Impedance |Z|" value={`${z.toFixed(2)} Ω`} sub={`θ = ${thetaDeg.toFixed(1)}°`} />
            <MetricTile label="Power Factor" value={pf.toFixed(3)} sub={xNet >= 0 ? 'Lagging' : 'Leading'} />
            <MetricTile label="Net X (XL-XC)" value={`${xNet.toFixed(2)} Ω`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const RectifierZenerSim: React.FC = () => {
  const [vs, setVs] = useState(15);
  const [rs, setRs] = useState(150);
  const [vz, setVz] = useState(10);
  const [rl, setRl] = useState(1000);

  const vth = (vs * rl) / (rs + rl);
  const isOn = vth >= vz;
  const vl = isOn ? vz : vth;
  const isCurr = (vs - vl) / rs;
  const il = vl / rl;
  const iz = isOn ? Math.max(0, isCurr - il) : 0;
  const pz = vz * iz;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
        Interactive Zener Voltage Regulator Analyzer
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
        Test when the Zener diode turns ON using Thevenin check (<MathText text="$V_{th} \ge V_Z$" />) and inspect Zener current <MathText text="$I_Z$" />.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          <SliderField label="Input Voltage (Vs)" value={vs} min={8} max={30} step={1} unit="V" onChange={setVs} />
          <SliderField label="Series Resistor (Rs)" value={rs} min={50} max={500} step={10} unit="Ω" onChange={setRs} />
          <SliderField label="Zener Voltage (Vz)" value={vz} min={5} max={20} step={1} unit="V" onChange={setVz} />
          <SliderField label="Load Resistor (RL)" value={rl} min={200} max={2000} step={100} unit="Ω" onChange={setRl} />
        </div>
        <div className="space-y-2.5">
          <div
            className={`rounded-lg px-3 py-2 text-xs font-semibold ${
              isOn
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
            }`}
          >
            Status: {isOn ? 'REGULATING (Zener ON)' : 'NOT REGULATING (Zener OFF — Vth < Vz)'}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <MetricTile label="Open-ckt Vth" value={`${vth.toFixed(2)} V`} />
            <MetricTile label="Output Vout" value={`${vl.toFixed(2)} V`} />
            <MetricTile label="Zener Current Iz" value={`${(iz * 1000).toFixed(2)} mA`} />
            <MetricTile label="Zener Power Pz" value={`${(pz * 1000).toFixed(1)} mW`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const BjtLoadLineSim: React.FC = () => {
  const [vcc, setVcc] = useState(18);
  const [rcK, setRcK] = useState(3);
  const [rbK, setRbK] = useState(470);
  const [beta, setBeta] = useState(90);

  const ibMa = Math.max(0, (vcc - 0.7) / rbK);
  const icSatMa = vcc / rcK;
  const icMa = Math.min(beta * ibMa, icSatMa);
  const vce = Math.max(0.2, vcc - icMa * rcK);
  const region = ibMa <= 0 ? 'Cut-off' : beta * ibMa >= icSatMa ? 'Saturation' : 'Active (Linear)';

  // SVG coordinates on load line (x: 40..230 for 0..VCC, y: 120..25 for 0..icSat)
  const qx = 40 + (vce / vcc) * 190;
  const qy = 120 - (icMa / icSatMa) * 95;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
        Interactive BJT Fixed-Bias DC Load Line &amp; Q-Point
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
        Observe how changing <MathText text="$R_B, R_C,$ or $\beta$" /> shifts the Q-point along the DC load line.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          <SliderField label="Supply VCC" value={vcc} min={9} max={24} step={1} unit="V" onChange={setVcc} />
          <SliderField label="Collector Rc" value={rcK} min={1} max={10} step={0.5} unit="kΩ" onChange={setRcK} />
          <SliderField label="Base RB" value={rbK} min={100} max={800} step={20} unit="kΩ" onChange={setRbK} />
          <SliderField label="Current Gain (β)" value={beta} min={40} max={200} step={10} unit="" onChange={setBeta} />
        </div>
        <div className="space-y-2.5">
          <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-2">
            <svg viewBox="0 0 260 150" className="w-full h-auto max-w-[320px] mx-auto">
              <line x1={40} y1={120} x2={240} y2={120} strokeWidth={1.5} className="stroke-slate-500" />
              <line x1={40} y1={20} x2={40} y2={120} strokeWidth={1.5} className="stroke-slate-500" />
              <line x1={40} y1={25} x2={230} y2={120} strokeWidth={2.2} className="stroke-amber-600 dark:stroke-amber-400" />
              <circle cx={qx} cy={qy} r={5.5} className="fill-sky-600 dark:fill-sky-400" />
              <text x={230} y={136} textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">VCC = {vcc}V</text>
              <text x={46} y={24} className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">ICsat={icSatMa.toFixed(1)}mA</text>
              <text x={140} y={142} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold font-mono">
                Region: {region}
              </text>
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs font-mono">
            <MetricTile label="IB" value={`${(ibMa * 1000).toFixed(1)} μA`} />
            <MetricTile label="ICQ" value={`${icMa.toFixed(2)} mA`} />
            <MetricTile label="VCEQ" value={`${vce.toFixed(2)} V`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const OpAmpOscSim: React.FC = () => {
  const [mode, setMode] = useState<'inv' | 'noninv' | 'wien'>('inv');
  const [r1K, setR1K] = useState(10);
  const [rfK, setRfK] = useState(20);
  const [vin, setVin] = useState(1.5);
  const [cNf, setCNf] = useState(10);

  const av = mode === 'inv' ? -rfK / r1K : 1 + rfK / r1K;
  const vout = Math.max(-13, Math.min(13, av * vin));
  const f0 = 1 / (2 * Math.PI * (r1K * 1000) * (cNf * 1e-9));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Interactive Op-Amp &amp; Oscillator Calculator
        </h3>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['inv', 'noninv', 'wien'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[34px] ${
                mode === m
                  ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {m === 'inv' ? 'Inverting' : m === 'noninv' ? 'Non-Inverting' : 'Wien Bridge'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          <SliderField label={mode === 'wien' ? 'Bridge Resistor R' : 'Resistor R1'} value={r1K} min={1} max={100} step={1} unit="kΩ" onChange={setR1K} />
          <SliderField label="Feedback Resistor Rf" value={rfK} min={5} max={100} step={5} unit="kΩ" onChange={setRfK} />
          {mode === 'wien' ? (
            <SliderField label="Bridge Capacitor C" value={cNf} min={1} max={100} step={1} unit="nF" onChange={setCNf} />
          ) : (
            <SliderField label="Input Voltage Vin" value={vin} min={0.2} max={5} step={0.2} unit="V" onChange={setVin} />
          )}
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
          {mode === 'wien' ? (
            <>
              <MetricTile label="Frequency (f0)" value={f0 >= 1000 ? `${(f0 / 1000).toFixed(2)} kHz` : `${f0.toFixed(1)} Hz`} />
              <MetricTile label="Closed-Loop Gain" value={`${(1 + rfK / r1K).toFixed(2)}`} sub={1 + rfK / r1K >= 3 ? 'Oscillates (Av ≥ 3)' : 'Need Rf ≥ 2·R1'} />
            </>
          ) : (
            <>
              <MetricTile label="Voltage Gain (Av)" value={`${av.toFixed(2)}`} />
              <MetricTile label="Vout (±13V Sat)" value={`${vout.toFixed(2)} V`} sub={Math.abs(av * vin) > 13 ? 'Saturated!' : 'Linear'} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const SliderField: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (val: number) => void;
}> = ({ label, value, min, max, step, unit, onChange }) => (
  <label className="block">
    <div className="flex justify-between text-xs mb-1">
      <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
      <span className="font-mono font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
        {value} {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full accent-sky-600 dark:accent-sky-400 cursor-pointer h-2"
    />
  </label>
);

const MetricTile: React.FC<{ label: string; value: string; sub?: string }> = ({ label, value, sub }) => (
  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
    <div className="text-[11px] text-slate-500 dark:text-slate-400">{label}</div>
    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">{value}</div>
    {sub && <div className="text-[10px] text-sky-700 dark:text-sky-300 mt-0.5">{sub}</div>}
  </div>
);
