import React from 'react';
import { DiagramSpec, Sub, Sup } from './PhysicsDiagrams';

export const CHAPTER_5_TO_8_AND_LAB_DIAGRAMS: Record<string, DiagramSpec> = {
  'ch5-dipole-quadrupole': {
    id: 'ch5-dipole-quadrupole',
    title: 'Figure 5.1: Electric Dipole & Linear Electric Quadrupole',
    caption:
      'Top: Electric dipole ($-q, +q$ separated by $2a$) with axial field $E \\propto 1/r^3$. Bottom: Linear quadrupole ($+q, -2q, +q$) equivalent to two opposing dipoles; potential falls as $1/r^3$ and field as $1/r^4$.',
    render: () => (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Electric dipole and linear quadrupole"
      >
        <defs>
          <marker id="arr-dp" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#2563eb" />
          </marker>
        </defs>

        {/* Dipole */}
        <line x1="20" y1="62" x2="380" y2="62" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx="95" cy="62" r="10" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.8" />
        <text x="88" y="66" fontSize="11" fontWeight="700" fill="#1d4ed8">−q</text>
        <circle cx="175" cy="62" r="10" fill="#fecaca" stroke="#dc2626" strokeWidth="1.8" />
        <text x="167" y="66" fontSize="11" fontWeight="700" fill="#b91c1c">+q</text>
        <circle cx="135" cy="62" r="2.8" fill="currentColor" />
        <text x="131" y="53" fontSize="10" fontWeight="600" fill="currentColor">O</text>
        <text x="111" y="80" fontSize="10" fill="currentColor">a</text>
        <text x="153" y="80" fontSize="10" fill="currentColor">a</text>

        {/* Dipole moment p vector */}
        <line x1="106" y1="30" x2="162" y2="30" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-dp)" />
        <text x="129" y="23" fontSize="11" fontWeight="700" fill="#2563eb">p = 2qa</text>

        <circle cx="310" cy="62" r="4" fill="#059669" />
        <text x="242" y="48" fontSize="10.5" fontWeight="700" fill="#059669">
          P (Axial E ∝ 1/r<Sup>3</Sup>)
        </text>

        {/* Quadrupole */}
        <line x1="20" y1="154" x2="380" y2="154" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx="72" cy="154" r="10" fill="#fecaca" stroke="#dc2626" strokeWidth="1.8" />
        <text x="64" y="158" fontSize="10.5" fontWeight="700" fill="#b91c1c">+q</text>
        <circle cx="135" cy="154" r="12" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.8" />
        <text x="124" y="158" fontSize="10.5" fontWeight="700" fill="#1d4ed8">−2q</text>
        <circle cx="198" cy="154" r="10" fill="#fecaca" stroke="#dc2626" strokeWidth="1.8" />
        <text x="190" y="158" fontSize="10.5" fontWeight="700" fill="#b91c1c">+q</text>
        <text x="100" y="175" fontSize="10" fill="currentColor">a</text>
        <text x="163" y="175" fontSize="10" fill="currentColor">a</text>

        <circle cx="315" cy="154" r="4" fill="#059669" />
        <text x="234" y="140" fontSize="10.5" fontWeight="700" fill="#059669">
          P (V ∝ 1/r<Sup>3</Sup>, E ∝ 1/r<Sup>4</Sup>)
        </text>

        <text x="20" y="204" fontSize="10.5" fontWeight="600" fill="currentColor">
          Quadrupole moment Q = 2qa<Sup>2</Sup>
        </text>
      </svg>
    ),
  },

  'ch5-ring-disc': {
    id: 'ch5-ring-disc',
    title: 'Figure 5.2: Axial Electric Field of a Charged Ring',
    caption:
      'Symmetric top and bottom ring elements $dq$ produce $dE$ vectors at point $P(x)$. Perpendicular components $dE\\sin\\theta$ cancel in pairs, while axial components $dE\\cos\\theta$ sum along the $+x$ axis.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Charged ring electric field symmetry"
      >
        <defs>
          <marker id="arr-rg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
          </marker>
          <marker id="arr-rgg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#059669" />
          </marker>
        </defs>
        {/* Ring */}
        <ellipse cx="105" cy="108" rx="22" ry="68" fill="#3b82f6" fillOpacity="0.16" stroke="#2563eb" strokeWidth="2.4" />
        <line x1="25" y1="108" x2="375" y2="108" stroke="currentColor" strokeWidth="1.2" />

        {/* Radius R */}
        <line x1="105" y1="108" x2="105" y2="40" stroke="currentColor" strokeWidth="1.4" />
        <text x="89" y="76" fontSize="11" fontWeight="700" fill="currentColor">R</text>

        {/* Top & Bottom dq */}
        <circle cx="105" cy="40" r="4.2" fill="#dc2626" />
        <text x="96" y="29" fontSize="10.5" fontWeight="700" fill="#dc2626">dq</text>
        <circle cx="105" cy="176" r="4.2" fill="#dc2626" />
        <text x="96" y="194" fontSize="10.5" fontWeight="700" fill="#dc2626">dq</text>

        {/* Distances r */}
        <line x1="105" y1="40" x2="258" y2="108" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1="105" y1="176" x2="258" y2="108" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="166" y="60" fontSize="10.5" fontWeight="600" fill="currentColor">
          r = √(R<Sup>2</Sup> + x<Sup>2</Sup>)
        </text>
        <text x="176" y="122" fontSize="11" fontWeight="600" fill="currentColor">x</text>

        {/* Point P & vectors */}
        <circle cx="258" cy="108" r="4" fill="#059669" />
        <text x="253" y="94" fontSize="11" fontWeight="700" fill="#059669">P</text>
        <text x="275" y="102" fontSize="10" fill="currentColor">θ</text>

        {/* dE from top & bottom */}
        <line x1="258" y1="108" x2="328" y2="139" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#arr-rg)" />
        <line x1="258" y1="108" x2="328" y2="77" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#arr-rg)" />
        <text x="334" y="144" fontSize="10.5" fontWeight="700" fill="#dc2626">dE</text>
        <text x="334" y="78" fontSize="10.5" fontWeight="700" fill="#dc2626">dE</text>

        {/* Net axial dE cos theta */}
        <line x1="258" y1="108" x2="342" y2="108" stroke="#059669" strokeWidth="2.4" markerEnd="url(#arr-rgg)" />
        <text x="304" y="122" fontSize="10.5" fontWeight="700" fill="#059669">2dE cos θ</text>
      </svg>
    ),
  },

  'ch5-rc-curves': {
    id: 'ch5-rc-curves',
    title: 'Figure 5.3: $RC$ Capacitor Charging & Discharging Curves',
    caption:
      'At time constant $\\tau = RC$, capacitor charge reaches $63.2\\%$ of $Q_0$ during charging and drops to $36.8\\%$ of $Q_0$ during discharging.',
    render: () => (
      <svg
        viewBox="0 0 400 205"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="RC circuit charging and discharging curves"
      >
        {/* Charging */}
        <line x1="38" y1="162" x2="180" y2="162" stroke="currentColor" strokeWidth="1.4" />
        <line x1="38" y1="28" x2="38" y2="162" stroke="currentColor" strokeWidth="1.4" />
        <line x1="38" y1="46" x2="176" y2="46" stroke="currentColor" strokeDasharray="3 3" strokeOpacity="0.4" />
        <text x="16" y="50" fontSize="10" fontWeight="600" fill="currentColor">
          Q<Sub>0</Sub>
        </text>
        <text x="172" y="176" fontSize="10" fill="currentColor">t</text>
        <path d="M 38 162 Q 60 54 176 48" fill="none" stroke="#2563eb" strokeWidth="2.4" />
        <line x1="76" y1="89" x2="76" y2="162" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.4" />
        <circle cx="76" cy="89" r="3" fill="#059669" />
        <text x="82" y="92" fontSize="9.5" fontWeight="600" fill="#059669">
          0.632 Q<Sub>0</Sub>
        </text>
        <text x="64" y="178" fontSize="10" fill="#059669" fontWeight="700">τ = RC</text>
        <text x="58" y="20" fontSize="11" fontWeight="700" fill="#2563eb">Charging q(t)</text>

        {/* Discharging */}
        <line x1="224" y1="162" x2="375" y2="162" stroke="currentColor" strokeWidth="1.4" />
        <line x1="224" y1="28" x2="224" y2="162" stroke="currentColor" strokeWidth="1.4" />
        <text x="202" y="50" fontSize="10" fontWeight="600" fill="currentColor">
          Q<Sub>0</Sub>
        </text>
        <text x="366" y="176" fontSize="10" fill="currentColor">t</text>
        <path d="M 224 46 Q 256 146 370 158" fill="none" stroke="#dc2626" strokeWidth="2.4" />
        <line x1="262" y1="120" x2="262" y2="162" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.4" />
        <circle cx="262" cy="120" r="3" fill="#059669" />
        <text x="268" y="118" fontSize="9.5" fontWeight="600" fill="#059669">
          0.368 Q<Sub>0</Sub>
        </text>
        <text x="250" y="178" fontSize="10" fill="#059669" fontWeight="700">τ = RC</text>
        <text x="236" y="20" fontSize="11" fontWeight="700" fill="#dc2626">Discharging q(t)</text>
      </svg>
    ),
  },

  'ch6-lr-circuit': {
    id: 'ch6-lr-circuit',
    title: 'Figure 6.1: $LR$ Circuit Growth & Decay of Current',
    caption:
      'Self-inductance $L$ opposes sudden current jumps via back-EMF $-L(di/dt)$. Inductive time constant $\\tau_L = L/R$ is the time to reach $63.2\\%$ of steady current $I_0 = \\mathcal{E}/R$ during growth (or drop to $36.8\\%$ during decay).',
    render: () => (
      <svg
        viewBox="0 0 400 205"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="LR circuit current growth and decay"
      >
        {/* Axes */}
        <line x1="48" y1="168" x2="375" y2="168" stroke="currentColor" strokeWidth="1.5" />
        <line x1="48" y1="22" x2="48" y2="168" stroke="currentColor" strokeWidth="1.5" />
        <line x1="48" y1="42" x2="365" y2="42" stroke="currentColor" strokeDasharray="3 3" strokeOpacity="0.4" />
        <text x="8" y="46" fontSize="10.5" fontWeight="700" fill="currentColor">
          I<Sub>0</Sub>=ε/R
        </text>
        <text x="364" y="184" fontSize="11" fontWeight="600" fill="currentColor">t</text>

        {/* Growth */}
        <path d="M 48 168 Q 92 48 270 44" fill="none" stroke="#2563eb" strokeWidth="2.4" />
        <text x="150" y="64" fontSize="10.5" fontWeight="700" fill="#2563eb">
          Growth: I<Sub>0</Sub>(1 − e<Sup>−Rt/L</Sup>)
        </text>

        {/* Decay */}
        <path d="M 48 42 Q 108 152 355 164" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="6 3" />
        <text x="168" y="138" fontSize="10.5" fontWeight="700" fill="#dc2626">
          Decay: I<Sub>0</Sub>e<Sup>−Rt/L</Sup>
        </text>

        {/* Time constant */}
        <line x1="106" y1="78" x2="106" y2="168" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.4" />
        <circle cx="106" cy="86" r="3.2" fill="#059669" />
        <circle cx="106" cy="122" r="3.2" fill="#059669" />
        <text x="90" y="185" fontSize="10.5" fontWeight="700" fill="#059669">
          τ<Sub>L</Sub> = L/R
        </text>
      </svg>
    ),
  },

  'ch6-cyclotron': {
    id: 'ch6-cyclotron',
    title: 'Figure 6.2: Cyclotron Top View (Dees $D_1$ & $D_2$)',
    caption:
      'Ions injected at the center accelerate across the gap each half-cycle by an RF electric field ($f_c = qB/2\\pi m$). Perpendicular magnetic field $B$ bends them into expanding semicircles up to exit radius $R$.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Cyclotron Dees top view"
      >
        {/* Dees */}
        <path d="M 184 26 A 76 76 0 0 0 184 178 Z" fill="#3b82f6" fillOpacity="0.16" stroke="#2563eb" strokeWidth="2" />
        <path d="M 196 26 A 76 76 0 0 1 196 178 Z" fill="#3b82f6" fillOpacity="0.16" stroke="#2563eb" strokeWidth="2" />
        <text x="124" y="48" fontSize="12" fontWeight="700" fill="#2563eb">
          D<Sub>1</Sub>
        </text>
        <text x="242" y="48" fontSize="12" fontWeight="700" fill="#2563eb">
          D<Sub>2</Sub>
        </text>

        {/* B-field symbols */}
        {[
          [135, 95],
          [135, 130],
          [242, 95],
          [242, 130],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y} fontSize="10" fill="#059669" fontWeight="700">⊗</text>
        ))}

        {/* Spiral beam */}
        <path
          d="M 190 102 C 202 102, 202 88, 190 88 C 166 88, 166 120, 190 120 C 224 120, 224 72, 190 72 C 144 72, 144 138, 190 138 C 246 138, 246 54, 190 54 C 124 54, 124 156, 190 156 L 288 164"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
        />
        <polygon points="292 164, 283 160, 284 168" fill="#dc2626" />
        <text x="296" y="168" fontSize="10.5" fontWeight="700" fill="#dc2626">
          Exit beam (K<Sub>max</Sub>)
        </text>

        <text x="278" y="44" fontSize="11" fontWeight="700" fill="#059669">⊗ B (into page)</text>
        <text x="122" y="200" fontSize="10.5" fontWeight="600" fill="currentColor">
          RF Oscillator: f<Sub>c</Sub> = qB / (2πm)
        </text>
      </svg>
    ),
  },

  'ch7-em-wave': {
    id: 'ch7-em-wave',
    title: 'Figure 7.1: Transverse Electromagnetic Wave & Poynting Flux $\\vec{S}$',
    caption:
      'Electric field $\\vec{E}$ (vertical, $+y$) and magnetic field $\\vec{B}$ (horizontal, $+z$) oscillate in phase perpendicular to each other and to propagation velocity $\\vec{c}$ ($+x$). Energy flux $\\vec{S} = (\\vec{E}\\times\\vec{B})/\\mu_0$.',
    render: () => (
      <svg
        viewBox="0 0 400 215"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Transverse electromagnetic wave"
      >
        {/* 3D Orthogonal Axes */}
        <line x1="48" y1="112" x2="365" y2="112" stroke="currentColor" strokeWidth="1.5" />
        <line x1="48" y1="20" x2="48" y2="195" stroke="currentColor" strokeWidth="1.4" />
        <line x1="48" y1="112" x2="14" y2="174" stroke="currentColor" strokeWidth="1.4" />

        <text x="342" y="102" fontSize="11" fontWeight="700" fill="#059669">S, c (+x)</text>
        <text x="54" y="28" fontSize="11" fontWeight="700" fill="#dc2626">E (y)</text>
        <text x="16" y="186" fontSize="11" fontWeight="700" fill="#2563eb">B (z)</text>

        {/* E wave (vertical) */}
        <path d="M 48 112 Q 98 26 148 112 T 248 112 T 348 112" fill="#dc2626" fillOpacity="0.08" stroke="#dc2626" strokeWidth="2.4" />
        <line x1="98" y1="112" x2="98" y2="69" stroke="#dc2626" strokeWidth="1.4" />
        <line x1="198" y1="112" x2="198" y2="155" stroke="#dc2626" strokeWidth="1.4" />
        <line x1="298" y1="112" x2="298" y2="69" stroke="#dc2626" strokeWidth="1.4" />

        {/* B wave (perspective horizontal) */}
        <path d="M 48 112 Q 86 150 148 112 T 248 112 T 348 112" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeDasharray="5 2" />

        <text x="205" y="34" fontSize="10.5" fontWeight="600" fill="currentColor">
          E ⊥ B ⊥ c,   E<Sub>0</Sub>/B<Sub>0</Sub> = c = 1/√(μ<Sub>0</Sub>ε<Sub>0</Sub>)
        </text>
      </svg>
    ),
  },

  'ch8-infinite-well': {
    id: 'ch8-infinite-well',
    title: 'Figure 8.1: 1D Infinite Potential Well (Wave Functions & Energies)',
    caption:
      'Particle trapped inside $0 < x < L$ ($V=0$ inside, $V=\\infty$ outside). Boundary condition $\\psi(0)=\\psi(L)=0$ quantizes energy $E_n = n^2 E_1$, with $n-1$ interior nodes.',
    render: () => (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="1D infinite potential well wavefunctions"
      >
        <defs>
          <pattern id="wall8" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Infinite walls */}
        <rect x="75" y="20" width="16" height="172" fill="url(#wall8)" stroke="currentColor" strokeWidth="1.5" />
        <rect x="275" y="20" width="16" height="172" fill="url(#wall8)" stroke="currentColor" strokeWidth="1.5" />
        <line x1="91" y1="192" x2="275" y2="192" stroke="currentColor" strokeWidth="2.4" />
        <text x="86" y="207" fontSize="10.5" fontWeight="700" fill="currentColor">0</text>
        <text x="271" y="207" fontSize="10.5" fontWeight="700" fill="currentColor">L</text>
        <text x="28" y="44" fontSize="11" fontWeight="700" fill="currentColor">V = ∞</text>
        <text x="300" y="44" fontSize="11" fontWeight="700" fill="currentColor">V = ∞</text>

        {/* n = 1 */}
        <line x1="91" y1="168" x2="275" y2="168" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        <path d="M 91 168 Q 183 128 275 168" fill="none" stroke="#2563eb" strokeWidth="2.2" />
        <text x="300" y="172" fontSize="10.5" fontWeight="700" fill="#2563eb">
          n=1, E<Sub>1</Sub>
        </text>

        {/* n = 2 */}
        <line x1="91" y1="118" x2="275" y2="118" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        <path d="M 91 118 Q 137 82 183 118 Q 229 154 275 118" fill="none" stroke="#059669" strokeWidth="2.2" />
        <text x="300" y="122" fontSize="10.5" fontWeight="700" fill="#059669">
          n=2, 4E<Sub>1</Sub>
        </text>

        {/* n = 3 */}
        <line x1="91" y1="58" x2="275" y2="58" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        <path d="M 91 58 Q 121 26 152 58 Q 183 90 214 58 Q 245 26 275 58" fill="none" stroke="#dc2626" strokeWidth="2.2" />
        <text x="300" y="62" fontSize="10.5" fontWeight="700" fill="#dc2626">
          n=3, 9E<Sub>1</Sub>
        </text>
      </svg>
    ),
  },

  'ch8-tunneling': {
    id: 'ch8-tunneling',
    title: 'Figure 8.2: Quantum Barrier Tunneling ($E < V_0$)',
    caption:
      'A matter wave of energy $E < V_0$ encounters a barrier of width $a$. Inside Region II ($0 < x < a$), $\\psi(x)$ decays exponentially as $e^{-\\kappa x}$, leaving finite transmitted amplitude in Region III.',
    render: () => (
      <svg
        viewBox="0 0 400 205"
        className="w-full h-auto text-stone-800 dark:text-slate-200"
        role="img"
        aria-label="Quantum barrier tunneling diagram"
      >
        {/* Potential Barrier */}
        <polyline
          points="20,160 148,160 148,42 232,42 232,160 380,160"
          fill="#94a3b8"
          fillOpacity="0.24"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text x="166" y="34" fontSize="11" fontWeight="700" fill="currentColor">
          V<Sub>0</Sub> (width a)
        </text>

        {/* Energy E line */}
        <line x1="20" y1="102" x2="380" y2="102" stroke="#059669" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="24" y="95" fontSize="10.5" fontWeight="700" fill="#059669">
          E &lt; V<Sub>0</Sub>
        </text>

        {/* Wave Regions */}
        <path d="M 22 102 Q 38 66 54 102 T 86 102 T 118 102 T 148 84" fill="none" stroke="#2563eb" strokeWidth="2.2" />
        <path d="M 148 84 Q 182 108 232 115" fill="none" stroke="#dc2626" strokeWidth="2.4" />
        <path d="M 232 115 Q 248 90 264 102 T 296 102 T 328 102 T 360 102" fill="none" stroke="#059669" strokeWidth="2.2" />

        <text x="42" y="182" fontSize="10" fontWeight="600" fill="#2563eb">Region I (Incident)</text>
        <text x="155" y="182" fontSize="10" fontWeight="700" fill="#dc2626">
          II (e<Sup>−κx</Sup>)
        </text>
        <text x="256" y="182" fontSize="10" fontWeight="600" fill="#059669">Region III (T &gt; 0)</text>
      </svg>
    ),
  },

  // Practical Diagrams
  'lab-bar-pendulum': {
    id: 'lab-bar-pendulum',
    title: 'Lab 1 Setup: Bar Pendulum with Knife-Edge Pivot',
    caption:
      'Uniform metal bar with drilled holes spaced $5\\text{ cm}$ apart oscillates about a horizontal knife-edge bracket. Period $T$ is timed for holes on both sides of $G$.',
    render: () => (
      <svg viewBox="0 0 380 185" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Bar pendulum lab setup">
        <line x1="110" y1="22" x2="250" y2="22" stroke="currentColor" strokeWidth="3.5" />
        <polygon points="180,22 171,36 189,36" fill="#dc2626" />
        <rect x="170" y="34" width="20" height="132" rx="3" fill="#3b82f6" fillOpacity="0.22" stroke="#2563eb" strokeWidth="1.8" />
        {[46, 61, 76, 91, 106, 121, 136, 151].map((y, idx) => (
          <circle key={idx} cx="180" cy={y} r="2.3" fill="currentColor" />
        ))}
        <circle cx="180" cy="99" r="3.5" fill="#dc2626" />
        <text x="200" y="102" fontSize="11" fontWeight="700" fill="#dc2626">G (Center of Gravity)</text>
        <text x="200" y="42" fontSize="11" fontWeight="600" fill="currentColor">Knife-edge pivot</text>
      </svg>
    ),
  },

  'lab-lees-disc': {
    id: 'lab-lees-disc',
    title: "Lab 3 Setup: Lee's Disc Apparatus",
    caption:
      'Steam chamber $S$ rests atop bad conductor specimen $C$ (thickness $d$) and heavy brass disc $B$. Steady temperatures $\\theta_1$ and $\\theta_2$ are recorded.',
    render: () => (
      <svg viewBox="0 0 380 190" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Lees disc apparatus">
        <rect x="120" y="32" width="130" height="48" fill="#ef4444" fillOpacity="0.18" stroke="#dc2626" strokeWidth="1.8" />
        <text x="148" y="60" fontSize="11" fontWeight="700" fill="#dc2626">Steam Chamber</text>
        <rect x="120" y="80" width="130" height="16" fill="#fde047" fillOpacity="0.65" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="258" y="92" fontSize="10.5" fontWeight="600" fill="currentColor">Bad Conductor (d)</text>
        <rect x="120" y="96" width="130" height="24" fill="#94a3b8" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" />
        <text x="258" y="112" fontSize="10.5" fontWeight="600" fill="currentColor">Brass Disc B (m, s)</text>
        <line x1="90" y1="68" x2="120" y2="68" stroke="#059669" strokeWidth="2.8" />
        <text x="42" y="72" fontSize="10.5" fill="#059669" fontWeight="700">
          T<Sub>1</Sub> (θ<Sub>1</Sub>)
        </text>
        <line x1="90" y1="108" x2="120" y2="108" stroke="#2563eb" strokeWidth="2.8" />
        <text x="42" y="112" fontSize="10.5" fill="#2563eb" fontWeight="700">
          T<Sub>2</Sub> (θ<Sub>2</Sub>)
        </text>
      </svg>
    ),
  },

  'lab-joule-calorimeter': {
    id: 'lab-joule-calorimeter',
    title: 'Lab 4 Setup: Joule Electrical Calorimeter',
    caption:
      'DC current $I$ passes through submerged coil $R$ for duration $t$ under voltage $V$ to determine mechanical equivalent of heat $J = VIt / H$.',
    render: () => (
      <svg viewBox="0 0 380 185" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Joule electrical calorimeter">
        <rect x="115" y="48" width="130" height="108" fill="#3b82f6" fillOpacity="0.18" stroke="#2563eb" strokeWidth="1.8" />
        <path d="M 155 68 L 155 124 Q 165 134 175 124 T 195 124 L 195 68" fill="none" stroke="#dc2626" strokeWidth="2.4" />
        <line x1="155" y1="68" x2="155" y2="26" stroke="currentColor" strokeWidth="1.6" />
        <line x1="195" y1="68" x2="195" y2="26" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="155" cy="24" r="11" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
        <text x="151" y="28" fontSize="10.5" fontWeight="700" fill="currentColor">A</text>
        <circle cx="195" cy="24" r="11" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
        <text x="191" y="28" fontSize="10.5" fontWeight="700" fill="currentColor">V</text>
        <line x1="224" y1="28" x2="224" y2="134" stroke="#059669" strokeWidth="2.8" />
        <text x="255" y="96" fontSize="10.5" fontWeight="600" fill="currentColor">Calorimeter + Water</text>
      </svg>
    ),
  },

  'lab-wedge-film': {
    id: 'lab-wedge-film',
    title: 'Lab 6 Setup: Wedge-Shaped Air Film',
    caption:
      'Two optically flat glass plates touch at one edge and are separated by spacer thickness $t$ at distance $L$, forming equally spaced straight fringes.',
    render: () => (
      <svg viewBox="0 0 380 165" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Wedge air film setup">
        <line x1="55" y1="122" x2="295" y2="122" stroke="currentColor" strokeWidth="4" />
        <line x1="55" y1="122" x2="295" y2="82" stroke="#2563eb" strokeWidth="3.5" />
        <circle cx="290" cy="102" r="5.5" fill="#dc2626" />
        <text x="302" y="106" fontSize="10.5" fill="#dc2626" fontWeight="700">Spacer (t)</text>
        <text x="148" y="142" fontSize="11" fontWeight="600" fill="currentColor">Length L</text>
        <text x="108" y="106" fontSize="11" fontWeight="600" fill="currentColor">θ</text>
      </svg>
    ),
  },

  'lab-laser-grating': {
    id: 'lab-laser-grating',
    title: 'Lab 7 Setup: LASER Diffraction Grating & Lycopodium Halo',
    caption:
      'LASER beam passes normally through diffraction grating onto a screen at distance $D$, producing diffracted spots at offset $x_m$ for order $m$.',
    render: () => (
      <svg viewBox="0 0 380 175" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Laser grating setup">
        <rect x="18" y="74" width="60" height="24" rx="4" fill="#fecaca" stroke="#dc2626" strokeWidth="1.6" />
        <text x="29" y="90" fontSize="10.5" fontWeight="700" fill="#991b1b">LASER</text>
        <line x1="138" y1="44" x2="138" y2="128" stroke="#2563eb" strokeWidth="3" strokeDasharray="4 2" />
        <text x="116" y="36" fontSize="10.5" fill="#2563eb" fontWeight="700">Grating</text>
        <line x1="78" y1="86" x2="325" y2="86" stroke="#dc2626" strokeWidth="2" />
        <line x1="138" y1="86" x2="325" y2="42" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 2" />
        <line x1="138" y1="86" x2="325" y2="130" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 2" />
        <line x1="325" y1="24" x2="325" y2="148" stroke="currentColor" strokeWidth="3" />
        <text x="300" y="164" fontSize="10.5" fontWeight="600" fill="currentColor">Screen (D)</text>
        <text x="332" y="46" fontSize="10" fontWeight="700" fill="#dc2626">
          +x<Sub>m</Sub>
        </text>
        <text x="332" y="134" fontSize="10" fontWeight="700" fill="#dc2626">
          −x<Sub>m</Sub>
        </text>
      </svg>
    ),
  },

  'lab-chromatic-aberration': {
    id: 'lab-chromatic-aberration',
    title: 'Lab 9 Setup: Longitudinal Chromatic Aberration of Convex Lens',
    caption:
      'Dispersion makes blue rays focus closer than red rays ($f_r > f_b$) because glass refractive index $\\mu_{\\text{blue}} > \\mu_{\\text{red}}$.',
    render: () => (
      <svg viewBox="0 0 380 175" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Chromatic aberration setup">
        <line x1="22" y1="86" x2="355" y2="86" stroke="currentColor" strokeWidth="1.2" />
        <path d="M 122 34 Q 138 86 122 138 Q 106 86 122 34 Z" fill="#3b82f6" fillOpacity="0.22" stroke="#2563eb" strokeWidth="1.8" />
        <line x1="32" y1="50" x2="122" y2="50" stroke="currentColor" strokeWidth="1.8" />
        <line x1="122" y1="50" x2="250" y2="86" stroke="#2563eb" strokeWidth="2" />
        <line x1="122" y1="50" x2="305" y2="86" stroke="#dc2626" strokeWidth="2" />
        <circle cx="250" cy="86" r="3.8" fill="#2563eb" />
        <circle cx="305" cy="86" r="3.8" fill="#dc2626" />
        <text x="242" y="105" fontSize="10.5" fontWeight="700" fill="#2563eb">
          F<Sub>b</Sub>
        </text>
        <text x="298" y="105" fontSize="10.5" fontWeight="700" fill="#dc2626">
          F<Sub>r</Sub>
        </text>
        <text x="248" y="128" fontSize="10.5" fontWeight="600" fill="currentColor">
          Δf = f<Sub>r</Sub> − f<Sub>b</Sub>
        </text>
      </svg>
    ),
  },

  'lab-lcr-resonance': {
    id: 'lab-lcr-resonance',
    title: 'Lab 11 Setup: Series $LCR$ Resonance Circuit',
    caption:
      'Audio-frequency AC source drives resistor $R$, inductor $L$, and capacitor $C$ in series. Current peaks sharply at resonant frequency $f_0 = 1/(2\\pi\\sqrt{LC})$.',
    render: () => (
      <svg viewBox="0 0 380 175" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Series LCR resonance circuit">
        {/* Loop */}
        <polyline points="52,126 52,48 82,48" fill="none" stroke="currentColor" strokeWidth="1.6" />
        {/* Resistor zig-zag */}
        <polyline points="82,48 88,40 96,56 104,40 112,56 120,40 126,48" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <text x="98" y="34" fontSize="11" fontWeight="700" fill="currentColor">R</text>
        <line x1="126" y1="48" x2="156" y2="48" stroke="currentColor" strokeWidth="1.6" />
        {/* Inductor coils */}
        <path d="M 156 48 C 156 36 168 36 168 48 C 168 36 180 36 180 48 C 180 36 192 36 192 48 C 192 36 204 36 204 48" fill="none" stroke="#2563eb" strokeWidth="2" />
        <text x="176" y="32" fontSize="11" fontWeight="700" fill="#2563eb">L</text>
        <line x1="204" y1="48" x2="246" y2="48" stroke="currentColor" strokeWidth="1.6" />
        {/* Capacitor plates */}
        <line x1="246" y1="36" x2="246" y2="60" stroke="#059669" strokeWidth="2.4" />
        <line x1="256" y1="36" x2="256" y2="60" stroke="#059669" strokeWidth="2.4" />
        <text x="246" y="30" fontSize="11" fontWeight="700" fill="#059669">C</text>
        {/* Return loop & AC source */}
        <polyline points="256,48 318,48 318,126 198,126" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <line x1="168" y1="126" x2="52" y2="126" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="183" cy="126" r="15" fill="currentColor" fillOpacity="0.06" stroke="#dc2626" strokeWidth="1.8" />
        <path d="M 174 126 Q 178.5 118 183 126 T 192 126" fill="none" stroke="#dc2626" strokeWidth="1.8" />
        <text x="115" y="162" fontSize="10.5" fontWeight="600" fill="currentColor">
          Q = (1/R)√(L/C) = f<Sub>0</Sub> / (f<Sub>2</Sub> − f<Sub>1</Sub>)
        </text>
      </svg>
    ),
  },

  'lab-dielectric': {
    id: 'lab-dielectric',
    title: 'Lab 13 Setup: Parallel Plate Capacitor with Dielectric Slab',
    caption:
      'Air capacitance $C_0$ and filled capacitance $C$ (with slab thickness $d$) are measured on an LCR bridge to compute dielectric constant $k = C/C_0$.',
    render: () => (
      <svg viewBox="0 0 380 165" className="w-full h-auto text-stone-800 dark:text-slate-200" role="img" aria-label="Dielectric constant capacitor setup">
        <line x1="115" y1="36" x2="265" y2="36" stroke="currentColor" strokeWidth="4" />
        <rect x="120" y="42" width="140" height="44" fill="#fde047" fillOpacity="0.55" stroke="#ca8a04" strokeWidth="1.6" />
        <text x="150" y="68" fontSize="11" fontWeight="700" fill="#854d0e">Dielectric (k, d)</text>
        <line x1="115" y1="92" x2="265" y2="92" stroke="currentColor" strokeWidth="4" />
        <line x1="190" y1="14" x2="190" y2="36" stroke="currentColor" strokeWidth="1.6" />
        <line x1="190" y1="92" x2="190" y2="118" stroke="currentColor" strokeWidth="1.6" />
        <text x="118" y="146" fontSize="11" fontWeight="600" fill="currentColor">
          k = C / C<Sub>0</Sub> = (C · d) / (ε<Sub>0</Sub> A)
        </text>
      </svg>
    ),
  },
};
