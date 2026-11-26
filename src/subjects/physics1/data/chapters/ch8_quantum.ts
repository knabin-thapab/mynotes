import { ChapterData } from '../../types/textbook';

export const ch8Quantum: ChapterData = {
  id: 8,
  slug: 'photon-and-matter-waves',
  numberLabel: 'Chapter 8',
  title: 'Photon and Matter Waves',
  hours: 6,
  priorityNote: 'Guaranteed Exam Question (10 Marks Typical: Schrödinger Equation / Infinite Well / Tunneling)',
  overview:
    'Failure of classical mechanics & quantization of energy, phase & group velocity, de Broglie matter waves, Heisenberg uncertainty principle, Born wave function significance, time-dependent & time-independent Schrödinger equations, 1D infinite potential well (particle in a box), and barrier tunneling (reflection & transmission coefficients).',
  syllabusTopics: [
    'Inadequacy of classical mechanics, rise of quantum mechanics & quantization of energy',
    'Group velocity & Phase velocity',
    'Matter waves, de Broglie wavelength & applications',
    'Heisenberg uncertainty principle & applications',
    'Wave functions and their physical significance',
    'Time-dependent & Time-independent Schrödinger equations & probability distribution',
    'One-dimensional infinite potential well (particle in a box)',
    'Barrier tunneling: reflection and transmission coefficients',
  ],
  diagramIds: ['ch8-infinite-well', 'ch8-tunneling'],
  topics: [
    {
      id: 'ch8-quantum-basics',
      code: '8.1.1 – 8.1.5',
      title: 'Rise of Quantum Mechanics, Group/Phase Velocity, de Broglie Waves, Uncertainty & Wave Function',
      basicUnderstanding:
        'At the atomic scale, classical physics broke down completely: it predicted hot ovens emit infinite UV radiation and orbiting electrons spiral into the nucleus in a billionth of a second. Max Planck and Einstein fixed light into energy packets (photons, $E = h\\nu$), and Louis de Broglie flipped the idea: moving electrons ALSO act like waves ($\\lambda = h/p$)! Because a particle is a localized wave packet—not an infinite sine wave—its true speed is the packet\'s group velocity $v_g$, and squeezing its position $\\Delta x$ automatically spreads its momentum $\\Delta p$ (Heisenberg uncertainty).',
      realLifeExample:
        'Electron microscopes achieve 1000× sharper resolution than optical microscopes because electrons accelerated to $50\\text{ kV}$ have picometer de Broglie wavelengths; flash memory SSDs inside your phone write data using quantum tunneling!',
      examDefinition:
        'de Broglie Hypothesis: Every moving particle of momentum $p$ is associated with a matter wave of wavelength $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$. Heisenberg\'s Uncertainty Principle states that it is fundamentally impossible to measure canonically conjugate variables simultaneously with unlimited precision: $\\Delta x\\,\\Delta p_x \\ge \\frac{\\hbar}{2}$.',
      physicalMeaning:
        'Wave Function $\\Psi(x,t)$ itself has no direct physical meaning (it can be complex), but Max Born proved that $|\\Psi(x,t)|^2\\,dx$ is the probability of finding the particle between $x$ and $x+dx$. Therefore $\\Psi$ must be finite, single-valued, continuous (with continuous $\\partial\\Psi/\\partial x$), and normalized ($\int_{-\\infty}^{\\infty}|\\Psi|^2\\,dx = 1$).',
      formulas: [
        {
          id: 'f8-1',
          name: 'de Broglie Wavelength, Phase Velocity & Group Velocity',
          latex: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2meV}}, \\qquad v_p = \\frac{\\omega}{k}, \\qquad v_g = \\frac{d\\omega}{dk} = v_{\\text{particle}}',
          symbols: [
            { symbol: 'h', meaning: 'Planck\'s constant (6.626 × 10⁻³⁴)', unit: 'J·s' },
            { symbol: 'V', meaning: 'Accelerating potential (eV → 12.27/√V Å for electrons)', unit: 'V' },
            { symbol: 'v_p, v_g', meaning: 'Phase velocity (c²/v for matter waves) and Group velocity (= v)', unit: 'm/s' },
          ],
          calculates: 'Matter wavelength of electrons/protons, or particle mass from wavelength ratio.',
          whenToUse: 'Use for electron diffraction, microscope resolution, or de Broglie comparison problems.',
          questionCue: 'Check relativistic vs non-relativistic: if $K \\ll mc^2$, use $p = \\sqrt{2mK}$.',
        },
        {
          id: 'f8-2',
          name: 'Heisenberg Uncertainty Principle',
          latex: '\\Delta x\\,\\Delta p_x \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}, \\qquad \\Delta E\\,\\Delta t \\ge \\frac{\\hbar}{2}',
          symbols: [
            { symbol: '\\hbar = h/2\\pi', meaning: 'Reduced Planck\'s constant (1.055 × 10⁻³⁴)', unit: 'J·s' },
          ],
          calculates: 'Minimum momentum/velocity uncertainty or minimum zero-point confinement energy.',
          whenToUse: 'Use to prove electrons cannot reside inside atomic nuclei ($r \\sim 10^{-14}\\text{ m} \\implies K_{\\min} \\sim 20\\text{ MeV}$, far larger than beta-decay energies).',
          questionCue: 'Keywords: "uncertainty", "confined to nucleus", "minimum energy", "spectral line width".',
        },
      ],
      simpleExample: {
        question: '(IOE 2074 Ashwin Q.16) A non-relativistic particle moves $3$ times as fast as an electron. The ratio of de Broglie wavelength of the particle to that of the electron is $1.813\\times 10^{-4}$. Calculate the mass of the particle ($m_e = 9.1\\times 10^{-31}\\text{ kg}$).',
        given: ['$v_p = 3 v_e$', '$\\lambda_p / \\lambda_e = 1.813\\times 10^{-4}$', '$m_e = 9.1\\times 10^{-31}\\text{ kg}$'],
        toFind: 'Mass of particle $m_p$',
        formulaUsed: '$\\lambda = \\frac{h}{mv} \\implies \\frac{\\lambda_p}{\\lambda_e} = \\frac{m_e v_e}{m_p v_p}$',
        steps: [
          '$1.813\\times 10^{-4} = \\frac{m_e v_e}{m_p (3 v_e)} = \\frac{m_e}{3 m_p}$',
          '$m_p = \\frac{9.1\\times 10^{-31}}{3 \\times 1.813\\times 10^{-4}} = 1.673 \\times 10^{-27}\\text{ kg}$ (a proton/neutron!)',
        ],
        finalAnswer: '$m_p = 1.67 \\times 10^{-27}\\text{ kg}$',
      },
      examPoints: [
        'Inadequacy of classical mechanics: failed to explain (1) Blackbody radiation spectrum (UV catastrophe), (2) Photoelectric effect instant emission & threshold frequency, (3) Stability of Rutherford atom & discrete hydrogen spectral lines, (4) Low-temperature specific heat of solids ($C_v \\to 0$).',
      ],
    },
    {
      id: 'ch8-schrodinger-tunneling',
      code: '8.2.1 – 8.2.4',
      title: 'Schrödinger Equations, Particle in a 1D Box & Quantum Tunneling',
      basicUnderstanding:
        'Just as $F = ma$ predicts classical trajectories, Schrödinger\'s equation predicts how matter waves $\\Psi(x,t)$ evolve. Trap an electron inside rigid walls of width $L$, and only standing wave harmonics fit ($\sin(n\\pi x/L)$)—naturally quantizing energy into discrete levels $E_n \\propto n^2$! Even wilder: throw an electron against a finite energy wall taller than its own energy ($E < V_0$). Classically it bounces back 100% of the time; quantum mechanically its wave leaks exponentially through the wall and emerges on the other side (Quantum Tunneling)!',
      realLifeExample:
        'Scanning Tunneling Microscopes (STM) image individual atoms via tunneling current; alpha-decay of radioactive nuclei and tunnel diodes/flash memory rely directly on barrier tunneling.',
      examDefinition:
        'Time-dependent Schrödinger equation: $i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} + V(x)\\Psi$. Time-independent form (for stationary states): $\\frac{d^2\\psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V)\\psi = 0$.',
      physicalMeaning:
        'For an electron trapped in an infinite well of width $L$, $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$ gives probability density $|\\psi_n|^2$ with $n$ peaks and zero ground-state energy $E_1 > 0$ (zero-point energy, required by uncertainty!). For a barrier of height $V_0 > E$ and width $a$, decay constant $\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}$ sets transmission probability $T$ and reflection $R = 1 - T$.',
      diagramIds: ['ch8-infinite-well', 'ch8-tunneling'],
      formulas: [
        {
          id: 'f8-3',
          name: '1D Infinite Potential Well (Particle in a Box)',
          latex: '\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right), \\qquad E_n = \\frac{n^2 h^2}{8 m L^2} = n^2 E_1 \\quad (n = 1, 2, 3\\dots)',
          symbols: [
            { symbol: 'L', meaning: 'Width of potential well', unit: 'm' },
            { symbol: 'n', meaning: 'Principal quantum number (1 = ground state, 2 = 1st excited...)', unit: 'integer' },
            { symbol: 'E_n', meaning: 'Quantized energy eigenvalue', unit: 'J (divide by 1.6×10⁻¹⁹ for eV)' },
          ],
          calculates: 'Energy levels and excitation energy $\\Delta E = E_n - E_1$.',
          whenToUse: 'Use for any particle-in-a-box / infinite potential well numerical.',
          questionCue: 'CAREFUL! Ground state is $n = 1$; 1st excited state is $n = 2$; 4th excited state is $n = 5$ (NOT $n=4$)! Check IOE 2080 Bhadra Q.16!',
        },
        {
          id: 'f8-4',
          name: 'Quantum Barrier Tunneling (Transmission & Reflection Coefficients)',
          latex: 'T = \\left[1 + \\frac{V_0^2 \\sinh^2(\\kappa a)}{4E(V_0 - E)}\\right]^{-1} \\approx \\frac{16E(V_0 - E)}{V_0^2} e^{-2\\kappa a} \\; (\\kappa a \\gg 1), \\quad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}, \\quad R = 1 - T',
          symbols: [
            { symbol: 'E', meaning: 'Kinetic energy of incident particle (E < V₀)', unit: 'J (convert eV × 1.6×10⁻¹⁹)' },
            { symbol: 'V_0', meaning: 'Height of potential barrier', unit: 'J' },
            { symbol: 'a', meaning: 'Width of potential barrier', unit: 'm' },
            { symbol: 'T, R', meaning: 'Transmission and Reflection probabilities (T + R = 1)', unit: 'unitless (×100 for %)' },
          ],
          calculates: 'Tunneling probability $T$ (and percentage transmission $T \\times 100\\%$) and reflection coefficient $R$.',
          whenToUse: 'Use exact $\\sinh(\\kappa a)$ formula when $\\kappa a$ is small ($\\sim 1\\text{–}2$), or check both; note the prefactor $T_0 = \\frac{16E(V_0-E)}{V_0^2}$ is often asked in IOE ("maximum transmission coefficient" or simplified $T \\approx e^{-2\\kappa a}$). Let\'s show the exact & standard IOE form clearly!',
          questionCue: 'Keywords: "potential barrier", "height V₀", "width a", "percentage transmission", "tunneling".',
        },
      ],
      ioeExample: {
        question: '(IOE 2080 Baishakh Q.16) An electron with kinetic energy $5\\text{ eV}$ is incident on a barrier of height $10\\text{ eV}$ and width $0.25\\text{ nm}$. Calculate the probability that an electron (a) will tunnel through the barrier, and (b) will be reflected.',
        given: ['$E = 5\\text{ eV}$', '$V_0 = 10\\text{ eV}$', '$a = 0.25\\text{ nm} = 2.5\\times 10^{-10}\\text{ m}$', '$m_e = 9.1\\times 10^{-31}\\text{ kg}$', '$\\hbar = 1.055\\times 10^{-34}\\text{ J}\\cdot\\text{s}$'],
        toFind: 'Transmission probability $T$ and Reflection probability $R$',
        formulaUsed: '$\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}$ and $T = \\left[1 + \\frac{V_0^2 \\sinh^2(\\kappa a)}{4E(V_0 - E)}\\right]^{-1}$',
        steps: [
          'Convert $V_0 - E = 5\\text{ eV} = 5 \\times 1.6\\times 10^{-19} = 8.0\\times 10^{-19}\\text{ J}$.',
          'Compute $\\kappa = \\frac{\\sqrt{2(9.1\\times 10^{-31})(8.0\\times 10^{-19})}}{1.055\\times 10^{-34}} = \\frac{1.207\\times 10^{-24}}{1.055\\times 10^{-34}} = 1.144\\times 10^{10}\\text{ m}^{-1}$.',
          'Compute $\\kappa a = (1.144\\times 10^{10})(2.5\\times 10^{-10}) = 2.86$.',
          'Using exact formula: $\\frac{V_0^2}{4E(V_0-E)} = \\frac{100}{4(5)(5)} = 1$, and $\\sinh(2.86) = 8.702$.',
          '$T = \\frac{1}{1 + 1 \\times (8.702)^2} = \\frac{1}{76.72} = 0.0130$ ($1.30\\%$). (Note: using $16\\frac{E}{V_0}(1-\\frac{E}{V_0})e^{-2\\kappa a} = 4 e^{-5.72} = 0.0131$, almost identical!).',
          '(b) Reflection probability: $R = 1 - T = 1 - 0.0130 = 0.987$ ($98.7\\%$).',
        ],
        finalAnswer: '(a) $T = 0.013$ ($1.30\\%$), (b) $R = 0.987$ ($98.7\\%$)',
      },
      examPoints: [
        'For wide/tall barriers ($\\kappa a > 3$), $T \\approx \\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa a}$ gives the same answer to 3 significant digits as the exact $\\sinh$ formula. For $a = 20\\text{ nm}$ (2083 Baishakh Q.16), $\\kappa a \\approx 102$ gives $T \\approx 10^{-88}$ (practically zero)!',
      ],
    },
  ],
  derivations: [
    {
      id: 'd8-schrodinger-td-ti',
      title: 'Time-Dependent & Time-Independent Schrödinger Wave Equations',
      marks: 5,
      examFrequencyNote: 'MOST FREQUENT CH.8 DERIVATION: IOE 2082 Shrawan, 2082 Baishakh, 2081 Baishakh, 2075 Chaitra',
      goal: 'Derive the 1D time-dependent and time-independent Schrödinger wave equations.',
      basicPrinciple: 'Plane matter wave $\\Psi(x,t) = A e^{i(kx - \\omega t)}$ combined with de Broglie ($p = \\hbar k$) and Planck-Einstein ($E = \\hbar\\omega$) relations.',
      assumptions: ['Non-relativistic particle ($E = \\frac{p^2}{2m} + V$).'],
      steps: [
        {
          explanation: 'Write a 1D plane wave function for a free particle using $k = p/\\hbar$ and $\\omega = E/\\hbar$:',
          math: '\\Psi(x,t) = A e^{\\frac{i}{\\hbar}(px - Et)}',
        },
        {
          explanation: 'Differentiate with respect to time $t$:',
          math: '\\frac{\\partial\\Psi}{\\partial t} = -\\frac{iE}{\\hbar}\\Psi \\implies i\\hbar\\frac{\\partial\\Psi}{\\partial t} = E\\Psi \\quad \\text{--- (1)}',
        },
        {
          explanation: 'Differentiate twice with respect to position $x$:',
          math: '\\frac{\\partial^2\\Psi}{\\partial x^2} = -\\frac{p^2}{\\hbar^2}\\Psi \\implies -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} = \\frac{p^2}{2m}\\Psi \\quad \\text{--- (2)}',
        },
        {
          explanation: 'Multiply total energy conservation $E = \\frac{p^2}{2m} + V(x,t)$ by $\\Psi$ and substitute (1) and (2) to get the Time-Dependent Schrödinger Equation:',
          math: 'i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} + V\\Psi',
        },
        {
          explanation: 'If $V = V(x)$ is time-independent, separate variables $\\Psi(x,t) = \\psi(x)e^{-iEt/\\hbar}$. Substituting gives $E\\psi(x) = -\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V(x)\\psi$, which rearranges to the Time-Independent Schrödinger Equation:',
          math: '\\frac{d^2\\psi}{dx^2} + \\frac{2m}{\\hbar^2}\\left(E - V(x)\\right)\\psi = 0',
        },
      ],
      finalEquation: 'i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} + V\\Psi, \\qquad \\frac{d^2\\psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V)\\psi = 0',
    },
    {
      id: 'd8-particle-box',
      title: '1D Infinite Potential Well: Quantized Energy Eigenvalues & Wave Functions',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2081 Bhadra, 2078 Bhadra, 2078 Kartik, 2072 Kartik, 2067 Ashadh',
      goal: 'Derive $E_n = \\frac{n^2 h^2}{8mL^2}$ and normalized $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$ for $0 < x < L$.',
      diagramId: 'ch8-infinite-well',
      basicPrinciple: 'Time-independent Schrödinger equation inside $V=0$ region with boundary conditions $\\psi(0) = \\psi(L) = 0$.',
      assumptions: ['$V(x) = 0$ for $0 < x < L$ and $V(x) = \\infty$ for $x \\le 0$ or $x \\ge L$.'],
      steps: [
        {
          explanation: 'Outside the box ($V = \\infty$), particle cannot penetrate, so $\\psi(x) = 0$. Inside ($V = 0$), Schrödinger equation becomes:',
          math: '\\frac{d^2\\psi}{dx^2} + k^2\\psi = 0, \\quad \\text{where } k^2 = \\frac{2mE}{\\hbar^2}',
        },
        {
          explanation: 'General solution is $\\psi(x) = A\\sin(kx) + B\\cos(kx)$. Apply boundary condition $\\psi(0) = 0$:',
          math: '0 = A(0) + B(1) \\implies B = 0 \\implies \\psi(x) = A\\sin(kx)',
        },
        {
          explanation: 'Apply boundary condition $\\psi(L) = 0$ (with $A \\neq 0$ for non-trivial state):',
          math: '\\sin(kL) = 0 \\implies kL = n\\pi \\implies k = \\frac{n\\pi}{L} \\quad (n = 1, 2, 3, \\dots)',
        },
        {
          explanation: 'Equate $k^2 = \\frac{n^2\\pi^2}{L^2} = \\frac{2mE_n}{\\hbar^2}$ and use $\\hbar = h/(2\\pi)$:',
          math: 'E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2}',
        },
        {
          explanation: 'Normalize $\\int_0^L |\\psi_n(x)|^2\\,dx = 1 \\implies A^2\\int_0^L \\sin^2\\left(\\frac{n\\pi x}{L}\\right)dx = A^2\\frac{L}{2} = 1 \\implies A = \\sqrt{\\frac{2}{L}}$:',
          math: '\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)',
        },
      ],
      finalEquation: 'E_n = \\frac{n^2 h^2}{8mL^2}, \\qquad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)',
    },
  ],
  numericals: [
    {
      id: 'n8-1',
      title: 'Electron Excitation in 1D Infinite Potential Well (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2080 Bhadra Q.16',
      question: 'An electron is trapped in a one-dimensional box of length $0.1\\text{ nm}$. Calculate the energy required to excite the electron from its ground state to the fourth excited state in $\\text{eV}$ unit. ($\hbar = 1.05\\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $m_e = 9.1\\times 10^{-31}\\text{ kg}$).',
      whatQuestionAsks: 'Find $\\Delta E = E_5 - E_1$ in eV (note: 4th excited state is $n = 5$!).',
      givenValues: [
        { label: 'Box width $L$', original: '0.1 nm', siValue: '$1.0 \\times 10^{-10}\\text{ m}$' },
        { label: 'Ground state', original: '$n_1 = 1$', siValue: '1' },
        { label: 'Fourth excited state', original: '$n_2 = 5$', siValue: '5' },
        { label: '$\\hbar$', original: '1.05 × 10⁻³⁴ J·s', siValue: '$h = 2\\pi\\hbar = 6.597\\times 10^{-34}\\text{ J}\\cdot\\text{s}$' },
      ],
      siConversionNote: 'Convert nm $\\to$ m ($10^{-10}\\text{ m}$), and Joules $\\to$ eV by dividing by $1.6\\times 10^{-19}$.',
      toCalculate: 'Excitation energy $\\Delta E$ in eV.',
      selectedFormula: '$E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2}$ and $\\Delta E = E_5 - E_1 = (5^2 - 1^2)E_1 = 24 E_1$',
      whyThisFormula: 'Since $\\hbar$ is explicitly given in the question, using $\\frac{\\pi^2\\hbar^2}{2mL^2}$ avoids rounding error.',
      steps: [
        { description: 'Compute ground state energy $E_1$ in Joules:', math: 'E_1 = \\frac{\\pi^2 (1.05\\times 10^{-34})^2}{2(9.1\\times 10^{-31})(10^{-10})^2} = \\frac{1.088\\times 10^{-67}}{1.82\\times 10^{-50}} = 5.979 \\times 10^{-18}\\text{ J}' },
        { description: 'Convert $E_1$ to eV:', math: 'E_1 = \\frac{5.979\\times 10^{-18}}{1.6\\times 10^{-19}} = 37.37\\text{ eV}' },
        { description: 'Compute excitation energy to 4th excited state ($n = 5$):', math: '\\Delta E = E_5 - E_1 = (25 - 1)E_1 = 24 \\times 37.37 = 896.9\\text{ eV}' },
      ],
      finalAnswer: '$\\Delta E = 897\\text{ eV}$',
      commonMistakes: [
        'Setting 4th excited state to $n = 4$ instead of $n = 5$! (1st excited = $n=2$, 2nd = $n=3$, 3rd = $n=4$, 4th = $n=5$).',
        'Notice IOE wrote "$h = 1.05\\times 10^{-34}\\text{ Js}$" in the question paper as a typo for $\\hbar$; always verify whether $1.05\\times 10^{-34}$ is $\\hbar$ vs $6.626\\times 10^{-34}$ for $h$ and state it clearly in your exam sheet!',
      ],
      patternRecognition: 'Always count excited states starting from $n=2$: $k$-th excited state $\\implies n = k + 1$.',
    },
  ],
  theoryQuestions: [
    {
      id: 't8-1',
      category: 'Short Answer',
      marks: 3,
      question: 'Explain the physical significance of the wave function $\\Psi(x,t)$ and list the conditions for an acceptable wave function.',
      answer: [
        'According to Max Born\'s statistical interpretation, $\\Psi(x,t)$ itself is a probability amplitude with no direct observable meaning, whereas $|\\Psi(x,t)|^2 = \\Psi^* \\Psi$ represents the probability density of finding the particle at position $x$ and time $t$. Total probability over all space must equal $1$: $\\int_{-\\infty}^{\\infty} |\\Psi|^2\\,dx = 1$.',
        'Conditions for a well-behaved wave function: $\\Psi$ must be (1) finite everywhere, (2) single-valued, (3) continuous everywhere, (4) have continuous first partial derivatives (where $V$ is finite), and (5) square-integrable (vanishing at $\\pm\\infty$ for bound states).',
      ],
    },
  ],
};
