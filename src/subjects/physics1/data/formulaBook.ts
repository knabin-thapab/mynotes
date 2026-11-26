import { FormulaBookEntry } from '../types/textbook';

export const FORMULA_BOOK: FormulaBookEntry[] = [
  // Ch 1
  {
    id: 'fb-1-1',
    chapterId: 1,
    chapterTitle: 'Oscillation',
    name: 'Physical / Bar Pendulum Time Period',
    latex:
      'T = 2\\pi\\sqrt{\\frac{k^2 + l^2}{lg}}, \\quad T_{\\min} = 2\\pi\\sqrt{\\frac{2k}{g}} \\; (l = k)',
    symbols:
      '$k$: radius of gyration ($\\text{m}$), $l$: distance $S$ to $G$ ($\\text{m}$), $g$: gravity ($9.8\\text{ m/s}^2$)',
    siUnits: '$T$ in $\\text{s}$',
    application: 'Oscillation period of any rigid bar, disc, or ring pivoted horizontally.',
    miniExample: 'Meter stick ($L_0=1\\text{ m}$, $k^2=1/12$, $l=0.5\\text{ m}$): $T = 1.64\\text{ s}$.',
  },
  {
    id: 'fb-1-2',
    chapterId: 1,
    chapterTitle: 'Oscillation',
    name: 'Torsion Pendulum & Rigidity Modulus',
    latex: 'T = 2\\pi\\sqrt{\\frac{I}{c}}, \\quad \\eta = \\frac{8\\pi I L}{T^2 r^4}',
    symbols:
      '$I$: moment of inertia ($\\text{kg}\\cdot\\text{m}^2$), $c$: torsional constant, $L$: wire length ($\\text{m}$), $r$: wire radius ($\\text{m}$)',
    siUnits: '$T$ in $\\text{s}$, $\\eta$ in $\\text{N/m}^2$ ($\\text{Pa}$)',
    application: 'Horizontal angular SHM & shear modulus measurement.',
    miniExample:
      'Disc $I=2.5\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$, $L=0.4\\text{ m}$, $r=1\\text{ mm}$, $T=2.5\\text{ s} \\implies \\eta=4.02\\times 10^9\\text{ Pa}$.',
  },
  {
    id: 'fb-1-3',
    chapterId: 1,
    chapterTitle: 'Oscillation',
    name: 'Damped Oscillation, Relaxation Time & Q-Factor',
    latex:
      "\\omega' = \\sqrt{\\omega_0^2 - \\gamma^2}, \\quad E(t) = E_0 e^{-t/\\tau}, \\quad \\tau = \\frac{m}{b}, \\quad Q = \\frac{\\omega_0}{\\Delta\\omega} = \\omega_0\\tau",
    symbols:
      '$\\gamma = b/(2m)$: damping factor ($\\text{s}^{-1}$), $\\tau$: energy relaxation time ($\\text{s}$), $\\Delta\\omega$: bandwidth',
    siUnits: '$\\omega$ in $\\text{rad/s}$, $Q$ dimensionless',
    application: 'Mechanical damping & series $LCR$ circuit resonance sharpness.',
    miniExample: 'If $\\omega_0=100\\text{ rad/s}$ and $\\Delta\\omega=2\\text{ rad/s}$, $Q = 50$.',
  },
  // Ch 2
  {
    id: 'fb-2-1',
    chapterId: 2,
    chapterTitle: 'Acoustics',
    name: 'Sound Intensity Level (Decibels)',
    latex:
      '\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)\\text{ dB}, \\quad I_0 = 10^{-12}\\text{ W/m}^2',
    symbols: '$I$: acoustic intensity ($\\text{W/m}^2$), $I_0$: threshold of hearing',
    siUnits: '$\\beta$ in $\\text{dB}$',
    application: 'Converting physical intensity into logarithmic loudness scale.',
    miniExample: '$I = 10^{-5}\\text{ W/m}^2 \\implies \\beta = 10\\log_{10}(10^7) = 70\\text{ dB}$.',
  },
  {
    id: 'fb-2-2',
    chapterId: 2,
    chapterTitle: 'Acoustics',
    name: "Sabine's Reverberation Formula & Mean Free Path",
    latex: 'T = \\frac{0.161\\,V}{\\sum a_i S_i}, \\quad \\lambda = \\frac{4V}{S}, \\quad N = \\frac{v}{\\lambda}',
    symbols:
      '$V$: hall volume ($\\text{m}^3$), $a_i$: absorption coefficient, $S_i$: surface area ($\\text{m}^2$), $v$: sound speed',
    siUnits: '$T$ in $\\text{s}$, $\\lambda$ in $\\text{m}$, $N$ in $\\text{s}^{-1}$',
    application: 'Auditorium acoustic design & echo/reflection rate calculations.',
    miniExample: '$V=1000\\text{ m}^3, A=100\\text{ m}^2\\text{ Sabin} \\implies T = 1.61\\text{ s}$.',
  },
  {
    id: 'fb-2-3',
    chapterId: 2,
    chapterTitle: 'Acoustics',
    name: 'Piezoelectric Quartz Ultrasonic Frequency',
    latex: 'f = \\frac{p}{2t}\\sqrt{\\frac{Y}{\\rho}}',
    symbols:
      "$t$: crystal thickness ($\\text{m}$), $Y$: Young's modulus ($\\text{Pa}$), $\\rho$: density ($\\text{kg/m}^3$), $p$: harmonic order ($1,2,\\dots$)",
    siUnits: '$f$ in $\\text{Hz}$',
    application: 'Designing ultrasonic transducers for NDT and medical imaging.',
    miniExample:
      '$t=2\\text{ mm}$ quartz ($\\sqrt{Y/\\rho}\\approx 5460\\text{ m/s}$) $\\implies f = 1.365\\text{ MHz}$.',
  },
  // Ch 3
  {
    id: 'fb-3-1',
    chapterId: 3,
    chapterTitle: 'Heat and Thermodynamics',
    name: 'Bomb Calorimeter & Specific Heat of Solids',
    latex:
      '\\text{GCV} = \\frac{(M_w + W)s_w\\Delta T}{m_f}, \\quad C_v^{\\text{DP}} = 3R',
    symbols:
      '$M_w$: water mass ($\\text{kg}$), $W$: water equivalent ($\\text{kg}$), $s_w = 4186\\text{ J/(kg}\\cdot\\text{K)}$, $m_f$: fuel mass ($\\text{kg}$)',
    siUnits: '$\\text{GCV}$ in $\\text{J/kg}$, $C_v$ in $\\text{J/(mol}\\cdot\\text{K)}$',
    application: 'Determining fuel/food energy content and molar heat capacity of solids.',
    miniExample: '$3R = 3 \\times 8.314 = 24.94\\text{ J/(mol}\\cdot\\text{K)}$.',
  },
  {
    id: 'fb-3-2',
    chapterId: 3,
    chapterTitle: 'Heat and Thermodynamics',
    name: 'Equipartition, Van der Waals & Critical Constants',
    latex:
      '\\gamma = 1 + \\frac{2}{f}, \\quad V_c = 3b, \\quad P_c = \\frac{a}{27b^2}, \\quad T_c = \\frac{8a}{27Rb}',
    symbols: '$f$: degrees of freedom ($3/5/6$), $a, b$: Van der Waals constants',
    siUnits: '$P_c$ in $\\text{Pa}$, $V_c$ in $\\text{m}^3/\\text{mol}$, $T_c$ in $\\text{K}$',
    application: 'Real gas liquefaction conditions & gas atomicity.',
    miniExample: 'Diatomic rigid gas ($f=5$) $\\implies \\gamma = 1 + 2/5 = 1.40$.',
  },
  {
    id: 'fb-3-3',
    chapterId: 3,
    chapterTitle: 'Heat and Thermodynamics',
    name: 'Clapeyron Equation, Fourier Conduction & Stefan Law',
    latex:
      '\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)}, \\quad \\frac{dQ}{dt} = \\frac{T_1 - T_2}{R_{\\text{th}}}, \\quad P_{\\text{rad}} = e\\sigma A(T^4 - T_0^4)',
    symbols:
      '$L$: latent heat ($\\text{J/kg}$), $R_{\\text{th}} = L/(kA)$: thermal resistance ($\\text{K/W}$), $\\sigma = 5.67\\times 10^{-8}\\text{ W/(m}^2\\text{K}^4)$',
    siUnits: '$dQ/dt$ and $P_{\\text{rad}}$ in $\\text{W}$',
    application: 'Phase transition slopes, composite building insulation, radiative cooling.',
    miniExample: 'Series walls add thermal resistances: $R_{\\text{total}} = R_1 + R_2$.',
  },
  // Ch 4
  {
    id: 'fb-4-1',
    chapterId: 4,
    chapterTitle: 'Optics',
    name: 'Separated Lenses & Achromatism',
    latex:
      '\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\quad \\alpha = \\frac{dF}{f_2}, \\quad \\beta = -\\frac{dF}{f_1}, \\quad d_{\\text{ach}} = \\frac{f_1+f_2}{2}',
    symbols:
      '$f_1, f_2$: focal lengths, $d$: separation, $\\alpha, \\beta$: principal points from $L_1, L_2$',
    siUnits: '$\\text{m}$ (or $\\text{cm}$ consistently)',
    application: 'Multi-lens optical instruments & achromatic doublets.',
    miniExample: '$f_1=f_2=8\\text{ cm}, d=4\\text{ cm} \\implies F = 5.33\\text{ cm}$.',
  },
  {
    id: 'fb-4-2',
    chapterId: 4,
    chapterTitle: 'Optics',
    name: "Thin Film, Wedge & Newton's Rings",
    latex:
      '2\\mu t\\cos r = n\\lambda\\;(\\text{dark refl.}), \\quad \\beta = \\frac{\\lambda}{2\\mu\\theta}, \\quad D_n^2 = \\frac{4n\\lambda R}{\\mu}',
    symbols:
      '$\\mu$: refractive index, $t$: thickness, $R$: lens curvature radius, $\\beta$: fringe width',
    siUnits: '$\\text{m}$',
    application: 'Measuring wavelength $\\lambda$ and liquid refractive index $\\mu$.',
    miniExample: '$\\mu = (D_{10,\\text{air}}/D_{10,\\text{liq}})^2 = (1.40/1.27)^2 = 1.215$.',
  },
  {
    id: 'fb-4-3',
    chapterId: 4,
    chapterTitle: 'Optics',
    name: 'Single Slit, Grating, Bragg X-Ray & Retardation Plates',
    latex:
      'I = I_0\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2, \\quad d\\sin\\theta = m\\lambda, \\quad R = mN, \\quad 2d\\sin\\theta = n\\lambda, \\quad t_{\\lambda/4} = \\frac{\\lambda}{4|\\mu_o - \\mu_e|}',
    symbols:
      '$e$: slit width, $d$: grating element or crystal spacing, $N$: total illuminated slits',
    siUnits: '$\\text{m}$ ($R$ dimensionless)',
    application: 'Spectroscopy resolution, XRD crystal analysis, wave plate design.',
    miniExample: '2nd order on $30,000$ lines gives $R = 60,000$.',
  },
  {
    id: 'fb-4-4',
    chapterId: 4,
    chapterTitle: 'Optics',
    name: 'Specific Rotation & Optical Fiber NA',
    latex:
      'S = \\frac{\\theta}{l\\cdot c}\\;(l\\text{ in dm}), \\quad \\text{NA} = \\mu_0\\sin\\theta_a = \\sqrt{\\mu_1^2 - \\mu_2^2} \\approx \\mu_1\\sqrt{2\\Delta}',
    symbols:
      '$l$: tube length ($\\text{dm}$), $c$: concentration ($\\text{g/cm}^3$), $\\mu_1, \\mu_2$: core & cladding indices',
    siUnits: '$\\text{NA}$ dimensionless, $\\theta_a$ in degrees',
    application: 'Polarimetry sugar testing & fiber-optic light coupling.',
    miniExample: '$\\mu_1=1.55, \\Delta=5.5\\times 10^{-4} \\implies \\text{NA} = 0.0514$.',
  },
  // Ch 5
  {
    id: 'fb-5-1',
    chapterId: 5,
    chapterTitle: 'Electrostatics',
    name: 'Dipole, Quadrupole, Ring & Disc Fields',
    latex:
      'E_{\\text{ax,dip}} = \\frac{2p}{4\\pi\\varepsilon_0 r^3}, \\quad V_{\\text{quad}} = \\frac{Q}{4\\pi\\varepsilon_0 r^3}, \\quad E_{\\text{ring}} = \\frac{qx}{4\\pi\\varepsilon_0(R^2+x^2)^{3/2}}',
    symbols:
      '$p = 2qa$: dipole moment ($\\text{C}\\cdot\\text{m}$), $Q = 2qa^2$: quadrupole moment ($\\text{C}\\cdot\\text{m}^2$)',
    siUnits: '$E$ in $\\text{V/m}$ ($\\text{N/C}$), $V$ in $\\text{Volt}$',
    application: 'Multipole & symmetric charge distribution fields.',
    miniExample: 'Peak ring field occurs at $x = R/\\sqrt{2}$.',
  },
  {
    id: 'fb-5-2',
    chapterId: 5,
    chapterTitle: 'Electrostatics',
    name: 'Cylindrical Capacitor, RC Transient & Dielectrics',
    latex:
      'C = \\frac{2\\pi\\varepsilon_0 k L}{\\ln(b/a)}, \\quad q = Q_0(1 - e^{-t/RC}), \\quad \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = k\\varepsilon_0\\vec{E}',
    symbols:
      '$a, b$: cylinder radii, $\\tau = RC$: time constant ($\\text{s}$), $k$: dielectric constant',
    siUnits: '$C$ in $\\text{F}$, $D$ and $P$ in $\\text{C/m}^2$',
    application: 'Coaxial cables, $RC$ timing circuits, dielectric polarization.',
    miniExample: '$q_i = q_f(1 - 1/k)$ for bound induced surface charge.',
  },
  // Ch 6
  {
    id: 'fb-6-1',
    chapterId: 6,
    chapterTitle: 'Electromagnetism',
    name: 'LR Circuit, Solenoid Inductance & Magnetic Energy',
    latex:
      'i = I_0(1 - e^{-Rt/L}), \\quad L_{\\text{sol}} = \\mu_0 n^2 A l, \\quad u_B = \\frac{B^2}{2\\mu_0}, \\quad I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}',
    symbols:
      '$\\tau_L = L/R$: inductive time constant ($\\text{s}$), $u_B$: magnetic energy density ($\\text{J/m}^3$), $I_d$: displacement current',
    siUnits: '$L$ in $\\text{H}$, $u_B$ in $\\text{J/m}^3$, $I_d$ in $\\text{A}$',
    application: 'Inductor transients, magnetic energy storage, Ampere-Maxwell modification.',
    miniExample: 'Initial growth slope $(di/dt)_0 = \\mathcal{E}/L$.',
  },
  {
    id: 'fb-6-2',
    chapterId: 6,
    chapterTitle: 'Electromagnetism',
    name: 'Cyclotron Frequency & Maximum Energy',
    latex: 'f_c = \\frac{qB}{2\\pi m}, \\quad K_{\\max} = \\frac{q^2 B^2 R^2}{2m}',
    symbols:
      '$q$: ion charge ($\\text{C}$), $B$: magnetic field ($\\text{T}$), $R$: dee radius ($\\text{m}$), $m$: ion mass ($\\text{kg}$)',
    siUnits: '$f_c$ in $\\text{Hz}$, $K_{\\max}$ in $\\text{J}$',
    application: 'Cyclotron particle accelerator design.',
    miniExample: 'Proton in $B=1.2\\text{ T}$: $f_c = 18.3\\text{ MHz}$.',
  },
  // Ch 7
  {
    id: 'fb-7-1',
    chapterId: 7,
    chapterTitle: 'Electromagnetic Waves',
    name: 'EM Wave Speed, Poynting Vector & Radiation Pressure',
    latex:
      'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}, \\quad \\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}), \\quad I = \\frac{E_0^2}{2\\mu_0 c}, \\quad P_{\\text{abs}} = \\frac{I}{c}',
    symbols:
      '$\\vec{S}$: Poynting energy flux ($\\text{W/m}^2$), $I$: average intensity, $P_{\\text{abs}}$: absorber pressure ($\\text{Pa}$)',
    siUnits: '$S, I$ in $\\text{W/m}^2$, $P_{\\text{rad}}$ in $\\text{Pa}$',
    application: 'Light/RF wave power, field amplitudes, solar radiation force.',
    miniExample: '$I = 1400\\text{ W/m}^2 \\implies E_0 = 1027\\text{ V/m},\\; B_0 = 3.42\\,\\mu\\text{T}$.',
  },
  // Ch 8
  {
    id: 'fb-8-1',
    chapterId: 8,
    chapterTitle: 'Photon and Matter Waves',
    name: 'de Broglie, Uncertainty, Infinite Well & Tunneling',
    latex:
      '\\lambda = \\frac{h}{p}, \\quad \\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2}, \\quad E_n = \\frac{n^2 h^2}{8mL^2}, \\quad T \\approx \\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa a}',
    symbols:
      '$\\kappa = \\sqrt{2m(V_0-E)}/\\hbar$, $L$: box width ($\\text{m}$), $a$: barrier width ($\\text{m}$)',
    siUnits: '$\\lambda, L, a$ in $\\text{m}$; $E$ in $\\text{J}$ ($\\div\\, 1.6\\times 10^{-19}$ for $\\text{eV}$)',
    application: 'Matter wavelengths, quantum confinement, barrier tunneling probability.',
    miniExample: 'Electron in $0.1\\text{ nm}$ box: $E_1 \\approx 37.6\\text{ eV}$, $E_2 = 4E_1$.',
  },
];
