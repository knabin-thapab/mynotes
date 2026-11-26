import React from 'react';
import { RichMathText } from './MathRenderer';

export interface DiagramSpec {
  id: string;
  title: string;
  caption: string;
  render: () => React.ReactNode;
}

/** Typographic SVG subscript helper */
export const Sub: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tspan baselineShift="sub" fontSize="72%">
    {children}
  </tspan>
);

/** Typographic SVG superscript helper */
export const Sup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tspan baselineShift="super" fontSize="72%">
    {children}
  </tspan>
);

const DiagramFrame: React.FC<{
  title: string;
  caption: string;
  children: React.ReactNode;
}> = ({ title, caption, children }) => (
  <figure className="my-5 rounded-xl border border-stone-200 bg-white p-3.5 sm:p-4 dark:border-slate-800 dark:bg-slate-900">
    <figcaption className="mb-2.5 text-xs font-semibold tracking-wide text-stone-700 sm:text-sm dark:text-slate-200">
      <RichMathText text={title} />
    </figcaption>
    <div className="w-full overflow-hidden rounded-lg border border-stone-100 bg-stone-50/90 p-2 sm:p-3 dark:border-slate-800 dark:bg-slate-950/70">
      {children}
    </div>
    <p className="mt-2.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-400">
      <RichMathText text={caption} />
    </p>
  </figure>
);

