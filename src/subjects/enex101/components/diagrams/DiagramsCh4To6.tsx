import React from 'react';
import {
  ACSourceV,
  BJTSymbol,
  CapacitorH,
  CapacitorV,
  CurrentArrow,
  DCSourceH,
  DCSourceV,
  DiodeH,
  DiodeV,
  Ground,
  NodeDot,
  OpAmpSymbol,
  ResistorH,
  ResistorV,
  TerminalDot,
  Wire,
} from './SvgPrimitives';

export const renderDiagramCh4To6 = (id: string): React.ReactNode => {
  switch (id) {
    case 'ch4-pn-junction':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto max-w-[520px] mx-auto">
          <rect x={45} y={45} width={135} height={90} className="fill-sky-100/70 dark:fill-sky-900/30 stroke-slate-800 dark:stroke-slate-200" strokeWidth={1.8} />
          <rect x={180} y={45} width={60} height={90} className="fill-amber-100/70 dark:fill-amber-900/25 stroke-slate-800 dark:stroke-slate-200" strokeWidth={1.8} />
          <rect x={240} y={45} width={135} height={90} className="fill-emerald-100/70 dark:fill-emerald-900/25 stroke-slate-800 dark:stroke-slate-200" strokeWidth={1.8} />
          <text x={110} y={34} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold">P-type (Holes +)</text>
          <text x={210} y={34} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">Depletion</text>
          <text x={307} y={34} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[12px] font-bold">N-type (Electrons -)</text>
          {/* Majority carriers */}
          {[72, 92, 112].map((yy) => (
            <g key={yy}>
              <circle cx={75} cy={yy} r={6} className="fill-sky-500/20 stroke-sky-700 dark:stroke-sky-300" />
              <text x={75} y={yy + 3.5} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">+</text>
              <circle cx={115} cy={yy} r={6} className="fill-sky-500/20 stroke-sky-700 dark:stroke-sky-300" />
              <text x={115} y={yy + 3.5} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">+</text>
              <circle cx={305} cy={yy} r={6} className="fill-emerald-500/20 stroke-emerald-700 dark:stroke-emerald-300" />
              <text x={305} y={yy + 3} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">-</text>
              <circle cx={345} cy={yy} r={6} className="fill-emerald-500/20 stroke-emerald-700 dark:stroke-emerald-300" />
              <text x={345} y={yy + 3} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">-</text>
            </g>
          ))}
          {/* Immobile ions */}
          <text x={194} y={76} textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold">⊖</text>
          <text x={194} y={108} textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold">⊖</text>
          <text x={226} y={76} textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold">⊕</text>
          <text x={226} y={108} textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold">⊕</text>
          <text x={210} y={160} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
            Barrier Potential: Si ≈ 0.7 V | Ge ≈ 0.3 V
          </text>
        </svg>
      );

    case 'ch4-forward-reverse-bias':
      return (
        <svg viewBox="0 0 430 190" className="w-full h-auto max-w-[540px] mx-auto">
          <text x={105} y={22} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">Forward Bias (Conducts)</text>
          <DCSourceV x={45} y={65} h={60} label="V" plusTop />
          <Wire d="M 45 45 L 45 65" />
          <Wire d="M 45 125 L 45 150 L 175 150 L 175 125" />
          <Wire d="M 45 45 L 80 45" />
          <DiodeH x={80} y={45} w={55} dir="right" label="D (ON)" />
          <Wire d="M 135 45 L 175 45 L 175 65" />
          <ResistorV x={175} y={65} h={60} label="R" />
          <CurrentArrow x={65} y={45} dir="right" label="IF" ly={-10} />
          <text x={110} y={175} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">P to (+), N to (-) → Thin Depletion</text>

          <text x={320} y={22} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">Reverse Bias (Blocks)</text>
          <DCSourceV x={255} y={65} h={60} label="V" plusTop={false} />
          <Wire d="M 255 45 L 255 65" />
          <Wire d="M 255 125 L 255 150 L 385 150 L 385 125" />
          <Wire d="M 255 45 L 290 45" />
          <DiodeH x={290} y={45} w={55} dir="right" label="D (OFF)" />
          <Wire d="M 345 45 L 385 45 L 385 65" />
          <ResistorV x={385} y={65} h={60} label="R" />
          <text x={320} y={175} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">P to (-), N to (+) → Wide Depletion</text>
        </svg>
      );

    case 'ch4-diode-vi-curve':
      return (
        <svg viewBox="0 0 420 225" className="w-full h-auto max-w-[520px] mx-auto">
          <line x1={30} y1={130} x2={390} y2={130} strokeWidth={1.6} className="stroke-slate-500" />
          <line x1={210} y1={20} x2={210} y2={205} strokeWidth={1.6} className="stroke-slate-500" />
          {/* Forward curve */}
          <path d="M 210 130 L 255 128 Q 275 125 288 30" fill="none" strokeWidth={2.5} className="stroke-sky-600 dark:stroke-sky-400" />
          {/* Reverse + Zener breakdown */}
          <path d="M 210 130 L 95 135 L 82 195" fill="none" strokeWidth={2.5} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={375} y={122} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">+VF</text>
          <text x={35} y={122} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">-VR</text>
          <text x={216} y={32} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">+IF (mA)</text>
          <text x={216} y={198} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">-IR (μA)</text>
          <text x={265} y={144} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold font-mono">Vk ≈ 0.7V (Si)</text>
          <text x={108} y={168} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold font-mono">Breakdown (VBR)</text>
        </svg>
      );

    case 'ch4-diode-models':
      return (
        <svg viewBox="0 0 430 175" className="w-full h-auto max-w-[540px] mx-auto">
          <text x={70} y={24} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">1. Ideal Model</text>
          <line x1={20} y1={95} x2={120} y2={95} strokeWidth={1.2} className="stroke-slate-400" />
          <line x1={70} y1={40} x2={70} y2={145} strokeWidth={1.2} className="stroke-slate-400" />
          <path d="M 25 95 L 70 95 L 70 42" fill="none" strokeWidth={2.5} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={70} y={162} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">VK = 0V, rf = 0Ω</text>

          <text x={215} y={24} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">2. Practical (0.7V)</text>
          <line x1={165} y1={95} x2={265} y2={95} strokeWidth={1.2} className="stroke-slate-400" />
          <line x1={200} y1={40} x2={200} y2={145} strokeWidth={1.2} className="stroke-slate-400" />
          <path d="M 168 95 L 222 95 L 222 42" fill="none" strokeWidth={2.5} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={215} y={162} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">VD = 0.7V (Si)</text>

          <text x={358} y={24} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">3. Piecewise Linear</text>
          <line x1={305} y1={95} x2={410} y2={95} strokeWidth={1.2} className="stroke-slate-400" />
          <line x1={340} y1={40} x2={340} y2={145} strokeWidth={1.2} className="stroke-slate-400" />
          <path d="M 308 95 L 360 95 L 386 42" fill="none" strokeWidth={2.5} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <text x={358} y={162} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">0.7V + slope 1/rf</text>
        </svg>
      );

    case 'ch4-clipper-series-parallel':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          <text x={110} y={22} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">Parallel Positive Clipper</text>
          <Wire d="M 35 60 L 85 60" />
          <ResistorH x={85} y={60} w={60} label="R" />
          <Wire d="M 145 60 L 210 60" />
          <NodeDot x={170} y={60} />
          <Wire d="M 170 60 L 170 72" />
          <DiodeV x={170} y={72} h={50} dir="down" label="D" />
          <Wire d="M 170 122 L 170 145" />
          <Wire d="M 35 145 L 210 145" />
          <TerminalDot x={35} y={60} label="+" lx={-12} ly={4} />
          <TerminalDot x={35} y={145} label="-" lx={-12} ly={4} />
          <text x={22} y={106} className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">vi</text>
          <TerminalDot x={210} y={60} label="+" lx={12} ly={4} />
          <TerminalDot x={210} y={145} label="-" lx={12} ly={4} />
          <text x={224} y={106} className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">vo</text>
          {/* Output waveform */}
          <line x1={265} y1={105} x2={400} y2={105} strokeWidth={1.3} className="stroke-slate-400" />
          <path d="M 275 105 L 330 105 Q 358 165 388 105" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={275} y1={105} x2={388} y2={105} strokeDasharray="3 3" strokeWidth={1.2} className="stroke-amber-500" />
          <text x={332} y={75} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">Positive half clipped to 0V</text>
          <text x={332} y={168} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">Negative half passes (-Vm)</text>
        </svg>
      );

    case 'ch4-clamper-circuit':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          <Wire d="M 35 60 L 75 60" />
          <CapacitorH x={75} y={60} w={50} label="C" />
          <Wire d="M 125 60 L 220 60" />
          <NodeDot x={160} y={60} />
          <DiodeV x={160} y={60} h={85} dir="down" label="D" />
          <ResistorV x={210} y={60} h={85} label="RL" />
          <Wire d="M 35 145 L 220 145" />
          <TerminalDot x={35} y={60} />
          <TerminalDot x={35} y={145} />
          <text x={22} y={106} className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">vi</text>
          <TerminalDot x={220} y={60} />
          <TerminalDot x={220} y={145} />
          <text x={236} y={106} className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">vo</text>
          {/* Clamped waveform shifted down */}
          <line x1={265} y1={70} x2={400} y2={70} strokeWidth={1.3} className="stroke-slate-400" />
          <path d="M 275 70 Q 303 70 330 120 Q 358 170 388 70" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={332} y={55} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">0 V (Top clamped)</text>
          <text x={332} y={175} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">-2Vm (Shifted down)</text>
        </svg>
      );

    case 'ch4-clamper-2082-kartik':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          <Wire d="M 40 60 L 65 60" />
          <CapacitorH x={65} y={60} w={45} label="C" />
          <DCSourceH x={110} y={60} w={45} label="V" plusRight={false} />
          <DiodeH x={155} y={60} w={45} dir="left" label="D" />
          <Wire d="M 200 60 L 250 60" />
          <ResistorV x={225} y={60} h={85} label="R" />
          <Wire d="M 40 145 L 250 145" />
          <Ground x={70} y={145} />
          <TerminalDot x={40} y={60} label="+" lx={-10} />
          <TerminalDot x={40} y={145} label="-" lx={-10} />
          <TerminalDot x={250} y={60} label="+" lx={10} />
          <TerminalDot x={250} y={145} label="-" lx={10} />
          <text x={340} y={85} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">IOE 2082 Kartik Q5</text>
          <text x={340} y={104} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">D conducts when vi &gt; V</text>
          <text x={340} y={120} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">vo = vi - V (for vi &gt; V)</text>
        </svg>
      );

    case 'ch4-clamper-partial':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          <Wire d="M 45 60 L 85 60" />
          <ResistorH x={85} y={60} w={60} label="R" />
          <Wire d="M 145 60 L 225 60" />
          <NodeDot x={175} y={60} />
          <DiodeV x={175} y={60} h={45} dir="down" label="Si" />
          <DCSourceV x={175} y={105} h={40} label="3 V" labelPos="right" plusTop />
          <Wire d="M 45 145 L 225 145" />
          <TerminalDot x={45} y={60} label="+" lx={-12} />
          <TerminalDot x={45} y={145} label="-" lx={-12} />
          <text x={30} y={105} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">±6V</text>
          <TerminalDot x={225} y={60} label="+" lx={12} />
          <TerminalDot x={225} y={145} label="-" lx={12} />
          <text x={330} y={95} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">Clipped at +3.7 V</text>
          <text x={330} y={115} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">Negative passes to -6 V</text>
        </svg>
      );

    case 'ch4-zener-regulator':
    case 'ch4-zener-2082-chaitra': {
      const vs = id === 'ch4-zener-2082-chaitra' ? '15 V' : 'Vs';
      const rs = id === 'ch4-zener-2082-chaitra' ? '150 Ω' : 'Rs';
      const vz = id === 'ch4-zener-2082-chaitra' ? '10 V' : 'Vz';
      const rl = id === 'ch4-zener-2082-chaitra' ? '1 kΩ' : 'RL';
      return (
        <svg viewBox="0 0 400 190" className="w-full h-auto max-w-[490px] mx-auto">
          <DCSourceV x={60} y={65} h={60} label={vs} />
          <Wire d="M 60 45 L 60 65" />
          <Wire d="M 60 125 L 60 150 L 320 150 L 320 125" />
          <Wire d="M 60 45 L 110 45" />
          <ResistorH x={110} y={45} w={70} label={rs} />
          <Wire d="M 180 45 L 320 45 L 320 65" />
          <NodeDot x={225} y={45} />
          <NodeDot x={225} y={150} />
          <Wire d="M 225 45 L 225 65" />
          <DiodeV x={225} y={65} h={60} dir="up" type="zener" label={vz} labelPos="left" />
          <Wire d="M 225 125 L 225 150" />
          <ResistorV x={320} y={65} h={60} label={rl} />
          <CurrentArrow x={95} y={45} dir="right" label="Is" ly={-10} />
          <CurrentArrow x={225} y={56} dir="down" label="Iz" lx={15} ly={4} />
          <CurrentArrow x={320} y={56} dir="down" label="IL" lx={15} ly={4} />
        </svg>
      );
    }

    case 'ch4-special-diodes':
      return (
        <svg viewBox="0 0 430 185" className="w-full h-auto max-w-[540px] mx-auto">
          <DiodeH x={30} y={55} w={70} type="zener" label="Zener Diode" />
          <DiodeH x={175} y={55} w={70} type="led" label="LED (Emits light)" />
          <DiodeH x={320} y={55} w={70} type="photo" label="Photodiode" />
          <DiodeH x={95} y={135} w={75} type="varactor" label="Varactor (Cap.)" />
          <DiodeH x={255} y={135} w={75} type="tunnel" label="Tunnel Diode" />
        </svg>
      );

    case 'ch4-half-wave-rectifier':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto max-w-[520px] mx-auto">
          <ACSourceV x={55} y={60} h={60} label="Vac" />
          <Wire d="M 55 40 L 55 60" />
          <Wire d="M 55 120 L 55 145 L 300 145 L 300 120" />
          <Wire d="M 55 40 L 140 40" />
          <DiodeH x={140} y={40} w={60} dir="right" label="D1" />
          <Wire d="M 200 40 L 300 40 L 300 60" />
          <ResistorV x={300} y={60} h={60} label="RL" />
          <CurrentArrow x={245} y={40} dir="right" label="IL (DC)" ly={-10} />
          <text x={180} y={172} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
            Conducts only in positive half-cycle (ηmax = 40.6%, γ = 1.21)
          </text>
        </svg>
      );

    case 'ch4-center-tap-rectifier':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <ACSourceV x={45} y={70} h={60} label="Vin" />
          <Wire d="M 45 45 L 45 70" />
          <Wire d="M 45 130 L 45 155 L 95 155 L 95 45 L 45 45" />
          {/* Transformer secondary center-tapped */}
          <line x1={110} y1={40} x2={110} y2={160} strokeWidth={1.6} className="stroke-slate-500" />
          <line x1={116} y1={40} x2={116} y2={160} strokeWidth={1.6} className="stroke-slate-500" />
          <Wire d="M 130 45 L 180 45" />
          <DiodeH x={180} y={45} w={55} dir="right" label="D1" />
          <Wire d="M 235 45 L 265 45 L 265 155 L 235 155" />
          <Wire d="M 130 155 L 180 155" />
          <DiodeH x={180} y={155} w={55} dir="right" label="D2" />
          {/* Center tap to load */}
          <NodeDot x={130} y={100} label="CT" lx={-14} ly={4} />
          <Wire d="M 130 100 L 290 100" />
          <NodeDot x={265} y={100} />
          <Wire d="M 265 45 L 350 45 L 350 70" />
          <ResistorV x={350} y={70} h={60} label="RL" />
          <Wire d="M 350 130 L 350 155 L 290 155 L 290 100" />
          <text x={225} y={190} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
            Center-Tapped FWR: PIV = 2Vm | ηmax = 81.2%
          </text>
        </svg>
      );

    case 'ch4-bridge-rectifier':
      return (
        <svg viewBox="0 0 430 205" className="w-full h-auto max-w-[540px] mx-auto">
          <ACSourceV x={45} y={70} h={60} label="Vs" />
          <Wire d="M 45 45 L 45 70" />
          <Wire d="M 45 130 L 45 155 L 130 155" />
          <Wire d="M 45 45 L 190 45" />
          {/* Bridge diamond */}
          <NodeDot x={190} y={45} label="A" />
          <NodeDot x={130} y={100} label="-" lx={-12} />
          <NodeDot x={250} y={100} label="+" lx={12} />
          <NodeDot x={190} y={155} label="B" ly={16} />
          <line x1={190} y1={45} x2={250} y2={100} strokeWidth={1.8} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={130} y1={100} x2={190} y2={45} strokeWidth={1.8} className="stroke-slate-700 dark:stroke-slate-300" />
          <line x1={130} y1={100} x2={190} y2={155} strokeWidth={1.8} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={190} y1={155} x2={250} y2={100} strokeWidth={1.8} className="stroke-slate-700 dark:stroke-slate-300" />
          <text x={225} y={66} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">D1</text>
          <text x={148} y={66} className="fill-slate-600 dark:fill-slate-400 text-[10px] font-bold">D4</text>
          <text x={148} y={142} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">D2</text>
          <text x={225} y={142} className="fill-slate-600 dark:fill-slate-400 text-[10px] font-bold">D3</text>
          <Wire d="M 130 155 L 190 155" />
          {/* Load RL */}
          <Wire d="M 250 100 L 345 100 L 345 65" />
          <ResistorV x={345} y={65} h={65} label="RL" />
          <Wire d="M 345 130 L 345 165 L 130 165 L 130 100" />
          <text x={215} y={194} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
            Bridge FWR: 4 Diodes | PIV = Vm | γ = 0.482
          </text>
        </svg>
      );

    case 'ch5-bjt-npn-pnp':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto max-w-[520px] mx-auto">
          <BJTSymbol cx={115} cy={90} type="npn" label="NPN" />
          <text x={115} y={162} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
            Arrow OUT: IE = IB + IC
          </text>
          <BJTSymbol cx={305} cy={90} type="pnp" label="PNP" />
          <text x={305} y={162} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
            Arrow IN: IE = IB + IC
          </text>
        </svg>
      );

    case 'ch5-bjt-cb-ce-cc':
      return (
        <svg viewBox="0 0 430 185" className="w-full h-auto max-w-[540px] mx-auto">
          <text x={72} y={24} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">Common Base (CB)</text>
          <BJTSymbol cx={72} cy={88} type="npn" />
          <Ground x={44} y={88} />
          <text x={72} y={158} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">In: E | Out: C | α ≈ 0.99</text>

          <text x={215} y={24} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">Common Emitter (CE)</text>
          <BJTSymbol cx={215} cy={88} type="npn" />
          <Ground x={225} y={116} />
          <text x={215} y={158} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">In: B | Out: C | β ≈ 100</text>

          <text x={358} y={24} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">Common Collector (CC)</text>
          <BJTSymbol cx={358} cy={88} type="npn" />
          <text x={358} y={158} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">In: B | Out: E | Av ≈ 1</text>
        </svg>
      );

    case 'ch5-bjt-ce-chars':
      return (
        <svg viewBox="0 0 430 205" className="w-full h-auto max-w-[540px] mx-auto">
          <line x1={45} y1={160} x2={380} y2={160} strokeWidth={1.6} className="stroke-slate-500" />
          <line x1={45} y1={25} x2={45} y2={160} strokeWidth={1.6} className="stroke-slate-500" />
          {/* Saturation region shading */}
          <rect x={46} y={25} width={28} height={135} className="fill-amber-500/15" />
          {/* Cut-off shading */}
          <rect x={46} y={145} width={320} height={14} className="fill-rose-500/15" />
          {[55, 85, 115].map((yVal, idx) => (
            <path
              key={yVal}
              d={`M 45 160 Q 65 ${yVal} 85 ${yVal} L 350 ${yVal - 6}`}
              fill="none"
              strokeWidth={2}
              className="stroke-sky-600 dark:stroke-sky-400"
            />
          ))}
          <text x={358} y={52} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">IB3</text>
          <text x={358} y={82} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">IB2</text>
          <text x={358} y={112} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">IB1</text>
          <text x={200} y={140} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">Active Region (Amplifier)</text>
          <text x={100} y={40} className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">Saturation</text>
          <text x={220} y={156} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9px] font-bold">Cut-off (IB = 0)</text>
          <text x={375} y={176} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">VCE (V)</text>
          <text x={35} y={32} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">IC</text>
        </svg>
      );

    case 'ch5-bjt-fixed-bias':
      return (
        <svg viewBox="0 0 380 205" className="w-full h-auto max-w-[460px] mx-auto">
          <line x1={90} y1={28} x2={275} y2={28} strokeWidth={2} className="stroke-sky-700 dark:stroke-sky-400" />
          <text x={180} y={18} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+VCC = 22 V</text>
          <Wire d="M 120 28 L 120 45" />
          <ResistorV x={120} y={45} h={60} label="RB = 470 kΩ" labelPos="left" />
          <Wire d="M 120 105 L 120 120 L 200 120" />
          <Wire d="M 238 28 L 238 45" />
          <ResistorV x={238} y={45} h={50} label="RC = 9.1 kΩ" />
          <BJTSymbol cx={228} cy={120} type="npn" />
          <Ground x={238} y={148} />
          <text x={305} y={120} className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">β = 90</text>
        </svg>
      );

    case 'ch5-bjt-emitter-bias':
      return (
        <svg viewBox="0 0 390 220" className="w-full h-auto max-w-[480px] mx-auto">
          <line x1={90} y1={25} x2={275} y2={25} strokeWidth={2} className="stroke-sky-700 dark:stroke-sky-400" />
          <text x={180} y={16} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+VCC = 12 V</text>
          <Wire d="M 115 25 L 115 40" />
          <ResistorV x={115} y={40} h={55} label="RB = 420 kΩ" labelPos="left" />
          <Wire d="M 115 95 L 115 112 L 200 112" />
          <Wire d="M 238 25 L 238 38" />
          <ResistorV x={238} y={38} h={46} label="RC = 3 kΩ" />
          <BJTSymbol cx={228} cy={112} type="npn" />
          <Wire d="M 238 140 L 238 148" />
          <ResistorV x={238} y={148} h={46} label="RE = 2 kΩ" />
          <Ground x={238} y={194} />
          <text x={305} y={115} className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">β = 75</text>
        </svg>
      );

    case 'ch5-bjt-voltage-divider':
      return (
        <svg viewBox="0 0 390 230" className="w-full h-auto max-w-[480px] mx-auto">
          <line x1={80} y1={22} x2={285} y2={22} strokeWidth={2} className="stroke-sky-700 dark:stroke-sky-400" />
          <text x={180} y={14} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+VCC</text>
          <Wire d="M 125 22 L 125 40" />
          <ResistorV x={125} y={40} h={52} label="R1" labelPos="left" />
          <Wire d="M 125 92 L 125 115" />
          <NodeDot x={125} y={115} />
          <Wire d="M 125 115 L 200 115" />
          <ResistorV x={125} y={125} h={52} label="R2" labelPos="left" />
          <Wire d="M 125 115 L 125 125" />
          <Wire d="M 125 177 L 125 198 L 238 198" />
          <Wire d="M 238 22 L 238 38" />
          <ResistorV x={238} y={38} h={48} label="RC" />
          <BJTSymbol cx={228} cy={115} type="npn" />
          <Wire d="M 238 143 L 238 148" />
          <ResistorV x={238} y={148} h={45} label="RE" />
          <Wire d="M 238 193 L 238 198" />
          <Ground x={238} y={198} />
        </svg>
      );

    case 'ch5-bjt-dc-load-line':
      return (
        <svg viewBox="0 0 390 205" className="w-full h-auto max-w-[480px] mx-auto">
          <line x1={55} y1={165} x2={345} y2={165} strokeWidth={1.6} className="stroke-slate-500" />
          <line x1={55} y1={25} x2={55} y2={165} strokeWidth={1.6} className="stroke-slate-500" />
          {/* Load line */}
          <line x1={55} y1={45} x2={315} y2={165} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          {/* Q-point */}
          <circle cx={185} cy={105} r={5.5} className="fill-sky-600 dark:fill-sky-400" />
          <line x1={185} y1={105} x2={185} y2={165} strokeDasharray="3 3" strokeWidth={1.3} className="stroke-sky-600" />
          <line x1={55} y1={105} x2={185} y2={105} strokeDasharray="3 3" strokeWidth={1.3} className="stroke-sky-600" />
          <text x={195} y={98} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">Q-Point (VCEQ, ICQ)</text>
          <text x={62} y={42} className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">IC(sat) = VCC / (RC+RE)</text>
          <text x={315} y={182} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">VCE(cutoff) = VCC</text>
          <text x={38} y={110} textAnchor="end" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">ICQ</text>
          <text x={185} y={182} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">VCEQ</text>
        </svg>
      );

    case 'ch5-bjt-switch':
      return (
        <svg viewBox="0 0 380 195" className="w-full h-auto max-w-[460px] mx-auto">
          <text x={200} y={18} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+VCC</text>
          <Wire d="M 200 24 L 200 40" />
          <ResistorV x={200} y={40} h={48} label="RC" />
          <Wire d="M 70 112 L 100 112" />
          <ResistorH x={100} y={112} w={55} label="RB" />
          <Wire d="M 155 112 L 164 112" />
          <BJTSymbol cx={190} cy={112} type="npn" />
          <Ground x={200} y={140} />
          <NodeDot x={200} y={88} />
          <Wire d="M 200 88 L 285 88" />
          <TerminalDot x={285} y={88} label="Vout" lx={24} ly={4} />
          <text x={55} y={116} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">Vin</text>
          <text x={190} y={184} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
            Vin = 0V → Cut-off (Vout = VCC) | Vin = HIGH → Saturation (Vout ≈ 0.2V)
          </text>
        </svg>
      );

    case 'ch5-bjt-t-pi-model':
      return (
        <svg viewBox="0 0 430 190" className="w-full h-auto max-w-[540px] mx-auto">
          <text x={105} y={20} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">Hybrid-π Model</text>
          <TerminalDot x={25} y={60} label="B" lx={0} ly={-10} />
          <Wire d="M 25 60 L 65 60 L 65 75" />
          <ResistorV x={65} y={75} h={50} label="rπ" />
          <Wire d="M 65 125 L 65 145 L 185 145 L 185 125" />
          <TerminalDot x={115} y={145} label="E" lx={0} ly={16} />
          <polygon points="155,75 173,100 155,125 137,100" fill="none" strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={155} y={104} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-mono">gm·vbe</text>
          <Wire d="M 155 75 L 155 60 L 185 60" />
          <Wire d="M 155 125 L 155 145" />
          <TerminalDot x={185} y={60} label="C" lx={0} ly={-10} />

          <text x={320} y={20} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">Small-Signal T-Model</text>
          <TerminalDot x={245} y={95} label="B" lx={-10} ly={4} />
          <Wire d="M 245 95 L 305 95" />
          <NodeDot x={305} y={95} />
          <ResistorV x={305} y={105} h={42} label="re" />
          <Wire d="M 305 95 L 305 105" />
          <TerminalDot x={305} y={155} label="E" lx={0} ly={14} />
          <Wire d="M 305 147 L 305 155" />
          <polygon points="365,55 380,75 365,95 350,75" fill="none" strokeWidth={1.8} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <text x={392} y={78} className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono">α·ie</text>
          <Wire d="M 365 95 L 305 95" />
          <Wire d="M 365 55 L 365 38" />
          <TerminalDot x={365} y={38} label="C" lx={10} ly={4} />
        </svg>
      );

    case 'ch5-bjt-diff-amp':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-auto max-w-[490px] mx-auto">
          <line x1={95} y1={22} x2={305} y2={22} strokeWidth={2} className="stroke-sky-700 dark:stroke-sky-400" />
          <text x={200} y={14} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+VCC</text>
          <ResistorV x={135} y={32} h={46} label="RC1" labelPos="left" />
          <Wire d="M 135 22 L 135 32" />
          <ResistorV x={265} y={32} h={46} label="RC2" />
          <Wire d="M 265 22 L 265 32" />
          <BJTSymbol cx={125} cy={106} type="npn" />
          <BJTSymbol cx={275} cy={106} type="npn" />
          <text x={82} y={110} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">Vin1</text>
          <text x={312} y={110} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">Vin2</text>
          <Wire d="M 135 134 L 135 148 L 285 148 L 285 134" />
          <NodeDot x={205} y={148} />
          <ResistorV x={205} y={148} h={44} label="REE" />
          <text x={205} y={208} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">-VEE | Vo ∝ (Vin1 - Vin2)</text>
        </svg>
      );

    case 'ch5-jfet-structure':
    case 'ch5-emosfet-structure':
    case 'ch5-dmosfet-structure':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          <rect x={60} y={40} width={150} height={115} rx={4} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={135} y={102} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">P-Substrate</text>
          <rect x={85} y={40} width={35} height={30} className="fill-amber-200 dark:fill-amber-800/60 stroke-slate-800 dark:stroke-slate-200" />
          <text x={102} y={59} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-bold">n+</text>
          <rect x={150} y={40} width={35} height={30} className="fill-amber-200 dark:fill-amber-800/60 stroke-slate-800 dark:stroke-slate-200" />
          <text x={167} y={59} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-bold">n+</text>
          <rect x={120} y={32} width={30} height={8} className="fill-emerald-200 dark:fill-emerald-800 stroke-slate-700" />
          <text x={102} y={28} textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">S</text>
          <text x={135} y={22} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono">G (SiO2)</text>
          <text x={167} y={28} textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">D</text>
          {/* Symbol on right */}
          <line x1={275} y1={95} x2={310} y2={95} strokeWidth={1.8} className="stroke-slate-800 dark:stroke-slate-200" />
          <line x1={310} y1={72} x2={310} y2={118} strokeWidth={2} className="stroke-slate-800 dark:stroke-slate-200" />
          {/* Broken channel for E-MOSFET or solid for D-MOSFET */}
          {id === 'ch5-emosfet-structure' ? (
            <>
              <line x1={318} y1={72} x2={318} y2={84} strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
              <line x1={318} y1={89} x2={318} y2={101} strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
              <line x1={318} y1={106} x2={318} y2={118} strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
            </>
          ) : (
            <line x1={318} y1={72} x2={318} y2={118} strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
          )}
          <Wire d="M 318 76 L 348 76 L 348 45" />
          <Wire d="M 318 114 L 348 114 L 348 145" />
          <Wire d="M 318 95 L 348 95 L 348 114" />
          <text x={356} y={55} className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">D</text>
          <text x={265} y={99} className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">G</text>
          <text x={356} y={142} className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">S</text>
          <text x={210} y={180} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
            {id === 'ch5-emosfet-structure'
              ? 'N-Channel E-MOSFET: Induced channel for VGS > Vt'
              : id === 'ch5-dmosfet-structure'
              ? 'N-Channel D-MOSFET: Built-in channel (Enhancement + Depletion)'
              : 'N-Channel JFET: Reverse-biased PN gate controls channel width'}
          </text>
        </svg>
      );

    case 'ch5-mosfet-chars':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          {/* Transfer curve */}
          <line x1={35} y1={155} x2={185} y2={155} strokeWidth={1.5} className="stroke-slate-500" />
          <line x1={55} y1={30} x2={55} y2={165} strokeWidth={1.5} className="stroke-slate-500" />
          <path d="M 85 155 Q 130 140 165 40" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={85} y={170} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">Vt</text>
          <text x={115} y={24} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">Transfer Curve (ID vs VGS)</text>
          {/* Drain curve */}
          <line x1={230} y1={155} x2={390} y2={155} strokeWidth={1.5} className="stroke-slate-500" />
          <line x1={230} y1={30} x2={230} y2={155} strokeWidth={1.5} className="stroke-slate-500" />
          {[55, 88, 120].map((yy) => (
            <path key={yy} d={`M 230 155 Q 255 ${yy} 285 ${yy} L 380 ${yy - 3}`} fill="none" strokeWidth={2.2} className="stroke-emerald-600 dark:stroke-emerald-400" />
          ))}
          <text x={310} y={24} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">Drain Curve (ID vs VDS)</text>
          <text x={310} y={175} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">Ohmic (Triode) | Saturation</text>
        </svg>
      );

    case 'ch5-cmos-inverter':
      return (
        <svg viewBox="0 0 380 215" className="w-full h-auto max-w-[460px] mx-auto">
          <line x1={150} y1={22} x2={250} y2={22} strokeWidth={2} className="stroke-sky-700 dark:stroke-sky-400" />
          <text x={200} y={14} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+VDD</text>
          {/* PMOS top */}
          <rect x={165} y={40} width={70} height={46} rx={6} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-amber-700 dark:stroke-amber-400" />
          <text x={200} y={67} textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold font-mono">PMOS</text>
          <Wire d="M 200 22 L 200 40" />
          <Wire d="M 200 86 L 200 124" />
          {/* NMOS bottom */}
          <rect x={165} y={124} width={70} height={46} rx={6} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-sky-700 dark:stroke-sky-400" />
          <text x={200} y={151} textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-bold font-mono">NMOS</text>
          <Wire d="M 200 170 L 200 185" />
          <Ground x={200} y={185} />
          {/* Common Gate Input */}
          <Wire d="M 75 105 L 120 105 L 120 63 L 165 63" />
          <Wire d="M 120 105 L 120 147 L 165 147" />
          <TerminalDot x={75} y={105} label="Vin" lx={-22} ly={4} />
          {/* Output */}
          <NodeDot x={200} y={105} />
          <Wire d="M 200 105 L 305 105" />
          <TerminalDot x={305} y={105} label="Vout = Vin'" lx={42} ly={4} />
        </svg>
      );

    case 'ch6-opamp-model':
      return (
        <svg viewBox="0 0 400 185" className="w-full h-auto max-w-[490px] mx-auto">
          <OpAmpSymbol cx={195} cy={90} label="AOL" />
          <Wire d="M 75 68 L 161 68" />
          <Wire d="M 75 112 L 161 112" />
          <Wire d="M 229 90 L 315 90" />
          <TerminalDot x={75} y={68} label="V-" lx={-16} ly={4} />
          <TerminalDot x={75} y={112} label="V+" lx={-16} ly={4} />
          <TerminalDot x={315} y={90} label="Vout" lx={24} ly={4} />
          <line x1={195} y1={28} x2={195} y2={68} strokeWidth={1.5} className="stroke-slate-500" />
          <text x={195} y={20} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">+VCC</text>
          <line x1={195} y1={112} x2={195} y2={150} strokeWidth={1.5} className="stroke-slate-500" />
          <text x={195} y={164} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">-VEE</text>
        </svg>
      );

    case 'ch6-opamp-inverting':
      return (
        <svg viewBox="0 0 410 195" className="w-full h-auto max-w-[500px] mx-auto">
          <OpAmpSymbol cx={230} cy={110} invertTop />
          <TerminalDot x={45} y={88} label="Vin" lx={-18} ly={4} />
          <Wire d="M 45 88 L 75 88" />
          <ResistorH x={75} y={88} w={60} label="R1" />
          <Wire d="M 135 88 L 196 88" />
          <NodeDot x={165} y={88} label="Vx=0V" ly={16} />
          {/* Feedback Rf */}
          <Wire d="M 165 88 L 165 35 L 200 35" />
          <ResistorH x={200} y={35} w={65} label="Rf" />
          <Wire d="M 265 35 L 295 35 L 295 110" />
          <NodeDot x={295} y={110} />
          <Wire d="M 264 110 L 345 110" />
          <TerminalDot x={345} y={110} label="Vout" lx={24} ly={4} />
          {/* Non-inverting to ground */}
          <Wire d="M 165 132 L 196 132" />
          <Ground x={165} y={132} />
          <text x={205} y={182} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Av = Vout / Vin = -Rf / R1
          </text>
        </svg>
      );

    case 'ch6-opamp-non-inverting':
      return (
        <svg viewBox="0 0 410 195" className="w-full h-auto max-w-[500px] mx-auto">
          <OpAmpSymbol cx={235} cy={95} invertTop={false} />
          <TerminalDot x={65} y={73} label="Vin" lx={-18} ly={4} />
          <Wire d="M 65 73 L 201 73" />
          <Wire d="M 269 95 L 350 95" />
          <TerminalDot x={350} y={95} label="Vout" lx={24} ly={4} />
          {/* Feedback network to inverting (-) */}
          <Wire d="M 165 117 L 201 117" />
          <NodeDot x={165} y={117} />
          <Wire d="M 95 155 L 165 155 L 165 117" />
          <ResistorH x={95} y={155} w={55} label="R1" labelPos="bottom" />
          <Ground x={85} y={155} />
          <Wire d="M 85 155 L 95 155" />
          <Wire d="M 165 155 L 210 155" />
          <ResistorH x={210} y={155} w={60} label="Rf" labelPos="bottom" />
          <Wire d="M 270 155 L 305 155 L 305 95" />
          <NodeDot x={305} y={95} />
          <text x={205} y={24} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Av = 1 + Rf / R1
          </text>
        </svg>
      );

    case 'ch6-opamp-summing':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <OpAmpSymbol cx={245} cy={110} invertTop />
          <TerminalDot x={45} y={55} label="V1" lx={-16} ly={4} />
          <ResistorH x={45} y={55} w={60} label="R1" />
          <TerminalDot x={45} y={95} label="V2" lx={-16} ly={4} />
          <ResistorH x={45} y={95} w={60} label="R2" />
          <TerminalDot x={45} y={135} label="V3" lx={-16} ly={4} />
          <ResistorH x={45} y={135} w={60} label="R3" />
          <Wire d="M 105 55 L 145 55 L 145 135 L 105 135" />
          <Wire d="M 105 95 L 145 95" />
          <NodeDot x={145} y={88} />
          <Wire d="M 145 88 L 211 88" />
          <Wire d="M 145 88 L 145 30 L 210 30" />
          <ResistorH x={210} y={30} w={65} label="Rf" />
          <Wire d="M 275 30 L 310 30 L 310 110" />
          <NodeDot x={310} y={110} />
          <Wire d="M 279 110 L 360 110" />
          <TerminalDot x={360} y={110} label="Vout" lx={24} ly={4} />
          <Wire d="M 180 132 L 211 132" />
          <Ground x={180} y={132} />
          <text x={225} y={185} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
            Vout = -Rf (V1/R1 + V2/R2 + V3/R3)
          </text>
        </svg>
      );

    case 'ch6-opamp-subtractor':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <OpAmpSymbol cx={240} cy={100} invertTop />
          <TerminalDot x={50} y={78} label="V1" lx={-16} ly={4} />
          <ResistorH x={50} y={78} w={60} label="R1" />
          <Wire d="M 110 78 L 206 78" />
          <NodeDot x={150} y={78} />
          <Wire d="M 150 78 L 150 28 L 205 28" />
          <ResistorH x={205} y={28} w={65} label="R2" />
          <Wire d="M 270 28 L 305 28 L 305 100" />
          <NodeDot x={305} y={100} />
          <Wire d="M 274 100 L 355 100" />
          <TerminalDot x={355} y={100} label="Vout" lx={24} ly={4} />
          <TerminalDot x={50} y={122} label="V2" lx={-16} ly={4} />
          <ResistorH x={50} y={122} w={60} label="R3" />
          <Wire d="M 110 122 L 206 122" />
          <NodeDot x={150} y={122} />
          <ResistorV x={150} y={122} h={46} label="R4" />
          <Ground x={150} y={168} />
          <text x={265} y={185} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
            If R1=R3 and R2=R4: Vout = (R2/R1)(V2 - V1)
          </text>
        </svg>
      );

    case 'ch6-opamp-integrator':
      return (
        <svg viewBox="0 0 410 190" className="w-full h-auto max-w-[500px] mx-auto">
          <OpAmpSymbol cx={230} cy={105} invertTop />
          <TerminalDot x={45} y={83} label="Vin" lx={-18} ly={4} />
          <ResistorH x={45} y={83} w={65} label="R" />
          <Wire d="M 110 83 L 196 83" />
          <NodeDot x={155} y={83} />
          <Wire d="M 155 83 L 155 32 L 205 32" />
          <CapacitorH x={205} y={32} w={55} label="C" />
          <Wire d="M 260 32 L 300 32 L 300 105" />
          <NodeDot x={300} y={105} />
          <Wire d="M 264 105 L 345 105" />
          <TerminalDot x={345} y={105} label="Vout" lx={24} ly={4} />
          <Wire d="M 165 127 L 196 127" />
          <Ground x={165} y={127} />
          <text x={205} y={175} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Vout(t) = -(1/RC) ∫ Vin(t) dt
          </text>
        </svg>
      );

    case 'ch6-opamp-differentiator':
      return (
        <svg viewBox="0 0 410 190" className="w-full h-auto max-w-[500px] mx-auto">
          <OpAmpSymbol cx={230} cy={105} invertTop />
          <TerminalDot x={45} y={83} label="Vin" lx={-18} ly={4} />
          <CapacitorH x={45} y={83} w={65} label="C" />
          <Wire d="M 110 83 L 196 83" />
          <NodeDot x={155} y={83} />
          <Wire d="M 155 83 L 155 32 L 200 32" />
          <ResistorH x={200} y={32} w={65} label="R" />
          <Wire d="M 265 32 L 300 32 L 300 105" />
          <NodeDot x={300} y={105} />
          <Wire d="M 264 105 L 345 105" />
          <TerminalDot x={345} y={105} label="Vout" lx={24} ly={4} />
          <Wire d="M 165 127 L 196 127" />
          <Ground x={165} y={127} />
          <text x={205} y={175} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Vout(t) = -RC · (dVin / dt)
          </text>
        </svg>
      );

    case 'ch6-feedback-block':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto max-w-[520px] mx-auto">
          <TerminalDot x={30} y={60} label="Xs" lx={-14} ly={4} />
          <Wire d="M 30 60 L 80 60" />
          <circle cx={96} cy={60} r={16} strokeWidth={1.8} className="fill-white dark:fill-slate-900 stroke-slate-800 dark:stroke-slate-200" />
          <text x={96} y={64} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Σ</text>
          <text x={72} y={52} className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">+</text>
          <text x={102} y={88} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">±</text>
          <Wire d="M 112 60 L 175 60" />
          <rect x={175} y={38} width={85} height={44} rx={6} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-sky-700 dark:stroke-sky-400" />
          <text x={217} y={64} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Gain (A)</text>
          <Wire d="M 260 60 L 365 60" />
          <TerminalDot x={365} y={60} label="Xo" lx={18} ly={4} />
          <NodeDot x={310} y={60} />
          <Wire d="M 310 60 L 310 130 L 255 130" />
          <rect x={175} y={108} width={80} height={44} rx={6} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-amber-700 dark:stroke-amber-400" />
          <text x={215} y={134} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Feedback (β)</text>
          <Wire d="M 175 130 L 96 130 L 96 76" />
          <text x={210} y={175} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
            Negative FB: Af = A/(1+Aβ) | Positive FB (Oscillator): Aβ = 1∠0°
          </text>
        </svg>
      );

    case 'ch6-square-wave-gen':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <OpAmpSymbol cx={200} cy={100} invertTop />
          <NodeDot x={135} y={78} />
          <Wire d="M 135 78 L 166 78" />
          <CapacitorV x={135} y={105} h={50} label="C" labelPos="left" />
          <Wire d="M 135 78 L 135 105" />
          <Ground x={135} y={155} />
          {/* Feedback R from Vout to (-) */}
          <Wire d="M 135 78 L 135 28 L 170 28" />
          <ResistorH x={170} y={28} w={65} label="Rf" />
          <Wire d="M 235 28 L 275 28 L 275 100" />
          {/* Positive feedback R1, R2 */}
          <Wire d="M 166 122 L 166 155" />
          <NodeDot x={166} y={122} />
          <ResistorV x={166} y={145} h={42} label="R2" labelPos="left" />
          <Ground x={166} y={187} />
          <Wire d="M 166 155 L 210 155" />
          <ResistorH x={210} y={155} w={55} label="R1" labelPos="bottom" />
          <Wire d="M 265 155 L 275 155 L 275 100" />
          <NodeDot x={275} y={100} />
          <Wire d="M 234 100 L 345 100" />
          <TerminalDot x={345} y={100} label="Vout" lx={24} ly={4} />
          <text x={330} y={48} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">Square Wave</text>
          <path d="M 295 82 L 315 82 L 315 58 L 335 58 L 335 82 L 355 82 L 355 58 L 370 58" fill="none" strokeWidth={1.8} className="stroke-sky-600 dark:stroke-sky-400" />
        </svg>
      );

    case 'ch6-triangular-wave-gen':
      return (
        <svg viewBox="0 0 430 190" className="w-full h-auto max-w-[540px] mx-auto">
          <rect x={35} y={55} width={115} height={60} rx={6} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-sky-700 dark:stroke-sky-400" />
          <text x={92} y={82} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Comparator</text>
          <text x={92} y={98} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">(Schmitt Trigger)</text>
          <Wire d="M 150 85 L 215 85" />
          <CurrentArrow x={182} y={85} dir="right" label="Square" ly={-10} />
          <rect x={215} y={55} width={115} height={60} rx={6} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-amber-700 dark:stroke-amber-400" />
          <text x={272} y={82} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Op-Amp</text>
          <text x={272} y={98} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">Integrator (RC)</text>
          <Wire d="M 330 85 L 380 85" />
          <TerminalDot x={380} y={85} label="Vtri" lx={18} ly={4} />
          <Wire d="M 355 85 L 355 150 L 92 150 L 92 115" />
          <text x={225} y={170} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
            Integrating a Square Wave produces a Linear Triangular Wave
          </text>
        </svg>
      );

    case 'ch6-phase-shift-osc':
      return (
        <svg viewBox="0 0 430 205" className="w-full h-auto max-w-[540px] mx-auto">
          <OpAmpSymbol cx={280} cy={80} invertTop />
          <ResistorH x={150} y={58} w={50} label="R" />
          <Wire d="M 200 58 L 246 58" />
          <NodeDot x={210} y={58} />
          <Wire d="M 210 58 L 210 18 L 245 18" />
          <ResistorH x={245} y={18} w={60} label="Rf" />
          <Wire d="M 305 18 L 335 18 L 335 80" />
          <Wire d="M 314 80 L 365 80" />
          <TerminalDot x={365} y={80} label="Vout" lx={22} ly={4} />
          <Wire d="M 225 102 L 246 102" />
          <Ground x={225} y={102} />
          {/* 3-section RC phase shift network (180 deg) */}
          <Wire d="M 335 80 L 335 155 L 300 155" />
          <CapacitorH x={255} y={155} w={45} label="C" />
          <CapacitorH x={175} y={155} w={45} label="C" />
          <CapacitorH x={95} y={155} w={45} label="C" />
          <Wire d="M 220 155 L 255 155" />
          <Wire d="M 140 155 L 175 155" />
          <Wire d="M 95 155 L 65 155 L 65 58 L 150 58" />
          <ResistorV x={235} y={155} h={35} label="R" />
          <ResistorV x={155} y={155} h={35} label="R" />
          <Ground x={235} y={190} />
          <Ground x={155} y={190} />
        </svg>
      );

    case 'ch6-wien-bridge-osc':
      return (
        <svg viewBox="0 0 430 215" className="w-full h-auto max-w-[540px] mx-auto">
          <OpAmpSymbol cx={245} cy={95} invertTop={false} />
          <Wire d="M 279 95 L 365 95" />
          <TerminalDot x={365} y={95} label="Vout" lx={24} ly={4} />
          <NodeDot x={325} y={95} />
          {/* Negative feedback (Rf, R1) */}
          <Wire d="M 325 95 L 325 160 L 255 160" />
          <ResistorH x={195} y={160} w={60} label="Rf" labelPos="bottom" />
          <Wire d="M 195 160 L 170 160 L 170 117 L 211 117" />
          <NodeDot x={170} y={160} />
          <ResistorH x={100} y={160} w={60} label="R1" labelPos="bottom" />
          <Wire d="M 160 160 L 170 160" />
          <Ground x={95} y={160} />
          <Wire d="M 95 160 L 100 160" />
          {/* Positive feedback lead-lag RC network */}
          <Wire d="M 325 95 L 325 32 L 265 32" />
          <CapacitorH x={215} y={32} w={50} label="C" />
          <ResistorH x={155} y={32} w={60} label="R" />
          <Wire d="M 155 32 L 125 32 L 125 73 L 211 73" />
          <NodeDot x={125} y={73} />
          <ResistorV x={85} y={73} h={50} label="R" labelPos="left" />
          <CapacitorV x={125} y={73} h={50} label="C" />
          <Wire d="M 85 73 L 125 73" />
          <Wire d="M 85 123 L 125 123" />
          <Ground x={125} y={123} />
          <text x={285} y={198} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
            f0 = 1/(2πRC) | Gain = 1 + Rf/R1 ≥ 3 (Rf = 2·R1)
          </text>
        </svg>
      );

    case 'lab-1-bench':
      return (
        <svg viewBox="0 0 420 175" className="w-full h-auto max-w-[520px] mx-auto">
          <rect x={35} y={35} width={140} height={95} rx={6} strokeWidth={1.8} className="fill-slate-100 dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
          <text x={105} y={58} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">Function Generator</text>
          <text x={105} y={78} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">Sine / Square / Tri</text>
          <text x={105} y={96} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">Freq + Vpp</text>
          <Wire d="M 175 82 L 245 82" />
          <CurrentArrow x={210} y={82} dir="right" label="BNC Cable" ly={-10} />
          <rect x={245} y={35} width={140} height={95} rx={6} strokeWidth={1.8} className="fill-slate-900 stroke-slate-600" />
          <rect x={260} y={48} width={110} height={58} rx={3} className="fill-emerald-950 stroke-emerald-600" />
          <path d="M 268 77 q 12 -22 24 0 t 24 0 t 24 0 t 24 0" fill="none" strokeWidth={2} className="stroke-emerald-400" />
          <text x={315} y={122} textAnchor="middle" className="fill-slate-200 text-[10px] font-bold">Oscilloscope (CRO/DSO)</text>
        </svg>
      );

    case 'lab-11-ldr-sensor':
      return (
        <svg viewBox="0 0 400 190" className="w-full h-auto max-w-[490px] mx-auto">
          <text x={180} y={18} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">+5 V / +9 V DC</text>
          <Wire d="M 110 26 L 265 26" />
          <Wire d="M 110 26 L 110 42" />
          <ResistorV x={110} y={42} h={52} label="LDR" labelPos="left" />
          <Wire d="M 110 94 L 110 112" />
          <NodeDot x={110} y={112} />
          <Wire d="M 110 112 L 165 112" />
          <ResistorV x={110} y={112} h={52} label="10 kΩ" labelPos="left" />
          <Ground x={110} y={164} />
          <ResistorH x={165} y={112} w={45} label="1 kΩ" />
          <BJTSymbol cx={238} cy={112} type="npn" />
          <Wire d="M 248 26 L 248 40" />
          <DiodeV x={248} y={35} h={45} dir="down" label="LED" />
          <Wire d="M 248 80 L 248 84" />
          <Ground x={248} y={140} />
          <text x={325} y={96} className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">Dark → LED ON</text>
        </svg>
      );

    default:
      return null;
  }
};
