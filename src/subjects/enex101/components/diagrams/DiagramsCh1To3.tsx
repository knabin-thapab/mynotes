import React from 'react';
import {
  ACSourceV,
  ACSourceH,
  CapacitorH,
  CapacitorV,
  CurrentArrow,
  CurrentSourceH,
  CurrentSourceV,
  DCSourceH,
  DCSourceV,
  Ground,
  InductorH,
  NodeDot,
  ResistorH,
  ResistorV,
  TerminalDot,
  Wire,
} from './SvgPrimitives';

export const renderDiagramCh1To3 = (id: string): React.ReactNode => {
  switch (id) {
    case 'ch1-dc-ohm-basic':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto max-w-[460px] mx-auto">
          <Wire d="M 70 40 L 280 40 L 280 70" />
          <Wire d="M 280 130 L 280 155 L 70 155" />
          <Wire d="M 70 40 L 70 68" />
          <Wire d="M 70 128 L 70 155" />
          <DCSourceV x={70} y={68} h={60} label="V = 12 V" />
          <ResistorV x={280} y={70} h={60} label="R = 4 Ω" />
          <CurrentArrow x={175} y={40} dir="right" label="I = 3 A" ly={-10} />
          <Ground x={70} y={155} />
          <text x={175} y={102} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            V = I × R = 12 V
          </text>
        </svg>
      );

    case 'ch1-series-resistors':
      return (
        <svg viewBox="0 0 380 185" className="w-full h-auto max-w-[480px] mx-auto">
          <DCSourceV x={55} y={60} h={65} label="V = 24 V" />
          <Wire d="M 55 40 L 55 60" />
          <Wire d="M 55 125 L 55 150 L 325 150 L 325 40 L 300 40" />
          <Wire d="M 55 40 L 85 40" />
          <ResistorH x={85} y={40} w={65} label="R1 = 2 Ω" />
          <Wire d="M 150 40 L 165 40" />
          <ResistorH x={165} y={40} w={65} label="R2 = 4 Ω" />
          <Wire d="M 230 40 L 245 40" />
          <ResistorH x={245} y={40} w={65} label="R3 = 6 Ω" />
          <CurrentArrow x={70} y={40} dir="right" label="I = 2 A" ly={-10} />
          <text x={195} y={105} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Same current I through R1, R2, R3 | Req = R1 + R2 + R3 = 12 Ω
          </text>
        </svg>
      );

    case 'ch1-parallel-resistors':
      return (
        <svg viewBox="0 0 380 200" className="w-full h-auto max-w-[480px] mx-auto">
          <DCSourceV x={55} y={65} h={65} label="V = 12 V" />
          <Wire d="M 55 40 L 55 65" />
          <Wire d="M 55 130 L 55 160 L 310 160" />
          <Wire d="M 55 40 L 310 40" />
          <NodeDot x={180} y={40} label="A" />
          <NodeDot x={180} y={160} label="B" ly={16} />
          <Wire d="M 180 40 L 180 65" />
          <ResistorV x={180} y={65} h={65} label="R1 = 4 Ω" labelPos="left" />
          <Wire d="M 180 130 L 180 160" />
          <Wire d="M 310 40 L 310 65" />
          <ResistorV x={310} y={65} h={65} label="R2 = 12 Ω" labelPos="right" />
          <Wire d="M 310 130 L 310 160" />
          <CurrentArrow x={115} y={40} dir="right" label="I = 4 A" ly={-10} />
          <CurrentArrow x={180} y={56} dir="down" label="I1=3A" lx={24} ly={4} />
          <CurrentArrow x={310} y={56} dir="down" label="I2=1A" lx={24} ly={4} />
        </svg>
      );

    case 'ch1-kvl-loop':
      return (
        <svg viewBox="0 0 380 200" className="w-full h-auto max-w-[480px] mx-auto">
          <DCSourceV x={65} y={65} h={65} label="Vs = 20 V" />
          <Wire d="M 65 40 L 65 65" />
          <Wire d="M 65 130 L 65 160 L 310 160 L 310 130" />
          <Wire d="M 65 40 L 130 40" />
          <ResistorH x={130} y={40} w={80} label="R1 = 4 Ω" subLabel="+ V1=8V -" />
          <Wire d="M 210 40 L 310 40 L 310 65" />
          <ResistorV x={310} y={65} h={65} label="R2 = 6 Ω" />
          <text x={265} y={102} textAnchor="end" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">
            + V2 = 12V -
          </text>
          <path d="M 155 110 A 26 26 0 1 1 185 128" fill="none" strokeWidth={1.6} className="stroke-sky-600 dark:stroke-sky-400" />
          <CurrentArrow x={185} y={128} dir="left" />
          <text x={175} y={104} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            +20 - V1 - V2 = 0
          </text>
        </svg>
      );

    case 'ch1-kcl-node':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto max-w-[440px] mx-auto">
          <Wire d="M 40 95 L 175 95" />
          <Wire d="M 175 95 L 300 45" />
          <Wire d="M 175 95 L 300 145" />
          <Wire d="M 175 95 L 175 25" />
          <NodeDot x={175} y={95} label="Node N" lx={-30} ly={-12} />
          <CurrentArrow x={100} y={95} dir="right" label="I1 = 5 A (in)" ly={-12} />
          <CurrentArrow x={175} y={55} dir="down" label="I2 = 2 A (in)" lx={48} ly={4} />
          <CurrentArrow x={245} y={67} dir="right" label="I3 = 3 A (out)" ly={-12} />
          <CurrentArrow x={245} y={123} dir="right" label="I4 = 4 A (out)" ly={18} />
          <text x={175} y={175} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">
            Sum entering (5 + 2 = 7 A) = Sum leaving (3 + 4 = 7 A)
          </text>
        </svg>
      );

    case 'ch1-ideal-vs-practical-source':
      return (
        <svg viewBox="0 0 420 190" className="w-full h-auto max-w-[520px] mx-auto">
          {/* Ideal Voltage Source */}
          <text x={95} y={24} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
            Ideal Voltage Source
          </text>
          <DCSourceV x={50} y={65} h={60} label="Vs" />
          <Wire d="M 50 45 L 50 65" />
          <Wire d="M 50 125 L 50 150 L 145 150" />
          <Wire d="M 50 45 L 145 45" />
          <TerminalDot x={145} y={45} label="A" lx={12} ly={4} />
          <TerminalDot x={145} y={150} label="B" lx={12} ly={4} />
          <text x={105} y={175} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
            Rint = 0 Ω (Vout = Vs always)
          </text>
          {/* Practical Voltage Source */}
          <text x={305} y={24} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
            Practical Voltage Source
          </text>
          <DCSourceV x={235} y={65} h={60} label="Vs" />
          <Wire d="M 235 45 L 235 65" />
          <Wire d="M 235 125 L 235 150 L 370 150" />
          <Wire d="M 235 45 L 265 45" />
          <ResistorH x={265} y={45} w={60} label="Rint" />
          <Wire d="M 325 45 L 370 45" />
          <TerminalDot x={370} y={45} label="A" lx={12} ly={4} />
          <TerminalDot x={370} y={150} label="B" lx={12} ly={4} />
          <text x={305} y={175} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
            Vout = Vs - I × Rint
          </text>
        </svg>
      );

    case 'ch1-controlled-sources':
      return (
        <svg viewBox="0 0 430 220" className="w-full h-auto max-w-[540px] mx-auto">
          {[
            { x: 95, y: 55, title: 'VCVS', val: 'μ·Vx', isV: true },
            { x: 315, y: 55, title: 'CCVS', val: 'rm·Ix', isV: true },
            { x: 95, y: 160, title: 'VCCS', val: 'gm·Vx', isV: false },
            { x: 315, y: 160, title: 'CCCS', val: 'β·Ix', isV: false },
          ].map((item) => (
            <g key={item.title}>
              <line x1={item.x} y1={item.y - 34} x2={item.x} y2={item.y - 18} strokeWidth={1.7} className="stroke-slate-800 dark:stroke-slate-200" />
              <line x1={item.x} y1={item.y + 18} x2={item.x} y2={item.y + 34} strokeWidth={1.7} className="stroke-slate-800 dark:stroke-slate-200" />
              <polygon
                points={`${item.x},${item.y - 18} ${item.x + 18},${item.y} ${item.x},${item.y + 18} ${item.x - 18},${item.y}`}
                strokeWidth={1.8}
                className="fill-sky-50 dark:fill-slate-800 stroke-sky-700 dark:stroke-sky-400"
              />
              {item.isV ? (
                <>
                  <text x={item.x} y={item.y - 4} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">+</text>
                  <text x={item.x} y={item.y + 11} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">-</text>
                </>
              ) : (
                <>
                  <line x1={item.x} y1={item.y + 9} x2={item.x} y2={item.y - 9} strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
                  <polygon points={`${item.x - 4},${item.y - 3} ${item.x},${yArrow(item.y)} ${item.x + 4},${item.y - 3}`} className="fill-amber-600 dark:fill-amber-400" />
                </>
              )}
              <text x={item.x + 26} y={item.y - 2} className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">
                {item.title}
              </text>
              <text x={item.x + 26} y={item.y + 12} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
                {item.val}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'ch1-thevenin-process':
      return (
        <svg viewBox="0 0 420 190" className="w-full h-auto max-w-[520px] mx-auto">
          <rect x={25} y={35} width={110} height={120} rx={8} strokeWidth={1.6} className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x={80} y={90} textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold">Linear DC</text>
          <text x={80} y={106} textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold">Network</text>
          <Wire d="M 135 55 L 165 55" />
          <Wire d="M 135 135 L 165 135" />
          <TerminalDot x={165} y={55} label="A" lx={0} ly={-10} />
          <TerminalDot x={165} y={135} label="B" lx={0} ly={18} />
          <text x={198} y={98} textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[18px] font-bold">⇒</text>
          {/* Thevenin Equivalent */}
          <DCSourceV x={250} y={65} h={60} label="Vth" />
          <Wire d="M 250 55 L 250 65" />
          <Wire d="M 250 125 L 250 135 L 380 135" />
          <Wire d="M 250 55 L 270 55" />
          <ResistorH x={270} y={55} w={60} label="Rth" />
          <Wire d="M 330 55 L 380 55" />
          <TerminalDot x={355} y={55} label="A" lx={0} ly={-10} />
          <TerminalDot x={355} y={135} label="B" lx={0} ly={18} />
          <ResistorV x={380} y={62} h={66} label="RL" />
          <Wire d="M 380 55 L 380 62" />
          <Wire d="M 380 128 L 380 135" />
        </svg>
      );

    case 'ch1-norton-process':
      return (
        <svg viewBox="0 0 420 190" className="w-full h-auto max-w-[520px] mx-auto">
          <CurrentSourceV x={80} y={65} h={60} dir="up" label="IN" />
          <Wire d="M 80 45 L 80 65" />
          <Wire d="M 80 125 L 80 145 L 330 145 L 330 125" />
          <Wire d="M 80 45 L 330 45 L 330 65" />
          <ResistorV x={185} y={65} h={60} label="RN" />
          <Wire d="M 185 45 L 185 65" />
          <Wire d="M 185 125 L 185 145" />
          <NodeDot x={185} y={45} />
          <NodeDot x={185} y={145} />
          <TerminalDot x={255} y={45} label="A" lx={0} ly={-10} />
          <TerminalDot x={255} y={145} label="B" lx={0} ly={18} />
          <ResistorV x={330} y={65} h={60} label="RL" />
          <text x={205} y={175} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            IL = IN × RN / (RN + RL) | RN = Rth | IN = Vth / Rth
          </text>
        </svg>
      );

    case 'ch1-max-power':
      return (
        <svg viewBox="0 0 380 185" className="w-full h-auto max-w-[460px] mx-auto">
          <DCSourceV x={75} y={65} h={60} label="Vth" />
          <Wire d="M 75 45 L 75 65" />
          <Wire d="M 75 125 L 75 145 L 285 145 L 285 125" />
          <Wire d="M 75 45 L 125 45" />
          <ResistorH x={125} y={45} w={70} label="Rth" />
          <Wire d="M 195 45 L 285 45 L 285 65" />
          <ResistorV x={285} y={65} h={60} label="RL (Variable)" />
          <path d="M 268 112 L 302 78" strokeWidth={1.6} className="stroke-amber-600 dark:stroke-amber-400" />
          <polygon points="302,78 294,81 299,86" className="fill-amber-600 dark:fill-amber-400" />
          <text x={185} y={174} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Max Power when RL = Rth → Pmax = Vth² / (4·Rth)
          </text>
        </svg>
      );

    case 'ch1-ex-2082-chaitra-q1':
      // 2082 Chaitra Q1: 2A downward on left, 6Ω, 8Ω top bridge, 2Ω vertical, 20V battery (+ right), 10Ω vertical
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <CurrentSourceV x={55} y={85} h={65} dir="down" label="2 A" />
          <Wire d="M 55 75 L 55 85" />
          <Wire d="M 55 150 L 55 168 L 355 168 L 355 140" />
          <Wire d="M 55 75 L 95 75" />
          <ResistorH x={95} y={75} w={60} label="6 Ω" />
          <Wire d="M 155 75 L 190 75" />
          <NodeDot x={190} y={75} label="A" />
          <Wire d="M 190 75 L 190 90" />
          <ResistorV x={190} y={90} h={60} label="2 Ω" labelPos="right" />
          <Wire d="M 190 150 L 190 168" />
          <NodeDot x={190} y={168} />
          {/* Top 8 ohm branch */}
          <Wire d="M 190 75 L 190 30 L 240 30" />
          <ResistorH x={240} y={30} w={65} label="8 Ω" />
          <Wire d="M 305 30 L 355 30 L 355 75" />
          <NodeDot x={355} y={75} label="B" lx={12} ly={-4} />
          {/* Middle 20V branch */}
          <Wire d="M 190 75 L 245 75" />
          <DCSourceH x={245} y={75} w={55} label="20 V" plusRight />
          <Wire d="M 300 75 L 355 75" />
          {/* Right 10 ohm branch */}
          <Wire d="M 355 75 L 355 85" />
          <ResistorV x={355} y={85} h={55} label="10 Ω" />
        </svg>
      );

    case 'ch1-ex-2082-chaitra-q1-s1':
      return (
        <svg viewBox="0 0 420 190" className="w-full h-auto max-w-[500px] mx-auto">
          <text x={210} y={20} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
            Step 1: 2 A Source Active (20 V Source Short-Circuited)
          </text>
          <CurrentSourceV x={55} y={80} h={65} dir="down" label="2 A" />
          <Wire d="M 55 70 L 55 80" />
          <Wire d="M 55 145 L 55 165 L 355 165 L 355 138" />
          <Wire d="M 55 70 L 95 70" />
          <ResistorH x={95} y={70} w={60} label="6 Ω" />
          <Wire d="M 155 70 L 355 70" highlight />
          <NodeDot x={190} y={70} label="A=B" lx={-8} ly={-12} />
          <Wire d="M 190 70 L 190 88" />
          <ResistorV x={190} y={88} h={58} label="2 Ω" />
          <Wire d="M 190 146 L 190 165" />
          <Wire d="M 355 70 L 355 88" />
          <ResistorV x={355} y={88} h={50} label="10 Ω" />
          <text x={275} y={60} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">
            Short shorts out 8 Ω! (2 Ω || 10 Ω)
          </text>
        </svg>
      );

    case 'ch1-ex-2082-chaitra-q1-s2':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[500px] mx-auto">
          <text x={210} y={20} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
            Step 2: 20 V Source Active (2 A Source Open-Circuited)
          </text>
          <Wire d="M 185 165 L 355 165 L 355 138" />
          <NodeDot x={185} y={75} label="A" />
          <Wire d="M 185 75 L 185 90" />
          <ResistorV x={185} y={90} h={58} label="2 Ω" />
          <Wire d="M 185 148 L 185 165" />
          <Wire d="M 185 75 L 185 38 L 240 38" />
          <ResistorH x={240} y={38} w={60} label="8 Ω" />
          <Wire d="M 300 38 L 355 38 L 355 75" />
          <Wire d="M 185 75 L 240 75" />
          <DCSourceH x={240} y={75} w={55} label="20 V" plusRight />
          <Wire d="M 295 75 L 355 75" />
          <Wire d="M 355 75 L 355 88" />
          <ResistorV x={355} y={88} h={50} label="10 Ω" />
          <text x={95} y={100} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
            Left branch OPEN
          </text>
          <text x={95} y={115} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
            (no current in 6 Ω)
          </text>
        </svg>
      );

    case 'ch1-ex-2082-kartik-q1':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <DCSourceV x={55} y={85} h={65} label="24 V" />
          <Wire d="M 55 75 L 55 85" />
          <Wire d="M 55 150 L 55 170 L 365 170 L 365 145" />
          <Wire d="M 55 75 L 85 75" />
          <ResistorH x={85} y={75} w={60} label="3 Ω" />
          <Wire d="M 145 75 L 175 75" />
          <NodeDot x={175} y={75} />
          <Wire d="M 175 75 L 175 90" />
          <ResistorV x={175} y={90} h={60} label="6 Ω" />
          <Wire d="M 175 150 L 175 170" />
          {/* 4 ohm + 3 A parallel */}
          <Wire d="M 175 75 L 210 75" />
          <ResistorH x={210} y={75} w={65} label="4 Ω" />
          <Wire d="M 275 75 L 310 75" />
          <Wire d="M 195 75 L 195 30 L 215 30" />
          <CurrentSourceH x={215} y={30} w={55} dir="right" label="3 A" />
          <Wire d="M 270 30 L 295 30 L 295 75" />
          <NodeDot x={295} y={75} />
          <TerminalDot x={320} y={75} label="A" lx={0} ly={-12} />
          <TerminalDot x={320} y={170} label="B" lx={0} ly={16} />
          <Wire d="M 310 75 L 365 75 L 365 90" />
          <ResistorV x={365} y={90} h={55} label="RL" />
        </svg>
      );

    case 'ch1-ex-2082-kartik-q1-th':
      return (
        <svg viewBox="0 0 380 175" className="w-full h-auto max-w-[460px] mx-auto">
          <DCSourceV x={75} y={60} h={60} label="Vth = 28 V" />
          <Wire d="M 75 40 L 75 60" />
          <Wire d="M 75 120 L 75 145 L 290 145 L 290 120" />
          <Wire d="M 75 40 L 130 40" />
          <ResistorH x={130} y={40} w={70} label="Rth = 6 Ω" />
          <Wire d="M 200 40 L 290 40 L 290 60" />
          <ResistorV x={290} y={60} h={60} label="RL = 6 Ω" />
          <text x={185} y={166} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">
            Pmax = (28)² / (4 × 6) = 32.67 W
          </text>
        </svg>
      );

    case 'ch1-ex-2081-baishakh-q1':
      return (
        <svg viewBox="0 0 420 190" className="w-full h-auto max-w-[520px] mx-auto">
          <DCSourceV x={65} y={65} h={60} label="20 V" />
          <Wire d="M 65 45 L 65 65" />
          <Wire d="M 65 125 L 65 150 L 360 150 L 360 125" />
          <Wire d="M 65 45 L 100 45" />
          <ResistorH x={100} y={45} w={60} label="5 Ω" />
          <Wire d="M 160 45 L 185 45" />
          <NodeDot x={185} y={45} />
          <Wire d="M 185 45 L 185 65" />
          <ResistorV x={185} y={65} h={60} label="10 Ω" />
          <Wire d="M 185 125 L 185 150" />
          <Wire d="M 185 45 L 210 45" />
          <ResistorH x={210} y={45} w={60} label="10 Ω" />
          <Wire d="M 270 45 L 295 45" />
          <NodeDot x={295} y={45} />
          <Wire d="M 295 45 L 295 65" />
          <CurrentSourceV x={295} y={65} h={60} dir="up" label="4 A" labelPos="left" />
          <Wire d="M 295 125 L 295 150" />
          <Wire d="M 295 45 L 360 45 L 360 65" />
          <ResistorV x={360} y={65} h={60} label="RL" />
        </svg>
      );

    case 'ch1-ex-2081-kartik-q1':
      return (
        <svg viewBox="0 0 420 190" className="w-full h-auto max-w-[520px] mx-auto">
          <CurrentSourceV x={65} y={65} h={60} dir="down" label="3 A" />
          <Wire d="M 65 45 L 65 65" />
          <Wire d="M 65 125 L 65 150 L 355 150 L 355 125" />
          <Wire d="M 65 45 L 105 45" />
          <ResistorH x={105} y={45} w={65} label="6 Ω" />
          <Wire d="M 170 45 L 195 45" />
          <NodeDot x={195} y={45} />
          <Wire d="M 195 45 L 195 65" />
          <ResistorV x={195} y={65} h={60} label="4 Ω" />
          <Wire d="M 195 125 L 195 150" />
          <Wire d="M 195 45 L 245 45" />
          <DCSourceH x={245} y={45} w={55} label="16 V" plusRight />
          <Wire d="M 300 45 L 355 45 L 355 65" />
          <ResistorV x={355} y={65} h={60} label="RL = 8 Ω" />
        </svg>
      );

    case 'ch1-ex-2081-chaitra-q1':
      return (
        <svg viewBox="0 0 420 195" className="w-full h-auto max-w-[520px] mx-auto">
          <DCSourceV x={60} y={65} h={60} label="12 V" />
          <Wire d="M 60 45 L 60 65" />
          <Wire d="M 60 125 L 60 155 L 355 155 L 355 125" />
          <Wire d="M 60 45 L 145 45" />
          <NodeDot x={145} y={45} />
          <Wire d="M 145 45 L 145 65" />
          <ResistorV x={145} y={65} h={60} label="4 Ω" />
          <Wire d="M 145 125 L 145 155" />
          <Wire d="M 145 45 L 175 45" />
          <ResistorH x={175} y={45} w={65} label="2 Ω" />
          <Wire d="M 240 45 L 265 45" />
          <NodeDot x={265} y={45} />
          <Wire d="M 265 45 L 265 55" />
          <ResistorV x={265} y={55} h={45} label="6 Ω" />
          <DCSourceV x={265} y={100} h={45} label="10 V" labelPos="right" />
          <Wire d="M 265 145 L 265 155" />
          <Wire d="M 265 45 L 355 45 L 355 65" />
          <ResistorV x={355} y={65} h={60} label="RL = 2 kΩ" />
        </svg>
      );

    case 'ch1-series-parallel-red-orig':
      return (
        <svg viewBox="0 0 400 185" className="w-full h-auto max-w-[480px] mx-auto">
          <DCSourceV x={55} y={65} h={60} label="24 V" />
          <Wire d="M 55 45 L 55 65" />
          <Wire d="M 55 125 L 55 150 L 330 150 L 330 125" />
          <Wire d="M 55 45 L 95 45" />
          <ResistorH x={95} y={45} w={60} label="R1 = 2 Ω" />
          <Wire d="M 155 45 L 210 45" />
          <NodeDot x={210} y={45} label="A" />
          <Wire d="M 210 45 L 210 65" />
          <ResistorV x={210} y={65} h={60} label="R2 = 6 Ω" labelPos="left" />
          <Wire d="M 210 125 L 210 150" />
          <Wire d="M 210 45 L 330 45 L 330 65" />
          <ResistorV x={330} y={65} h={60} label="R3 = 3 Ω" />
        </svg>
      );

    case 'ch1-series-parallel-red-s1':
      return (
        <svg viewBox="0 0 380 175" className="w-full h-auto max-w-[460px] mx-auto">
          <text x={190} y={20} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
            After Reducing Parallel (6 Ω || 3 Ω = 2 Ω)
          </text>
          <DCSourceV x={65} y={65} h={60} label="24 V" />
          <Wire d="M 65 45 L 65 65" />
          <Wire d="M 65 125 L 65 150 L 290 150 L 290 125" />
          <Wire d="M 65 45 L 125 45" />
          <ResistorH x={125} y={45} w={65} label="R1 = 2 Ω" />
          <Wire d="M 190 45 L 290 45 L 290 65" />
          <ResistorV x={290} y={65} h={60} label="R23 = 2 Ω" />
        </svg>
      );

    case 'ch1-series-parallel-red-s2':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-auto max-w-[440px] mx-auto">
          <text x={180} y={20} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
            Final Equivalent Circuit (Req = 2 + 2 = 4 Ω)
          </text>
          <DCSourceV x={75} y={60} h={60} label="24 V" />
          <Wire d="M 75 45 L 75 60" />
          <Wire d="M 75 120 L 75 145 L 265 145 L 265 120" />
          <Wire d="M 75 45 L 265 45 L 265 60" />
          <ResistorV x={265} y={60} h={60} label="Req = 4 Ω" />
          <CurrentArrow x={170} y={45} dir="right" label="I = 24 / 4 = 6 A" ly={-10} />
        </svg>
      );

    case 'ch2-ac-generator':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          {/* N and S magnetic poles */}
          <rect x={25} y={55} width={52} height={85} rx={4} className="fill-sky-100 dark:fill-sky-900/40 stroke-sky-700 dark:stroke-sky-400" strokeWidth={1.8} />
          <text x={51} y={102} textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[16px] font-bold">N</text>
          <rect x={225} y={55} width={52} height={85} rx={4} className="fill-amber-100 dark:fill-amber-900/40 stroke-amber-700 dark:stroke-amber-400" strokeWidth={1.8} />
          <text x={251} y={102} textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[16px] font-bold">S</text>
          {/* Magnetic flux lines */}
          {[72, 98, 124].map((yy) => (
            <line key={yy} x1={77} y1={yy} x2={225} y2={yy} strokeDasharray="4 4" strokeWidth={1.2} className="stroke-slate-400 dark:stroke-slate-500" />
          ))}
          {/* Rotating armature coil */}
          <polygon points="118,68 188,52 188,128 118,144" fill="none" strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
          <text x={152} y={44} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">
            Coil rotates at ω rad/s
          </text>
          {/* Output wave preview */}
          <path d="M 305 98 q 20 -45 40 0 t 40 0" fill="none" strokeWidth={2.2} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={300} y1={98} x2={395} y2={98} strokeWidth={1} className="stroke-slate-400" />
          <text x={350} y={135} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">
            e(t) = Em sin(ωt)
          </text>
          <text x={152} y={180} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
            Faraday's Law: e = -N dΦ/dt = N·B·A·ω·sin(ωt)
          </text>
        </svg>
      );

    case 'ch2-sine-characteristics':
      return (
        <svg viewBox="0 0 430 220" className="w-full h-auto max-w-[540px] mx-auto">
          <line x1={40} y1={110} x2={400} y2={110} strokeWidth={1.5} className="stroke-slate-400 dark:stroke-slate-500" />
          <line x1={50} y1={25} x2={50} y2={195} strokeWidth={1.5} className="stroke-slate-400 dark:stroke-slate-500" />
          <path
            d="M 50 110 C 80 30, 120 30, 150 110 C 180 190, 220 190, 250 110 C 280 30, 320 30, 350 110"
            fill="none"
            strokeWidth={2.4}
            className="stroke-sky-600 dark:stroke-sky-400"
          />
          {/* Peak Vm */}
          <line x1={100} y1={110} x2={100} y2={50} strokeDasharray="3 3" strokeWidth={1.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={105} y={44} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">+Vm (Peak)</text>
          {/* Negative Peak */}
          <line x1={200} y1={110} x2={200} y2={170} strokeDasharray="3 3" strokeWidth={1.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={205} y={182} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">-Vm</text>
          {/* Vpp marker */}
          <line x1={365} y1={50} x2={365} y2={170} strokeWidth={1.4} className="stroke-slate-600 dark:stroke-slate-300" />
          <line x1={359} y1={50} x2={371} y2={50} strokeWidth={1.4} className="stroke-slate-600 dark:stroke-slate-300" />
          <line x1={359} y1={170} x2={371} y2={170} strokeWidth={1.4} className="stroke-slate-600 dark:stroke-slate-300" />
          <text x={375} y={114} className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">Vpp=2Vm</text>
          {/* Time period T */}
          <line x1={50} y1={200} x2={250} y2={200} strokeWidth={1.6} className="stroke-sky-700 dark:stroke-sky-300" />
          <text x={150} y={214} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-semibold font-mono">
            One Cycle = T (2π rad)
          </text>
          <text x={150} y={124} className="fill-slate-500 text-[10px] font-mono">π</text>
          <text x={250} y={124} className="fill-slate-500 text-[10px] font-mono">2π</text>
        </svg>
      );

    case 'ch2-avg-rms-visual':
      return (
        <svg viewBox="0 0 420 205" className="w-full h-auto max-w-[520px] mx-auto">
          <line x1={40} y1={145} x2={390} y2={145} strokeWidth={1.5} className="stroke-slate-400" />
          <line x1={50} y1={25} x2={50} y2={160} strokeWidth={1.5} className="stroke-slate-400" />
          <path d="M 50 145 Q 125 -5 200 145" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <path d="M 200 145 Q 275 -5 350 145" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          {/* Peak line */}
          <line x1={50} y1={70} x2={370} y2={70} strokeDasharray="4 4" strokeWidth={1.2} className="stroke-slate-400" />
          <text x={375} y={73} className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">Vm</text>
          {/* RMS line 0.707 Vm */}
          <line x1={50} y1={92} x2={370} y2={92} strokeWidth={1.8} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={280} y={88} className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold font-mono">
            Vrms = 0.707 Vm
          </text>
          {/* Avg line 0.637 Vm */}
          <line x1={50} y1={105} x2={370} y2={105} strokeDasharray="6 3" strokeWidth={1.8} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <text x={280} y={118} className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold font-mono">
            Vavg = 0.637 Vm
          </text>
          <text x={210} y={185} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
            Full-Wave Sine: Vrms = Vm/√2 &gt; Vavg = 2Vm/π (Form Factor = 1.11)
          </text>
        </svg>
      );

    case 'ch2-half-wave-rect':
      return (
        <svg viewBox="0 0 400 175" className="w-full h-auto max-w-[480px] mx-auto">
          <line x1={35} y1={120} x2={375} y2={120} strokeWidth={1.5} className="stroke-slate-400" />
          <line x1={45} y1={25} x2={45} y2={140} strokeWidth={1.5} className="stroke-slate-400" />
          <path d="M 45 120 Q 100 0 155 120 L 265 120 Q 320 0 375 120" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={100} y={50} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-mono">Vm</text>
          <text x={155} y={136} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">π</text>
          <text x={265} y={136} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">2π</text>
          <text x={210} y={160} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">
            Half-Wave: Vavg = Vm/π = 0.318 Vm | Vrms = Vm/2 = 0.5 Vm
          </text>
        </svg>
      );

    case 'ch2-full-wave-rect':
      return (
        <svg viewBox="0 0 400 175" className="w-full h-auto max-w-[480px] mx-auto">
          <line x1={35} y1={120} x2={375} y2={120} strokeWidth={1.5} className="stroke-slate-400" />
          <line x1={45} y1={25} x2={45} y2={140} strokeWidth={1.5} className="stroke-slate-400" />
          <path d="M 45 120 Q 95 0 145 120 Q 195 0 245 120 Q 295 0 345 120" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={95} y={48} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-mono">+Im</text>
          <text x={145} y={136} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">π</text>
          <text x={245} y={136} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">2π</text>
          <text x={200} y={160} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">
            Full-Wave: Iavg = 2Im/π = 0.637 Im | Irms = Im/√2 = 0.707 Im
          </text>
        </svg>
      );

    case 'ch2-ramp-2081-chaitra':
      return (
        <svg viewBox="0 0 400 185" className="w-full h-auto max-w-[480px] mx-auto">
          <line x1={40} y1={140} x2={370} y2={140} strokeWidth={1.5} className="stroke-slate-400" />
          <line x1={55} y1={20} x2={55} y2={155} strokeWidth={1.5} className="stroke-slate-400" />
          <path d="M 55 100 L 185 45 L 185 100 L 315 45 L 315 100" fill="none" strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={55} y1={100} x2={340} y2={100} strokeDasharray="3 3" strokeWidth={1.2} className="stroke-slate-400" />
          <text x={46} y={104} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">10</text>
          <text x={46} y={50} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">20</text>
          <text x={185} y={155} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">T = 10 ms</text>
          <text x={315} y={155} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">2T</text>
          <text x={200} y={175} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-mono">
            y(t) = 10 + (10/T)·t for 0 ≤ t ≤ T (IOE 2081 Chaitra Q2)
          </text>
        </svg>
      );

    case 'ch3-pure-r-phasor':
      return (
        <svg viewBox="0 0 420 175" className="w-full h-auto max-w-[520px] mx-auto">
          <ACSourceV x={55} y={55} h={60} label="v(t)" />
          <Wire d="M 55 40 L 55 55" />
          <Wire d="M 55 115 L 55 140 L 175 140 L 175 115" />
          <Wire d="M 55 40 L 175 40 L 175 55" />
          <ResistorV x={175} y={55} h={60} label="R" />
          {/* Phasor diagram */}
          <line x1={250} y1={95} x2={380} y2={95} strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <polygon points="380,95 370,91 370,99" className="fill-sky-600 dark:fill-sky-400" />
          <line x1={250} y1={95} x2={335} y2={95} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <polygon points="335,95 325,91 325,99" className="fill-amber-600 dark:fill-amber-400" />
          <text x={365} y={83} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">V</text>
          <text x={320} y={113} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">I</text>
          <text x={315} y={145} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            V & I In Phase (θ = 0°)
          </text>
        </svg>
      );

    case 'ch3-pure-l-phasor':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto max-w-[520px] mx-auto">
          <ACSourceV x={55} y={55} h={60} label="v(t)" />
          <Wire d="M 55 40 L 55 55" />
          <Wire d="M 55 115 L 55 140 L 175 140 L 175 40 L 145 40" />
          <Wire d="M 55 40 L 85 40" />
          <InductorH x={85} y={40} w={60} label="L (XL)" />
          {/* Phasor diagram: I reference right, V leads by 90 deg */}
          <line x1={255} y1={120} x2={365} y2={120} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <polygon points="365,120 355,116 355,124" className="fill-amber-600 dark:fill-amber-400" />
          <line x1={255} y1={120} x2={255} y2={35} strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <polygon points="255,35 251,45 259,45" className="fill-sky-600 dark:fill-sky-400" />
          <rect x={255} y={108} width={12} height={12} fill="none" strokeWidth={1.2} className="stroke-slate-500" />
          <text x={372} y={124} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">I (ref)</text>
          <text x={265} y={45} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">VL (leads 90°)</text>
          <text x={315} y={160} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            CIVIL: In L, V leads I by 90° (I lags V)
          </text>
        </svg>
      );

    case 'ch3-pure-c-phasor':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto max-w-[520px] mx-auto">
          <ACSourceV x={55} y={55} h={60} label="v(t)" />
          <Wire d="M 55 40 L 55 55" />
          <Wire d="M 55 115 L 55 140 L 175 140 L 175 110" />
          <Wire d="M 55 40 L 175 40 L 175 60" />
          <CapacitorV x={175} y={60} h={50} label="C (XC)" />
          {/* Phasor diagram: V reference right, I leads by 90 deg */}
          <line x1={255} y1={120} x2={365} y2={120} strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <polygon points="365,120 355,116 355,124" className="fill-sky-600 dark:fill-sky-400" />
          <line x1={255} y1={120} x2={255} y2={35} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <polygon points="255,35 251,45 259,45" className="fill-amber-600 dark:fill-amber-400" />
          <rect x={255} y={108} width={12} height={12} fill="none" strokeWidth={1.2} className="stroke-slate-500" />
          <text x={370} y={124} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">VC (ref)</text>
          <text x={265} y={45} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">I (leads 90°)</text>
          <text x={315} y={160} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            CIVIL: In C, I leads V by 90°
          </text>
        </svg>
      );

    case 'ch3-series-rl':
      return (
        <svg viewBox="0 0 430 195" className="w-full h-auto max-w-[540px] mx-auto">
          <ACSourceV x={45} y={65} h={60} label="V" />
          <Wire d="M 45 45 L 45 65" />
          <Wire d="M 45 125 L 45 150 L 210 150 L 210 45 L 195 45" />
          <Wire d="M 45 45 L 70 45" />
          <ResistorH x={70} y={45} w={55} label="R" />
          <Wire d="M 125 45 L 135 45" />
          <InductorH x={135} y={45} w={60} label="L" />
          {/* Phasor Triangle */}
          <line x1={260} y1={135} x2={375} y2={135} strokeWidth={2.2} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={375} y1={135} x2={375} y2={50} strokeWidth={2.2} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={260} y1={135} x2={375} y2={50} strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
          <text x={318} y={152} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-mono">VR = I·R (ref I)</text>
          <text x={383} y={96} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">VL</text>
          <text x={305} y={82} className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold font-mono">V</text>
          <text x={292} y={128} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">θ</text>
        </svg>
      );

    case 'ch3-series-rc':
      return (
        <svg viewBox="0 0 430 195" className="w-full h-auto max-w-[540px] mx-auto">
          <ACSourceV x={45} y={65} h={60} label="V" />
          <Wire d="M 45 45 L 45 65" />
          <Wire d="M 45 125 L 45 150 L 210 150 L 210 45 L 190 45" />
          <Wire d="M 45 45 L 70 45" />
          <ResistorH x={70} y={45} w={55} label="R" />
          <Wire d="M 125 45 L 135 45" />
          <CapacitorH x={135} y={45} w={55} label="C" />
          {/* RC Voltage Phasor: VR right, VC down, V lags I */}
          <line x1={260} y1={60} x2={375} y2={60} strokeWidth={2.2} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={375} y1={60} x2={375} y2={145} strokeWidth={2.2} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={260} y1={60} x2={375} y2={145} strokeWidth={2.4} className="stroke-slate-900 dark:stroke-slate-100" />
          <text x={318} y={48} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-mono">VR (ref I)</text>
          <text x={383} y={108} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">VC</text>
          <text x={305} y={118} className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold font-mono">V</text>
          <text x={294} y={77} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono">-θ</text>
        </svg>
      );

    case 'ch3-series-rlc':
      return (
        <svg viewBox="0 0 430 195" className="w-full h-auto max-w-[540px] mx-auto">
          <ACSourceV x={45} y={65} h={60} label="e(t)" />
          <Wire d="M 45 45 L 45 65" />
          <Wire d="M 45 125 L 45 155 L 250 155 L 250 45 L 235 45" />
          <Wire d="M 45 45 L 65 45" />
          <ResistorH x={65} y={45} w={50} label="R" />
          <Wire d="M 115 45 L 122 45" />
          <InductorH x={122} y={45} w={55} label="L" />
          <Wire d="M 177 45 L 185 45" />
          <CapacitorH x={185} y={45} w={50} label="C" />
          {/* Phasor */}
          <line x1={285} y1={105} x2={385} y2={105} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={285} y1={105} x2={285} y2={35} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={285} y1={105} x2={285} y2={155} strokeWidth={2} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <line x1={285} y1={105} x2={385} y2={62} strokeWidth={2.2} className="stroke-slate-900 dark:stroke-slate-100" />
          <text x={390} y={109} className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">VR</text>
          <text x={292} y={42} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">VL</text>
          <text x={292} y={154} className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono">VC</text>
          <text x={342} y={72} className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold font-mono">V</text>
        </svg>
      );

    case 'ch3-impedance-triangle':
      return (
        <svg viewBox="0 0 380 185" className="w-full h-auto max-w-[460px] mx-auto">
          <line x1={70} y1={140} x2={270} y2={140} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={270} y1={140} x2={270} y2={40} strokeWidth={2.4} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={70} y1={140} x2={270} y2={40} strokeWidth={2.6} className="stroke-slate-900 dark:stroke-slate-100" />
          <rect x={256} y={126} width={14} height={14} fill="none" strokeWidth={1.2} className="stroke-slate-500" />
          <text x={170} y={160} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[12px] font-bold font-mono">R (Resistance)</text>
          <text x={280} y={95} className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold font-mono">X = XL - XC</text>
          <text x={150} y={82} className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold font-mono">Z = √(R² + X²)</text>
          <text x={115} y={132} className="fill-sky-700 dark:fill-sky-300 text-[12px] font-mono">θ</text>
        </svg>
      );

    case 'ch3-power-triangle':
      return (
        <svg viewBox="0 0 390 185" className="w-full h-auto max-w-[470px] mx-auto">
          <line x1={70} y1={140} x2={270} y2={140} strokeWidth={2.4} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <line x1={270} y1={140} x2={270} y2={40} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={70} y1={140} x2={270} y2={40} strokeWidth={2.6} className="stroke-sky-700 dark:stroke-sky-400" />
          <rect x={256} y={126} width={14} height={14} fill="none" strokeWidth={1.2} className="stroke-slate-500" />
          <text x={170} y={160} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold font-mono">P = V·I cosθ (W)</text>
          <text x={280} y={95} className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold font-mono">Q = V·I sinθ (VAR)</text>
          <text x={145} y={80} className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold font-mono">S = V·I (VA)</text>
          <text x={115} y={132} className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">θ</text>
        </svg>
      );

    case 'ch3-parallel-ac-2082-chaitra':
      return (
        <svg viewBox="0 0 380 185" className="w-full h-auto max-w-[460px] mx-auto">
          <ACSourceV x={55} y={60} h={60} label="250∠0° V" />
          <Wire d="M 55 40 L 55 60" />
          <Wire d="M 55 120 L 55 150 L 315 150 L 315 130" />
          <Wire d="M 55 40 L 315 40 L 315 60" />
          <NodeDot x={185} y={40} />
          <NodeDot x={185} y={150} />
          <Wire d="M 185 40 L 185 60" />
          <rect x={150} y={60} width={70} height={70} rx={6} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={185} y={92} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold font-mono">Z1</text>
          <text x={185} y={108} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">15 + j12 Ω</text>
          <Wire d="M 185 130 L 185 150" />
          <rect x={280} y={60} width={70} height={70} rx={6} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={315} y={92} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold font-mono">Z2</text>
          <text x={315} y={108} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">8 - j5 Ω</text>
          <CurrentArrow x={120} y={40} dir="right" label="I" ly={-10} />
          <CurrentArrow x={185} y={52} dir="down" label="I1" lx={16} ly={4} />
          <CurrentArrow x={315} y={52} dir="down" label="I2" lx={16} ly={4} />
        </svg>
      );

    case 'ch3-series-parallel-2082-kartik':
      return (
        <svg viewBox="0 0 400 190" className="w-full h-auto max-w-[490px] mx-auto">
          <ACSourceH x={155} y={150} w={70} label="V = 100∠0° V" />
          <Wire d="M 55 150 L 155 150" />
          <Wire d="M 225 150 L 340 150 L 340 40 L 295 40" />
          <Wire d="M 55 150 L 55 40 L 85 40" />
          <rect x={85} y={24} width={75} height={32} rx={4} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={122} y={44} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">Z1 = 2+j3 Ω</text>
          <Wire d="M 160 40 L 195 40" />
          <NodeDot x={195} y={40} />
          <Wire d="M 195 40 L 195 22 L 220 22" />
          <rect x={220} y={8} width={75} height={28} rx={4} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={257} y={26} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">Z2 = 1-j5 Ω</text>
          <Wire d="M 295 22 L 315 22 L 315 40" />
          <Wire d="M 195 40 L 195 62 L 220 62" />
          <rect x={220} y={48} width={75} height={28} rx={4} strokeWidth={1.8} className="fill-emerald-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={257} y={66} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">Z3 = 4+j2 Ω</text>
          <Wire d="M 295 62 L 315 62 L 315 40" />
          <NodeDot x={315} y={40} />
          <CurrentArrow x={70} y={40} dir="right" label="I1" ly={-10} />
        </svg>
      );

    case 'ch3-series-parallel-2081-baishakh':
      return (
        <svg viewBox="0 0 400 190" className="w-full h-auto max-w-[490px] mx-auto">
          <ACSourceH x={155} y={150} w={70} label="200 V, 50 Hz" />
          <Wire d="M 50 150 L 155 150" />
          <Wire d="M 225 150 L 345 150 L 345 55 L 315 55" />
          <Wire d="M 50 150 L 50 55 L 80 55" />
          <rect x={80} y={38} width={80} height={34} rx={4} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={120} y={59} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">Zc = 3+j2.5</text>
          <Wire d="M 160 55 L 195 55" />
          <NodeDot x={195} y={55} label="A" />
          <Wire d="M 195 55 L 195 30 L 220 30" />
          <rect x={220} y={15} width={80} height={30} rx={4} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={260} y={34} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">ZA = 2+j1.5</text>
          <Wire d="M 300 30 L 315 30 L 315 55" />
          <Wire d="M 195 55 L 195 82 L 220 82" />
          <rect x={220} y={67} width={80} height={30} rx={4} strokeWidth={1.8} className="fill-emerald-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={260} y={86} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">ZB = 5-j3.5</text>
          <Wire d="M 300 82 L 315 82 L 315 55" />
          <NodeDot x={315} y={55} label="B" />
        </svg>
      );

    case 'ch3-series-parallel-2081-chaitra':
      return (
        <svg viewBox="0 0 400 190" className="w-full h-auto max-w-[490px] mx-auto">
          <ACSourceH x={155} y={150} w={70} label="200 V, 50 Hz" />
          <Wire d="M 50 150 L 155 150" />
          <Wire d="M 225 150 L 345 150 L 345 55 L 315 55" />
          <Wire d="M 50 150 L 50 55 L 80 55" />
          <rect x={80} y={38} width={80} height={34} rx={4} strokeWidth={1.8} className="fill-sky-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={120} y={59} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">3 + j6 Ω</text>
          <Wire d="M 160 55 L 195 55" />
          <NodeDot x={195} y={55} />
          <Wire d="M 195 55 L 195 30 L 220 30" />
          <rect x={220} y={15} width={80} height={30} rx={4} strokeWidth={1.8} className="fill-amber-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={260} y={34} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">4 + j8 Ω</text>
          <Wire d="M 300 30 L 315 30 L 315 55" />
          <Wire d="M 195 55 L 195 82 L 220 82" />
          <rect x={220} y={67} width={80} height={30} rx={4} strokeWidth={1.8} className="fill-emerald-50 dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" />
          <text x={260} y={86} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono">5 - j8 Ω</text>
          <Wire d="M 300 82 L 315 82 L 315 55" />
          <NodeDot x={315} y={55} />
        </svg>
      );

    case 'ch3-three-phase-gen':
      return (
        <svg viewBox="0 0 430 210" className="w-full h-auto max-w-[540px] mx-auto">
          {/* Stator circle */}
          <circle cx={95} cy={100} r={62} strokeWidth={2} className="fill-slate-50 dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
          <line x1={95} y1={100} x2={95} y2={48} strokeWidth={2.2} className="stroke-rose-600 dark:stroke-rose-400" />
          <line x1={95} y1={100} x2={140} y2={126} strokeWidth={2.2} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={95} y1={100} x2={50} y2={126} strokeWidth={2.2} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={95} y={32} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">Coil A (0°)</text>
          <text x={148} y={142} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold">B (-120°)</text>
          <text x={44} y={142} textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold">C (-240°)</text>
          {/* Three-phase waveforms */}
          <line x1={185} y1={100} x2={410} y2={100} strokeWidth={1.2} className="stroke-slate-400" />
          <path d="M 190 100 C 215 35, 240 35, 265 100 C 290 165, 315 165, 340 100 C 365 35, 390 35, 405 70" fill="none" strokeWidth={2} className="stroke-rose-600 dark:stroke-rose-400" />
          <path d="M 190 135 C 215 165, 240 165, 265 100 C 290 35, 315 35, 340 100 C 365 165, 390 165, 405 130" fill="none" strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
          <path d="M 190 65 C 215 35, 240 100, 265 135 C 290 165, 315 100, 340 65 C 365 35, 390 100, 405 135" fill="none" strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={298} y={188} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
            3 Coils 120° apart → Va, Vb, Vc separated by 120°
          </text>
        </svg>
      );

    case 'ch3-star-connection':
      return (
        <svg viewBox="0 0 400 205" className="w-full h-auto max-w-[490px] mx-auto">
          <NodeDot x={140} y={105} label="N (Neutral)" lx={-48} ly={4} />
          {/* Phase A up */}
          <line x1={140} y1={105} x2={140} y2={35} strokeWidth={2} className="stroke-rose-600 dark:stroke-rose-400" />
          <line x1={140} y1={35} x2={310} y2={35} strokeWidth={2} className="stroke-rose-600 dark:stroke-rose-400" />
          {/* Phase B down-right */}
          <line x1={140} y1={105} x2={200} y2={145} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={200} y1={145} x2={310} y2={145} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
          {/* Phase C down-left */}
          <line x1={140} y1={105} x2={80} y2={155} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={80} y1={155} x2={310} y2={175} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
          {/* Neutral line */}
          <line x1={140} y1={105} x2={310} y2={105} strokeDasharray="4 3" strokeWidth={1.6} className="stroke-slate-500" />
          <text x={320} y={39} className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold font-mono">R / A</text>
          <text x={320} y={109} className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">Neutral (N)</text>
          <text x={320} y={149} className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold font-mono">Y / B</text>
          <text x={320} y={179} className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold font-mono">B / C</text>
          <text x={200} y={198} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">
            Star (Y): VL = √3 · Vph | IL = Iph
          </text>
        </svg>
      );

    case 'ch3-delta-connection':
      return (
        <svg viewBox="0 0 400 205" className="w-full h-auto max-w-[490px] mx-auto">
          <polygon
            points="155,35 90,150 220,150"
            fill="none"
            strokeWidth={2.2}
            className="stroke-sky-700 dark:stroke-sky-400"
          />
          <NodeDot x={155} y={35} label="R" lx={-14} ly={-4} />
          <NodeDot x={220} y={150} label="Y" lx={0} ly={16} />
          <NodeDot x={90} y={150} label="B" lx={0} ly={16} />
          <line x1={155} y1={35} x2={320} y2={35} strokeWidth={2} className="stroke-rose-600 dark:stroke-rose-400" />
          <line x1={220} y1={150} x2={320} y2={150} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={90} y1={150} x2={90} y2={175} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
          <line x1={90} y1={175} x2={320} y2={175} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
          <text x={330} y={39} className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold font-mono">Line R</text>
          <text x={330} y={154} className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold font-mono">Line Y</text>
          <text x={330} y={179} className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold font-mono">Line B</text>
          <text x={200} y={198} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">
            Delta (Δ): VL = Vph | IL = √3 · Iph
          </text>
        </svg>
      );

    default:
      return null;
  }
};

function yArrow(y: number) {
  return y - 10;
}