export const CHAPTER_1_TO_4_DIAGRAMS: Record<string, DiagramSpec> = {
  'ch1-physical-pendulum': {
    id: 'ch1-physical-pendulum',
    title: 'Figure 1.1: Physical (Compound) Pendulum & $T$ vs $h$ Graph',
    caption:
      'Left: Rigid body pivoted at suspension point $S$ (distance $l$ from center of mass $G$) oscillates under restoring torque $-mgl\\sin\\theta$. Point $O$ at distance $k^2/l$ on the other side of $G$ is the center of oscillation. Right: Equal period $T$ occurs at four collinear points $A, B, C, D$, with minimum period $T_{\\min}$ at $h = \\pm k$.',
    render: () => (
      <svg
        viewBox="0 0 400 235"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Physical pendulum diagram and T versus h curve"
      >
        <defs>
          <marker id="arr-b1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#2563eb" />
          </marker>
          <marker id="arr-r1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
          </marker>
          <pattern id="hatch1" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Rigid wall hinge */}
        <rect x="64" y="16" width="52" height="10" fill="url(#hatch1)" stroke="currentColor" strokeWidth="1" />
        {/* Plumb line */}
        <line x1="90" y1="26" x2="90" y2="215" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" />

        {/* Tilted rigid body */}
        <g transform="rotate(-20 90 42)">
          <path
            d="M 90 26 C 126 26, 138 92, 127 150 C 117 196, 62 198, 53 150 C 42 94, 54 26, 90 26 Z"
            fill="#3b82f6"
            fillOpacity="0.14"
            stroke="#2563eb"
            strokeWidth="1.8"
          />
          <line x1="90" y1="42" x2="90" y2="180" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="90" cy="42" r="4" fill="#2563eb" />
          <text x="99" y="45" fontSize="11" fontWeight="700" fill="#2563eb">S</text>

          <circle cx="90" cy="112" r="4" fill="#dc2626" />
          <text x="99" y="114" fontSize="11" fontWeight="700" fill="#dc2626">G</text>

          <circle cx="90" cy="168" r="4" fill="#059669" />
          <text x="99" y="172" fontSize="11" fontWeight="700" fill="#059669">O</text>

          {/* l bracket */}
          <line x1="76" y1="42" x2="76" y2="112" stroke="#2563eb" strokeWidth="1.2" />
          <text x="64" y="82" fontSize="11" fontWeight="700" fill="#2563eb">l</text>
        </g>

        {/* Angle theta arc */}
        <path d="M 90 82 A 40 40 0 0 0 104 79" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <text x="96" y="95" fontSize="11" fontWeight="600" fill="currentColor">θ</text>

        {/* Gravity arrow from tilted G */}
        <line x1="114" y1="108" x2="114" y2="168" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-r1)" />
        <text x="120" y="158" fontSize="11" fontWeight="700" fill="#dc2626">mg</text>

        {/* Labels */}
        <text x="18" y="222" fontSize="10" fill="currentColor">S: Suspension · G: C.G. · O: Oscillation</text>

        {/* Right: T vs h graph */}
        <line x1="215" y1="188" x2="385" y2="188" stroke="currentColor" strokeWidth="1.5" />
        <line x1="300" y1="24" x2="300" y2="200" stroke="currentColor" strokeWidth="1.5" />
        <text x="368" y="203" fontSize="10.5" fontWeight="600" fill="currentColor">+h</text>
        <text x="215" y="203" fontSize="10.5" fontWeight="600" fill="currentColor">−h</text>
        <text x="306" y="34" fontSize="10.5" fontWeight="700" fill="currentColor">T (s)</text>
        <text x="295" y="203" fontSize="10" fill="currentColor">G</text>

        {/* Symmetric U-branches */}
        <path d="M 307 42 Q 315 148 334 148 Q 354 148 378 96" fill="none" stroke="#2563eb" strokeWidth="2.2" />
        <path d="M 293 42 Q 285 148 266 148 Q 246 148 222 96" fill="none" stroke="#2563eb" strokeWidth="2.2" />

        {/* Horizontal constant-T line */}
        <line x1="224" y1="118" x2="376" y2="118" stroke="#dc2626" strokeWidth="1.3" strokeDasharray="4 3" />
        {[233, 286, 314, 367].map((cx, i) => (
          <circle key={i} cx={cx} cy="118" r="3.2" fill="#dc2626" />
        ))}
        <text x="228" y="111" fontSize="10" fontWeight="700" fill="#dc2626">A</text>
        <text x="275" y="111" fontSize="10" fontWeight="700" fill="#dc2626">B</text>
        <text x="315" y="111" fontSize="10" fontWeight="700" fill="#dc2626">C</text>
        <text x="365" y="111" fontSize="10" fontWeight="700" fill="#dc2626">D</text>

        {/* Minimum point */}
        <circle cx="334" cy="148" r="3.5" fill="#059669" />
        <line x1="334" y1="148" x2="334" y2="188" stroke="#059669" strokeWidth="1" strokeDasharray="2 2" />
        <text x="318" y="164" fontSize="10.5" fontWeight="700" fill="#059669">
          T<Sub>min</Sub> (h = k)
        </text>
      </svg>
    ),
  },

  'ch1-torsion-pendulum': {
    id: 'ch1-torsion-pendulum',
    title: 'Figure 1.2: Torsion Pendulum Setup',
    caption:
      'A uniform circular disc (moment of inertia $I = \\frac{1}{2}MR^2$) hangs from a wire of length $L$ and radius $r$. Twisting horizontally by angle $\\theta$ creates a linear restoring torque $\\tau = -c\\theta$.',
    render: () => (
      <svg
        viewBox="0 0 380 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Torsion pendulum diagram"
      >
        <defs>
          <pattern id="hatch-tp" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          </pattern>
        </defs>
        {/* Fixed Ceiling */}
        <rect x="105" y="16" width="170" height="12" fill="url(#hatch-tp)" stroke="currentColor" strokeWidth="1.3" />
        {/* Chuck */}
        <rect x="183" y="28" width="14" height="8" fill="currentColor" fillOpacity="0.6" />
        {/* Wire */}
        <line x1="190" y1="36" x2="190" y2="132" stroke="#2563eb" strokeWidth="2.4" />
        {/* Length bracket */}
        <line x1="142" y1="36" x2="142" y2="132" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="138" y1="36" x2="146" y2="36" stroke="currentColor" strokeOpacity="0.5" />
        <line x1="138" y1="132" x2="146" y2="132" stroke="currentColor" strokeOpacity="0.5" />
        <text x="126" y="88" fontSize="11" fontWeight="700" fill="currentColor">L</text>
        <text x="200" y="82" fontSize="11" fill="#2563eb" fontWeight="600">Wire (radius r, rigidity η)</text>

        {/* 3D Disc */}
        <path
          d="M 96 142 L 96 152 A 94 24 0 0 0 284 152 L 284 142 Z"
          fill="#3b82f6"
          fillOpacity="0.22"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
        <ellipse cx="190" cy="142" rx="94" ry="24" fill="#93c5fd" fillOpacity="0.45" stroke="#2563eb" strokeWidth="1.8" />
        <circle cx="190" cy="142" r="4" fill="#2563eb" />

        {/* Reference & Twisted angle */}
        <line x1="190" y1="142" x2="278" y2="142" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.3" />
        <line x1="190" y1="142" x2="252" y2="158" stroke="#dc2626" strokeWidth="2" />
        <path d="M 244 142 A 54 14 0 0 1 236 154" fill="none" stroke="#dc2626" strokeWidth="1.6" />
        <text x="254" y="151" fontSize="11.5" fill="#dc2626" fontWeight="700">θ</text>
        <text x="115" y="146" fontSize="11" fontWeight="600" fill="currentColor">Disc (I)</text>

        {/* Curved restoring torque arrow */}
        <path d="M 145 182 Q 190 198 235 182" fill="none" stroke="#059669" strokeWidth="2" />
        <polygon points="142 181, 151 178, 149 187" fill="#059669" />
        <text x="128" y="206" fontSize="11" fill="#059669" fontWeight="700">Restoring torque τ = −cθ</text>
      </svg>
    ),
  },

  'ch1-damped-oscillation': {
    id: 'ch1-damped-oscillation',
    title: 'Figure 1.3: Damped Harmonic Oscillation Regimes',
    caption:
      'Displacement $x(t)$ vs time $t$: Underdamped ($\\gamma < \\omega_0$) oscillates inside decaying envelope $\\pm A_0 e^{-\\gamma t}$; Critically damped ($\\gamma = \\omega_0$) returns fastest without overshooting; Overdamped ($\\gamma > \\omega_0$) creeps back slowly.',
    render: () => (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Damped oscillation graph"
      >
        <line x1="42" y1="115" x2="375" y2="115" stroke="currentColor" strokeWidth="1.4" />
        <line x1="42" y1="18" x2="42" y2="200" stroke="currentColor" strokeWidth="1.4" />
        <text x="366" y="131" fontSize="11" fontWeight="600" fill="currentColor">t</text>
        <text x="14" y="28" fontSize="11" fontWeight="600" fill="currentColor">x(t)</text>
        <text x="16" y="42" fontSize="10" fill="currentColor">
          +A<Sub>0</Sub>
        </text>
        <text x="16" y="192" fontSize="10" fill="currentColor">
          −A<Sub>0</Sub>
        </text>

        {/* Exponential Envelope */}
        <path d="M 42 36 Q 150 74 365 109" fill="none" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
        <path d="M 42 194 Q 150 156 365 121" fill="none" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
        <text x="275" y="96" fontSize="10" fill="#64748b" fontWeight="600">
          Envelope ±A<Sub>0</Sub>e<Sup>−γt</Sup>
        </text>

        {/* Underdamped */}
        <path
          d="M 42 36 C 60 36, 70 176, 88 176 C 106 176, 116 62, 134 62 C 152 62, 162 154, 180 154 C 198 154, 208 81, 226 81 C 244 81, 254 136, 272 136 C 290 136, 300 98, 318 98 C 334 98, 346 119, 365 115"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.2"
        />
        {/* Critically damped */}
        <path d="M 42 36 C 68 42, 98 109, 175 115 L 365 115" fill="none" stroke="#059669" strokeWidth="2.2" />
        {/* Overdamped */}
        <path d="M 42 36 C 95 52, 190 98, 365 111" fill="none" stroke="#dc2626" strokeWidth="2.1" strokeDasharray="6 3" />

        {/* Clean Legend */}
        <rect x="210" y="14" width="166" height="58" rx="6" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.15" />
        <line x1="220" y1="28" x2="242" y2="28" stroke="#2563eb" strokeWidth="2.2" />
        <text x="248" y="32" fontSize="10.5" fill="currentColor">
          Underdamped (γ &lt; ω<Sub>0</Sub>)
        </text>
        <line x1="220" y1="44" x2="242" y2="44" stroke="#059669" strokeWidth="2.2" />
        <text x="248" y="48" fontSize="10.5" fill="currentColor">
          Critical (γ = ω<Sub>0</Sub>)
        </text>
        <line x1="220" y1="60" x2="242" y2="60" stroke="#dc2626" strokeWidth="2.1" strokeDasharray="6 3" />
        <text x="248" y="64" fontSize="10.5" fill="currentColor">
          Overdamped (γ &gt; ω<Sub>0</Sub>)
        </text>
      </svg>
    ),
  },

  'ch1-resonance': {
    id: 'ch1-resonance',
    title: 'Figure 1.4: Forced Resonance & Quality Factor ($Q$)',
    caption:
      'Steady-state amplitude $A(\\omega)$ peaks at $\\omega \\approx \\omega_0$. Smaller damping $b$ creates a taller, sharper resonance peak (high $Q = \\omega_0/\\Delta\\omega$). Bandwidth $\\Delta\\omega = \\omega_2 - \\omega_1$ is measured at $A_{\\max}/\\sqrt{2}$.',
    render: () => (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Resonance and quality factor curve"
      >
        <line x1="45" y1="184" x2="375" y2="184" stroke="currentColor" strokeWidth="1.5" />
        <line x1="45" y1="18" x2="45" y2="184" stroke="currentColor" strokeWidth="1.5" />
        <text x="360" y="200" fontSize="11" fontWeight="600" fill="currentColor">ω</text>
        <text x="12" y="28" fontSize="11" fontWeight="600" fill="currentColor">Amp</text>

        {/* High Q curve */}
        <path d="M 55 178 Q 162 174 192 32 Q 222 174 358 179" fill="#3b82f6" fillOpacity="0.1" stroke="#2563eb" strokeWidth="2.4" />
        {/* Low Q curve */}
        <path d="M 55 178 Q 150 164 196 108 Q 242 164 358 179" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="5 3" />

        {/* Center line */}
        <line x1="192" y1="32" x2="192" y2="184" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" />
        <text x="186" y="200" fontSize="11" fontWeight="700" fill="currentColor">
          ω<Sub>0</Sub>
        </text>
        <text x="148" y="28" fontSize="10.5" fontWeight="700" fill="#2563eb">
          A<Sub>max</Sub>
        </text>

        {/* Bandwidth at Amax/sqrt(2) */}
        <line x1="45" y1="78" x2="213" y2="78" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.6" />
        <line x1="171" y1="78" x2="213" y2="78" stroke="#dc2626" strokeWidth="2.2" />
        <line x1="171" y1="78" x2="171" y2="184" stroke="#dc2626" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.5" />
        <line x1="213" y1="78" x2="213" y2="184" stroke="#dc2626" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.5" />
        <text x="163" y="200" fontSize="9.5" fill="#dc2626">
          ω<Sub>1</Sub>
        </text>
        <text x="208" y="200" fontSize="9.5" fill="#dc2626">
          ω<Sub>2</Sub>
        </text>
        <text x="220" y="81" fontSize="10.5" fill="#dc2626" fontWeight="700">
          Δω at A<Sub>max</Sub>/√2
        </text>

        <text x="234" y="42" fontSize="10.5" fill="#2563eb" fontWeight="700">Small damping (High Q)</text>
        <text x="242" y="126" fontSize="10.5" fill="#d97706" fontWeight="700">Large damping (Low Q)</text>
      </svg>
    ),
  },

  'ch2-reverberation': {
    id: 'ch2-reverberation',
    title: 'Figure 2.1: Sound Growth & Decay (Sabine Reverberation Time)',
    caption:
      'Sound energy density builds up exponentially toward steady intensity $I_m$ when the source turns ON, then decays exponentially once turned OFF. Reverberation time $T$ is the duration for a $60\\text{ dB}$ ($10^{-6}$) intensity drop.',
    render: () => (
      <svg
        viewBox="0 0 400 210"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Reverberation growth and decay curve"
      >
        <line x1="48" y1="172" x2="375" y2="172" stroke="currentColor" strokeWidth="1.5" />
        <line x1="48" y1="20" x2="48" y2="172" stroke="currentColor" strokeWidth="1.5" />
        <text x="10" y="30" fontSize="10.5" fontWeight="600" fill="currentColor">I (dB)</text>
        <text x="342" y="188" fontSize="10.5" fontWeight="600" fill="currentColor">Time t</text>

        {/* Growth */}
        <path d="M 48 172 Q 86 46 168 42" fill="none" stroke="#2563eb" strokeWidth="2.4" />
        <text x="72" y="64" fontSize="10" fontWeight="600" fill="#2563eb">Growth</text>

        {/* Decay */}
        <path d="M 168 42 Q 214 156 322 170" fill="none" stroke="#dc2626" strokeWidth="2.4" />
        <text x="228" y="102" fontSize="10" fontWeight="600" fill="#dc2626">Exponential Decay</text>

        <line x1="168" y1="42" x2="168" y2="172" stroke="currentColor" strokeDasharray="3 3" strokeOpacity="0.5" />
        <text x="144" y="188" fontSize="10" fontWeight="600" fill="currentColor">Source OFF</text>

        <line x1="48" y1="42" x2="168" y2="42" stroke="currentColor" strokeDasharray="3 3" strokeOpacity="0.4" />
        <text x="18" y="46" fontSize="10.5" fontWeight="600" fill="currentColor">
          I<Sub>m</Sub>
        </text>

        {/* Reverberation span */}
        <line x1="168" y1="164" x2="322" y2="164" stroke="#059669" strokeWidth="2.2" />
        <line x1="322" y1="156" x2="322" y2="172" stroke="#059669" strokeWidth="1.5" />
        <text x="192" y="152" fontSize="10.5" fill="#059669" fontWeight="700">
          T = 0.161V / Σa<Sub>i</Sub>S<Sub>i</Sub> (−60 dB)
        </text>
      </svg>
    ),
  },

  'ch2-piezoelectric': {
    id: 'ch2-piezoelectric',
    title: 'Figure 2.2: Piezoelectric Ultrasonic Oscillator Circuit',
    caption:
      'An RF Hartley/Colpitts oscillator feeds an $LC$ tank circuit coupled to an X-cut quartz crystal $Q$ sandwiched between metal plates $A$ and $B$. At resonance ($f_{\\text{tank}} = f_{\\text{crystal}}$), intense ultrasonic waves ($>20\\text{ kHz}$) radiate.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Piezoelectric ultrasonic oscillator circuit"
      >
        {/* RF Oscillator Box */}
        <rect x="20" y="54" width="84" height="72" rx="6" fill="#3b82f6" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        <text x="34" y="84" fontSize="10.5" fontWeight="700" fill="currentColor">RF Hartley</text>
        <text x="38" y="99" fontSize="10" fill="currentColor">Oscillator</text>
        <text x="34" y="114" fontSize="9.5" fill="#2563eb" fontWeight="600">(&gt; 20 kHz)</text>

        {/* Connecting wires to Tank L-C */}
        <line x1="104" y1="68" x2="170" y2="68" stroke="currentColor" strokeWidth="1.5" />
        <line x1="104" y1="112" x2="170" y2="112" stroke="currentColor" strokeWidth="1.5" />

        {/* Inductor coil L */}
        <path
          d="M 145 68 L 145 76 C 153 76 153 84 145 84 C 153 84 153 92 145 92 C 153 92 153 100 145 100 C 153 100 153 108 145 108 L 145 112"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />
        <text x="128" y="93" fontSize="10.5" fontWeight="700" fill="#2563eb">L</text>

        {/* Variable Capacitor C */}
        <line x1="196" y1="68" x2="196" y2="85" stroke="currentColor" strokeWidth="1.5" />
        <line x1="184" y1="85" x2="208" y2="85" stroke="currentColor" strokeWidth="2.2" />
        <line x1="184" y1="93" x2="208" y2="93" stroke="currentColor" strokeWidth="2.2" />
        <line x1="196" y1="93" x2="196" y2="112" stroke="currentColor" strokeWidth="1.5" />
        <line x1="184" y1="100" x2="208" y2="78" stroke="#dc2626" strokeWidth="1.3" />
        <text x="212" y="94" fontSize="10.5" fontWeight="700" fill="currentColor">C</text>

        {/* Wires to Quartz Crystal */}
        <line x1="170" y1="68" x2="274" y2="68" stroke="currentColor" strokeWidth="1.5" />
        <line x1="170" y1="112" x2="306" y2="112" stroke="currentColor" strokeWidth="1.5" />

        {/* Metal Plates A and B */}
        <line x1="274" y1="48" x2="274" y2="132" stroke="currentColor" strokeWidth="3" />
        <line x1="306" y1="48" x2="306" y2="132" stroke="currentColor" strokeWidth="3" />
        <text x="266" y="146" fontSize="10.5" fontWeight="600" fill="currentColor">A</text>
        <text x="303" y="146" fontSize="10.5" fontWeight="600" fill="currentColor">B</text>

        {/* Quartz Crystal Q */}
        <rect x="281" y="54" width="18" height="72" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.6" />
        <text x="285" y="44" fontSize="11" fontWeight="700" fill="#2563eb">Q</text>

        {/* Ultrasonic Waves */}
        <path d="M 322 72 Q 332 90 322 108" fill="none" stroke="#059669" strokeWidth="2" />
        <path d="M 336 64 Q 348 90 336 116" fill="none" stroke="#059669" strokeWidth="2" />
        <path d="M 350 56 Q 364 90 350 124" fill="none" stroke="#059669" strokeWidth="2" />
        <text x="320" y="146" fontSize="10.5" fontWeight="700" fill="#059669">Ultrasound</text>

        <text x="64" y="186" fontSize="11" fontWeight="600" fill="currentColor">
          Resonance: f = 1/(2π√LC) = (p / 2t) √(Y / ρ)
        </text>
      </svg>
    ),
  },

  'ch3-bomb-calorimeter': {
    id: 'ch3-bomb-calorimeter',
    title: 'Figure 3.1: Bomb Calorimeter for Calorific Value',
    caption:
      'Known fuel mass $m_f$ burns completely in pressurized $\\text{O}_2$ inside a sealed stainless-steel bomb submerged in stirred water. Measuring corrected temperature rise $\\Delta T$ yields Gross Calorific Value ($\\text{GCV}$).',
    render: () => (
      <svg
        viewBox="0 0 400 225"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Bomb calorimeter cross-section"
      >
        {/* Outer air & water insulating jacket */}
        <rect x="55" y="28" width="230" height="180" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="294" y="112" fontSize="10" fontWeight="600" fill="currentColor">Insulating</text>
        <text x="294" y="125" fontSize="10" fontWeight="600" fill="currentColor">Air Jacket</text>

        {/* Inner copper calorimeter with water */}
        <rect x="78" y="48" width="184" height="142" fill="#3b82f6" fillOpacity="0.16" stroke="#2563eb" strokeWidth="1.7" />
        <text x="195" y="178" fontSize="10" fontWeight="600" fill="#2563eb">Water (M<Sub>w</Sub>)</text>

        {/* Steel Bomb */}
        <rect x="132" y="76" width="76" height="86" rx="10" fill="#94a3b8" fillOpacity="0.28" stroke="currentColor" strokeWidth="2" />
        <text x="148" y="96" fontSize="10.5" fontWeight="700" fill="currentColor">Steel Bomb</text>
        <text x="150" y="109" fontSize="9.5" fill="currentColor">(O<Sub>2</Sub>, 25 atm)</text>

        {/* Crucible & Fuel Sample */}
        <path d="M 155 128 L 185 128 L 180 142 L 160 142 Z" fill="#dc2626" fillOpacity="0.75" stroke="#dc2626" strokeWidth="1.2" />
        <text x="152" y="154" fontSize="9" fontWeight="600" fill="#dc2626">Fuel (m<Sub>f</Sub>)</text>

        {/* Ignition Wires */}
        <line x1="162" y1="20" x2="162" y2="128" stroke="#dc2626" strokeWidth="1.4" />
        <line x1="178" y1="20" x2="178" y2="128" stroke="#dc2626" strokeWidth="1.4" />
        <text x="142" y="15" fontSize="10" fontWeight="700" fill="#dc2626">6V Ignition</text>

        {/* Stirrer */}
        <line x1="104" y1="20" x2="104" y2="162" stroke="currentColor" strokeWidth="1.8" />
        <line x1="94" y1="162" x2="114" y2="162" stroke="currentColor" strokeWidth="2.4" />
        <text x="86" y="15" fontSize="10" fontWeight="600" fill="currentColor">Stirrer</text>

        {/* Beckmann Thermometer */}
        <line x1="238" y1="18" x2="238" y2="146" stroke="#059669" strokeWidth="3" />
        <circle cx="238" cy="149" r="5.5" fill="#059669" />
        <text x="294" y="42" fontSize="10" fontWeight="700" fill="#059669">Beckmann</text>
        <text x="294" y="54" fontSize="10" fontWeight="700" fill="#059669">Thermometer</text>
        <line x1="244" y1="44" x2="290" y2="44" stroke="#059669" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    ),
  },

  'ch3-van-der-waals': {
    id: 'ch3-van-der-waals',
    title: 'Figure 3.2: Real Gas $P$–$V$ Isotherms & Critical Point',
    caption:
      'At critical temperature $T_c$, the isotherm shows a horizontal inflection point at $(P_c, V_c, T_c)$. Below $T_c$, vapor condenses into liquid across the flat coexistence dome; above $T_c$, liquefaction is impossible by pressure alone.',
    render: () => (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Van der Waals P-V isotherms"
      >
        <line x1="48" y1="184" x2="375" y2="184" stroke="currentColor" strokeWidth="1.5" />
        <line x1="48" y1="18" x2="48" y2="184" stroke="currentColor" strokeWidth="1.5" />
        <text x="26" y="28" fontSize="11.5" fontWeight="700" fill="currentColor">P</text>
        <text x="364" y="199" fontSize="11.5" fontWeight="700" fill="currentColor">V</text>

        {/* Liquid-vapor coexistence dome */}
        <path
          d="M 96 182 Q 158 55 248 182 Z"
          fill="#3b82f6"
          fillOpacity="0.14"
          stroke="#64748b"
          strokeDasharray="4 3"
          strokeWidth="1.4"
        />
        <text x="128" y="172" fontSize="9.5" fill="currentColor" fontWeight="600">Liquid + Vapor Dome</text>

        {/* T > Tc */}
        <path d="M 92 24 Q 148 76 356 108" fill="none" stroke="#059669" strokeWidth="1.9" />
        <text x="306" y="98" fontSize="10.5" fontWeight="700" fill="#059669">
          T &gt; T<Sub>c</Sub> (Gas)
        </text>

        {/* Critical isotherm Tc */}
        <path d="M 70 30 Q 102 104 162 104 Q 222 104 356 134" fill="none" stroke="#dc2626" strokeWidth="2.4" />
        <circle cx="162" cy="104" r="4.5" fill="#dc2626" />
        <line x1="48" y1="104" x2="162" y2="104" stroke="#dc2626" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="162" y1="104" x2="162" y2="184" stroke="#dc2626" strokeWidth="1" strokeDasharray="3 3" />
        <text x="20" y="108" fontSize="10" fontWeight="700" fill="#dc2626">
          P<Sub>c</Sub>
        </text>
        <text x="155" y="199" fontSize="10" fontWeight="700" fill="#dc2626">
          V<Sub>c</Sub>
        </text>
        <text x="172" y="96" fontSize="10.5" fill="#dc2626" fontWeight="700">
          Critical Point (P<Sub>c</Sub>, V<Sub>c</Sub>, T<Sub>c</Sub>)
        </text>

        {/* T < Tc */}
        <path d="M 65 76 L 108 144 L 222 144 Q 262 154 356 164" fill="none" stroke="#2563eb" strokeWidth="2.1" />
        <text x="292" y="153" fontSize="10.5" fontWeight="700" fill="#2563eb">
          T &lt; T<Sub>c</Sub>
        </text>
      </svg>
    ),
  },

  'ch3-conduction': {
    id: 'ch3-conduction',
    title: 'Figure 3.3: Composite Wall Conduction & Thermal Resistance',
    caption:
      'Steady heat flow $H = dQ/dt$ passes sequentially through slabs $(L_1, k_1)$ and $(L_2, k_2)$ with linear temperature drop across each layer. Resistances add in series: $R_{\\text{total}} = R_1 + R_2$.',
    render: () => (
      <svg
        viewBox="0 0 400 205"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Composite wall heat conduction"
      >
        <defs>
          <marker id="arr-heat3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
          </marker>
        </defs>

        {/* Two slabs */}
        <rect x="115" y="42" width="82" height="105" fill="#fb923c" fillOpacity="0.25" stroke="#ea580c" strokeWidth="1.8" />
        <rect x="197" y="42" width="98" height="105" fill="#3b82f6" fillOpacity="0.22" stroke="#2563eb" strokeWidth="1.8" />

        {/* Temperature profile slope across walls */}
        <polyline points="115,52 197,94 295,134" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 2" />
        <circle cx="115" cy="52" r="3.5" fill="#dc2626" />
        <circle cx="197" cy="94" r="3.5" fill="currentColor" />
        <circle cx="295" cy="134" r="3.5" fill="#2563eb" />

        {/* Temperatures */}
        <text x="104" y="34" fontSize="11.5" fontWeight="700" fill="#dc2626">
          T<Sub>1</Sub>
        </text>
        <text x="186" y="34" fontSize="11.5" fontWeight="700" fill="currentColor">
          T<Sub>int</Sub>
        </text>
        <text x="288" y="34" fontSize="11.5" fontWeight="700" fill="#2563eb">
          T<Sub>2</Sub>
        </text>

        <text x="138" y="132" fontSize="11" fontWeight="700" fill="#c2410c">
          k<Sub>1</Sub>, L<Sub>1</Sub>
        </text>
        <text x="228" y="132" fontSize="11" fontWeight="700" fill="#1d4ed8">
          k<Sub>2</Sub>, L<Sub>2</Sub>
        </text>

        {/* Heat flux arrows */}
        <line x1="30" y1="76" x2="105" y2="76" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arr-heat3)" />
        <line x1="30" y1="112" x2="105" y2="112" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arr-heat3)" />
        <text x="32" y="98" fontSize="11" fontWeight="700" fill="#dc2626">H = dQ/dt</text>
        <line x1="304" y1="94" x2="365" y2="94" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arr-heat3)" />

        <text x="72" y="178" fontSize="11" fontWeight="600" fill="currentColor">
          R<Sub>total</Sub> = R<Sub>1</Sub> + R<Sub>2</Sub> = L<Sub>1</Sub>/(k<Sub>1</Sub>A) + L<Sub>2</Sub>/(k<Sub>2</Sub>A)
        </text>
      </svg>
    ),
  },

  'ch4-lens-separation': {
    id: 'ch4-lens-separation',
    title: 'Figure 4.1: Equivalent Focal Length of Two Separated Lenses',
    caption:
      'Parallel ray at height $h_1$ is deviated by $\\delta_1$ at $L_1$ and $\\delta_2$ at $L_2$, focusing at $F_2$. Extending emergent and incident rays backward defines second principal plane $H_2$.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Two thin lenses separated by distance d"
      >
        <defs>
          <marker id="arr-lens4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
          </marker>
        </defs>
        {/* Principal axis */}
        <line x1="15" y1="115" x2="385" y2="115" stroke="currentColor" strokeWidth="1.2" />

        {/* Biconvex Lens L1 */}
        <path d="M 105 48 Q 119 115 105 182 Q 91 115 105 48 Z" fill="#3b82f6" fillOpacity="0.22" stroke="#2563eb" strokeWidth="1.8" />
        <text x="90" y="38" fontSize="11" fontWeight="700" fill="#2563eb">
          L<Sub>1</Sub> (f<Sub>1</Sub>)
        </text>

        {/* Biconvex Lens L2 */}
        <path d="M 225 48 Q 239 115 225 182 Q 211 115 225 48 Z" fill="#3b82f6" fillOpacity="0.22" stroke="#2563eb" strokeWidth="1.8" />
        <text x="210" y="38" fontSize="11" fontWeight="700" fill="#2563eb">
          L<Sub>2</Sub> (f<Sub>2</Sub>)
        </text>

        {/* Principal plane H2 */}
        <line x1="175" y1="38" x2="175" y2="188" stroke="#059669" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="160" y="203" fontSize="11" fontWeight="700" fill="#059669">
          H<Sub>2</Sub>
        </text>

        {/* Rays */}
        <line x1="20" y1="68" x2="103" y2="68" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-lens4)" />
        <line x1="105" y1="68" x2="175" y2="68" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="105" y1="68" x2="225" y2="88" stroke="#dc2626" strokeWidth="2" />
        <line x1="225" y1="88" x2="340" y2="115" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-lens4)" />
        <line x1="175" y1="68" x2="225" y2="88" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 3" />

        <circle cx="340" cy="115" r="3.8" fill="#dc2626" />
        <text x="336" y="132" fontSize="11" fontWeight="700" fill="#dc2626">
          F<Sub>2</Sub>
        </text>

        {/* Separation d */}
        <line x1="105" y1="168" x2="225" y2="168" stroke="currentColor" strokeWidth="1.2" />
        <line x1="105" y1="164" x2="105" y2="172" stroke="currentColor" />
        <line x1="225" y1="164" x2="225" y2="172" stroke="currentColor" />
        <text x="160" y="164" fontSize="11" fontWeight="700" fill="currentColor">d</text>

        {/* Equivalent F span */}
        <line x1="175" y1="146" x2="340" y2="146" stroke="#059669" strokeWidth="1.2" />
        <text x="236" y="142" fontSize="10.5" fontWeight="700" fill="#059669">Equivalent F</text>
      </svg>
    ),
  },

  'ch4-thin-film': {
    id: 'ch4-thin-film',
    title: 'Figure 4.2: Thin-Film Interference (Reflected & Transmitted)',
    caption:
      'Top reflection $R_1$ undergoes an extra $\\pi$ phase change ($\\lambda/2$ path shift) on the rarer-to-denser boundary, while $R_2$ travels inside the film of thickness $t$ and refractive index $\\mu$ at refraction angle $r$.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Thin film interference ray diagram"
      >
        <defs>
          <marker id="arr-tf" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
          </marker>
          <marker id="arr-tfg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#059669" />
          </marker>
        </defs>

        {/* Film slab */}
        <rect x="30" y="84" width="340" height="62" fill="#3b82f6" fillOpacity="0.16" stroke="#2563eb" strokeWidth="1.8" />
        <text x="42" y="119" fontSize="11" fontWeight="700" fill="#2563eb">Thin Film (μ, t)</text>

        {/* Normals */}
        <line x1="125" y1="40" x2="125" y2="146" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="3 3" />
        <line x1="215" y1="40" x2="215" y2="146" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="3 3" />

        {/* Incident Ray */}
        <line x1="60" y1="18" x2="123" y2="82" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-tf)" />
        <text x="40" y="34" fontSize="10.5" fontWeight="600" fill="#dc2626">Incident (i)</text>

        {/* Reflected R1 */}
        <line x1="125" y1="84" x2="188" y2="20" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-tf)" />
        <text x="158" y="20" fontSize="10.5" fontWeight="700" fill="#dc2626">
          R<Sub>1</Sub> (π phase shift)
        </text>

        {/* Inside Film */}
        <line x1="125" y1="84" x2="170" y2="146" stroke="#dc2626" strokeWidth="1.8" />
        <line x1="170" y1="146" x2="215" y2="84" stroke="#dc2626" strokeWidth="1.8" />
        <text x="131" y="106" fontSize="10" fontWeight="600" fill="currentColor">r</text>

        {/* Reflected R2 */}
        <line x1="215" y1="84" x2="282" y2="20" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-tf)" />
        <text x="275" y="22" fontSize="10.5" fontWeight="700" fill="#dc2626">
          R<Sub>2</Sub>
        </text>

        {/* Transmitted T1, T2 */}
        <line x1="170" y1="146" x2="212" y2="198" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arr-tfg)" />
        <line x1="215" y1="84" x2="260" y2="146" stroke="#059669" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="260" y1="146" x2="302" y2="198" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arr-tfg)" />
        <text x="225" y="202" fontSize="10.5" fontWeight="700" fill="#059669">
          T<Sub>1</Sub>, T<Sub>2</Sub> (Transmitted)
        </text>

        {/* Thickness dimension */}
        <line x1="335" y1="84" x2="335" y2="146" stroke="currentColor" strokeWidth="1.2" />
        <text x="342" y="119" fontSize="11" fontWeight="700" fill="currentColor">t</text>
      </svg>
    ),
  },

  'ch4-newtons-rings': {
    id: 'ch4-newtons-rings',
    title: "Figure 4.3: Newton's Rings Setup & Interference Fringe Pattern",
    caption:
      'Sodium light reflects downward from a $45^\\circ$ glass plate $G$ onto a plano-convex lens (radius $R$) resting on flat glass $P$. Circular air-film interference produces concentric rings with a dark center in reflected light.',
    render: () => (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Newtons rings experimental setup and ring pattern"
      >
        {/* Source */}
        <rect x="16" y="70" width="44" height="26" rx="4" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="21" y="87" fontSize="10" fontWeight="700" fill="#854d0e">Na Lamp</text>
        <line x1="60" y1="83" x2="128" y2="83" stroke="#eab308" strokeWidth="2.2" />

        {/* 45 deg splitter */}
        <line x1="106" y1="105" x2="150" y2="61" stroke="#2563eb" strokeWidth="2.8" />
        <text x="153" y="72" fontSize="10.5" fontWeight="600" fill="#2563eb">G (45°)</text>

        {/* Rays down and up */}
        <line x1="128" y1="83" x2="128" y2="165" stroke="#eab308" strokeWidth="2" />
        <line x1="128" y1="165" x2="128" y2="34" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 2" />

        {/* Microscope */}
        <rect x="112" y="12" width="32" height="22" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        <text x="150" y="27" fontSize="10.5" fontWeight="600" fill="currentColor">Travelling Microscope</text>

        {/* Plano-convex lens on plate */}
        <path d="M 74 148 Q 128 184 182 148 Z" fill="#93c5fd" fillOpacity="0.55" stroke="#2563eb" strokeWidth="1.6" />
        <rect x="70" y="166" width="116" height="13" fill="#94a3b8" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.4" />
        <text x="80" y="198" fontSize="10.5" fontWeight="600" fill="currentColor">
          Air film t ≈ r<Sup>2</Sup> / (2R)
        </text>

        {/* Concentric rings view */}
        <circle cx="305" cy="108" r="64" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="305" cy="108" r="52" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="305" cy="108" r="40" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="305" cy="108" r="26" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="305" cy="108" r="7" fill="currentColor" />
        <text x="242" y="198" fontSize="10.5" fontWeight="600" fill="currentColor">
          Dark Center (D<Sub>n</Sub><Sup>2</Sup> = 4nλR)
        </text>
      </svg>
    ),
  },

  'ch4-single-slit': {
    id: 'ch4-single-slit',
    title: 'Figure 4.4: Fraunhofer Single-Slit Diffraction & Intensity',
    caption:
      'Plane wavefronts passing through slit width $e$ produce a broad central maximum ($\\beta = 0$, width $2\\lambda/e$) flanked by minima at $\\beta = \\pm n\\pi$ ($e\\sin\\theta = n\\lambda$) and weak secondary maxima.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Single slit diffraction geometry and intensity distribution"
      >
        {/* Left: Slit & Lens schematic */}
        <line x1="25" y1="45" x2="25" y2="92" stroke="currentColor" strokeWidth="3.5" />
        <line x1="25" y1="118" x2="25" y2="165" stroke="currentColor" strokeWidth="3.5" />
        <text x="16" y="109" fontSize="10.5" fontWeight="700" fill="#2563eb">e</text>
        <path d="M 85 52 Q 95 105 85 158 Q 75 105 85 52 Z" fill="#3b82f6" fillOpacity="0.2" stroke="#2563eb" strokeWidth="1.5" />
        <line x1="25" y1="92" x2="85" y2="75" stroke="#dc2626" strokeWidth="1.3" />
        <line x1="25" y1="118" x2="85" y2="135" stroke="#dc2626" strokeWidth="1.3" />
        <line x1="85" y1="75" x2="140" y2="105" stroke="#dc2626" strokeWidth="1.3" />
        <line x1="85" y1="135" x2="140" y2="105" stroke="#dc2626" strokeWidth="1.3" />
        <text x="20" y="188" fontSize="10" fill="currentColor">Slit + Lens</text>

        {/* Right: Intensity distribution */}
        <line x1="150" y1="170" x2="385" y2="170" stroke="currentColor" strokeWidth="1.5" />
        <line x1="268" y1="22" x2="268" y2="170" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" />
        <path
          d="M 155 169 Q 170 163 185 169 Q 202 154 216 169 Q 228 134 238 169 Q 254 26 268 26 Q 282 26 298 169 Q 308 134 320 169 Q 334 154 351 169 Q 366 163 381 169"
          fill="#3b82f6"
          fillOpacity="0.24"
          stroke="#2563eb"
          strokeWidth="2.3"
        />
        <text x="255" y="187" fontSize="10.5" fontWeight="700" fill="currentColor">β = 0</text>
        <text x="230" y="187" fontSize="10" fontWeight="600" fill="#dc2626">−π</text>
        <text x="293" y="187" fontSize="10" fontWeight="600" fill="#dc2626">+π</text>
        <text x="206" y="187" fontSize="10" fontWeight="600" fill="#dc2626">−2π</text>
        <text x="313" y="187" fontSize="10" fontWeight="600" fill="#dc2626">+2π</text>
        <text x="278" y="34" fontSize="11" fontWeight="700" fill="#2563eb">
          I<Sub>0</Sub> (Central Max)
        </text>
        <text x="306" y="128" fontSize="10" fontWeight="600" fill="currentColor">
          I<Sub>1</Sub> ≈ 4.5% I<Sub>0</Sub>
        </text>
      </svg>
    ),
  },

  'ch4-nicol-prism': {
    id: 'ch4-nicol-prism',
    title: 'Figure 4.5: Nicol Prism (Polarization by Double Refraction & TIR)',
    caption:
      'Calcite crystal split along diagonal and cemented with Canada balsam ($\\mu = 1.55$). The O-ray ($\\mu_o = 1.658$, perpendicular vibrations $\\bullet$) undergoes Total Internal Reflection and is absorbed, transmitting pure plane-polarized E-ray ($\\mu_e = 1.486$, $\\updownarrow$).',
    render: () => (
      <svg
        viewBox="0 0 400 205"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Nicol prism polarization diagram"
      >
        <defs>
          <marker id="arr-nicg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#059669" />
          </marker>
        </defs>
        {/* Calcite crystal */}
        <polygon points="95,46 280,46 242,150 57,150" fill="#3b82f6" fillOpacity="0.14" stroke="#2563eb" strokeWidth="1.9" />
        {/* Canada balsam */}
        <line x1="95" y1="46" x2="242" y2="150" stroke="#eab308" strokeWidth="3" />
        <text x="155" y="78" fontSize="10" fontWeight="700" fill="#b45309">Canada Balsam (μ=1.55)</text>

        {/* Unpolarized Incident */}
        <line x1="16" y1="104" x2="73" y2="104" stroke="currentColor" strokeWidth="2.2" />
        <line x1="36" y1="95" x2="36" y2="113" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="52" cy="104" r="2.8" fill="currentColor" />
        <text x="14" y="88" fontSize="10" fontWeight="600" fill="currentColor">Unpolarized</text>

        {/* E-ray (Plane polarized, in-plane arrows) */}
        <line x1="73" y1="104" x2="262" y2="90" stroke="#059669" strokeWidth="2" />
        <line x1="262" y1="90" x2="352" y2="90" stroke="#059669" strokeWidth="2.2" markerEnd="url(#arr-nicg)" />
        <line x1="305" y1="81" x2="305" y2="99" stroke="#059669" strokeWidth="1.4" />
        <line x1="325" y1="81" x2="325" y2="99" stroke="#059669" strokeWidth="1.4" />
        <text x="275" y="72" fontSize="10.5" fontWeight="700" fill="#059669">E-ray (Transmitted ↕)</text>

        {/* O-ray TIR */}
        <line x1="73" y1="104" x2="180" y2="106" stroke="#dc2626" strokeWidth="2" />
        <line x1="180" y1="106" x2="140" y2="150" stroke="#dc2626" strokeWidth="2" />
        <circle cx="122" cy="105" r="2.6" fill="#dc2626" />
        <rect x="115" y="150" width="52" height="6" fill="currentColor" />
        <text x="95" y="174" fontSize="10.5" fontWeight="700" fill="#dc2626">O-ray (TIR &amp; Absorbed •)</text>
      </svg>
    ),
  },

  'ch4-hene-laser': {
    id: 'ch4-hene-laser',
    title: 'Figure 4.6: He-Ne Laser Energy Levels ($632.8\\text{ nm}$ Transition)',
    caption:
      'Electron collisions pump $\\text{He}$ atoms to metastable $2^3S$ and $2^1S$ levels. Resonant collisions transfer energy to $\\text{Ne}$ $4s/5s$ levels, creating population inversion over $3p$ and emitting $632.8\\text{ nm}$ red laser light.',
    render: () => (
      <svg
        viewBox="0 0 400 225"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="He-Ne Laser energy level diagram"
      >
        <defs>
          <marker id="arr-he" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#059669" />
          </marker>
          <marker id="arr-las" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
          </marker>
        </defs>
        {/* He side */}
        <line x1="36" y1="190" x2="132" y2="190" stroke="currentColor" strokeWidth="2.2" />
        <text x="42" y="205" fontSize="10.5" fontWeight="600" fill="currentColor">
          He Ground (1<Sup>1</Sup>S)
        </text>
        <line x1="36" y1="50" x2="132" y2="50" stroke="#2563eb" strokeWidth="2.2" />
        <text x="36" y="42" fontSize="10" fontWeight="700" fill="#2563eb">
          2<Sup>1</Sup>S (20.61 eV)
        </text>
        <line x1="36" y1="80" x2="132" y2="80" stroke="#2563eb" strokeWidth="2.2" />
        <text x="36" y="73" fontSize="10" fontWeight="700" fill="#2563eb">
          2<Sup>3</Sup>S (19.81 eV)
        </text>

        {/* e- pump */}
        <line x1="68" y1="188" x2="68" y2="55" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arr-he)" />
        <text x="14" y="128" fontSize="10" fontWeight="600" fill="#059669">
          e<Sup>−</Sup> pump
        </text>

        {/* Collisional energy transfer */}
        <line x1="136" y1="50" x2="220" y2="48" stroke="#d97706" strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1="136" y1="80" x2="220" y2="78" stroke="#d97706" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="142" y="38" fontSize="9.5" fontWeight="700" fill="#d97706">Collision transfer</text>

        {/* Ne side */}
        <line x1="224" y1="190" x2="365" y2="190" stroke="currentColor" strokeWidth="2.2" />
        <text x="248" y="205" fontSize="10.5" fontWeight="600" fill="currentColor">Ne Ground</text>
        <line x1="224" y1="48" x2="365" y2="48" stroke="#2563eb" strokeWidth="2.2" />
        <text x="292" y="42" fontSize="10" fontWeight="700" fill="#2563eb">5s (20.66 eV)</text>
        <line x1="224" y1="78" x2="365" y2="78" stroke="#2563eb" strokeWidth="2.2" />
        <text x="292" y="73" fontSize="10" fontWeight="700" fill="#2563eb">4s</text>
        <line x1="224" y1="116" x2="365" y2="116" stroke="currentColor" strokeWidth="1.8" />
        <text x="305" y="112" fontSize="10" fontWeight="600" fill="currentColor">3p</text>
        <line x1="224" y1="148" x2="365" y2="148" stroke="currentColor" strokeWidth="1.8" />
        <text x="305" y="144" fontSize="10" fontWeight="600" fill="currentColor">2p</text>

        {/* 632.8 nm red laser */}
        <line x1="260" y1="48" x2="260" y2="111" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#arr-las)" />
        <text x="188" y="102" fontSize="10.5" fontWeight="700" fill="#dc2626">632.8 nm Laser</text>

        {/* Fast decay */}
        <line x1="260" y1="116" x2="260" y2="148" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
        <line x1="260" y1="148" x2="260" y2="190" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="268" y="168" fontSize="9.5" fill="currentColor">Wall decay</text>
      </svg>
    ),
  },

  'ch4-optical-fiber': {
    id: 'ch4-optical-fiber',
    title: 'Figure 4.7: Optical Fiber Core, Cladding & Acceptance Cone',
    caption:
      'Rays entering within acceptance half-angle $\\theta_a$ refract into the high-index core ($\\mu_1$) and hit the cladding boundary ($\\mu_2 < \\mu_1$) above the critical angle $\\theta_c$, guiding light via Total Internal Reflection.',
    render: () => (
      <svg
        viewBox="0 0 400 205"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Optical fiber acceptance cone and TIR"
      >
        {/* Cladding */}
        <rect x="115" y="34" width="260" height="122" fill="#94a3b8" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.3" />
        {/* Core */}
        <rect x="115" y="64" width="260" height="62" fill="#3b82f6" fillOpacity="0.24" stroke="#2563eb" strokeWidth="1.8" />
        {/* Axis */}
        <line x1="22" y1="95" x2="385" y2="95" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 4" />

        {/* Acceptance Cone */}
        <polygon points="38,52 115,95 38,138" fill="#dc2626" fillOpacity="0.1" />
        <line x1="38" y1="52" x2="115" y2="95" stroke="#dc2626" strokeWidth="2" />
        <line x1="38" y1="138" x2="115" y2="95" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="3 3" />
        <path d="M 76 73 A 42 42 0 0 0 72 95" fill="none" stroke="#dc2626" strokeWidth="1.4" />
        <text x="54" y="88" fontSize="11" fontWeight="700" fill="#dc2626">
          θ<Sub>a</Sub>
        </text>

        {/* TIR Zigzag */}
        <polyline points="115,95 174,64 256,126 338,64 374,82" fill="none" stroke="#dc2626" strokeWidth="2" />
        <line x1="174" y1="48" x2="174" y2="90" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="2 2" />
        <text x="180" y="57" fontSize="10" fontWeight="700" fill="#dc2626">
          TIR (φ ≥ θ<Sub>c</Sub>)
        </text>

        <text x="278" y="146" fontSize="10.5" fontWeight="600" fill="currentColor">
          Cladding (μ<Sub>2</Sub>)
        </text>
        <text x="285" y="99" fontSize="11" fontWeight="700" fill="#1d4ed8">
          Core (μ<Sub>1</Sub>)
        </text>

        <text x="35" y="185" fontSize="11" fontWeight="600" fill="currentColor">
          NA = μ<Sub>0</Sub> sin θ<Sub>a</Sub> = √(μ<Sub>1</Sub><Sup>2</Sup> − μ<Sub>2</Sub><Sup>2</Sup>) ≈ μ<Sub>1</Sub>√(2Δ)
        </text>
      </svg>
    ),
  },
};

export const DiagramCard: React.FC<{ spec: DiagramSpec }> = ({ spec }) => (
  <DiagramFrame title={spec.title} caption={spec.caption}>
    {spec.render()}
  </DiagramFrame>
);
