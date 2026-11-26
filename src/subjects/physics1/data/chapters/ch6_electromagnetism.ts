import { ChapterData } from '../../types/textbook';

export const ch6Electromagnetism: ChapterData = {
  id: 6,
  slug: 'electromagnetism',
  numberLabel: 'Chapter 6',
  title: 'Electromagnetism',
  hours: 6,
  priorityNote: 'High Exam Weightage · 10–12 Marks Typical (LR Circuit, Inductance, Displacement Current, Cyclotron)',
  overview:
    'Faraday\'s laws & energy transformation, induced electric field, self & mutual induction (solenoid/toroid), LR circuit growth & decay, magnetic energy density, modified Ampere\'s law & displacement current, eddy currents & real-world devices (induction cooker, electric guitar, metal detector, braking), Cyclotron & Synchrotron.',
  syllabusTopics: [
    'Faraday\'s laws of electromagnetic induction & Energy transformation',
    'Induced electric field',
    'Self-induction, Mutual induction & LR circuit',
    'Energy stored in magnetic fields & Energy density',
    'Modified Ampere\'s law & Displacement current',
    'Eddy currents & Applications: Induction cooker, Electric guitar, Metal detector, Eddy current braking',
    'Cyclotron and Synchrotron',
  ],
  diagramIds: ['ch6-lr-circuit', 'ch6-cyclotron'],
  topics: [
    {
      id: 'ch6-induction-inductance',
      code: '6.1.1 – 6.1.6',
      title: "Faraday's Laws, Induced Electric Field, Self/Mutual Induction, LR Circuit & Magnetic Energy",
      basicUnderstanding:
        'Whenever a magnetic field changes through a wire loop, nature fights back by inducing a voltage (EMF) that opposes the change (Lenz\'s law)—which is really conservation of energy in disguise! Even in empty space without a wire, a changing magnetic field creates a swirling non-conservative electric field $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$. Coils resist sudden current changes via self-inductance $L$, storing energy $\\frac{1}{2}LI^2$ right inside the magnetic field itself.',
      realLifeExample:
        'Power transformers (mutual induction), electric generators (induction + energy transformation), and surge chokes in power supplies (LR inertia).',
      examDefinition:
        'Faraday\'s Law: The induced EMF in a circuit equals the negative time rate of change of magnetic flux linkage: $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$. Self-inductance ($L$) is the magnetic flux linkage per unit current ($N\\Phi_B = L I$).',
      physicalMeaning:
        'Pulling a conducting rod across a magnetic field at speed $v$ creates motional EMF $\\mathcal{E} = BLv$ and magnetic braking force $F = B^2 L^2 v / R$. The mechanical power you spend pulling ($Fv$) converts 100% into Joule heat ($I^2 R$)—induction is the energy-conversion bridge! In an LR circuit, inductor back-EMF prevents current from jumping instantly, giving exponential rise with inductive time constant $\\tau_L = L/R$.',
      diagramIds: ['ch6-lr-circuit'],
      formulas: [
        {
          id: 'f6-1',
          name: 'Faraday Law, Induced E-Field & Inductance of Solenoid/Toroid',
          latex: '\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}, \\qquad L_{\\text{sol}} = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}, \\qquad L_{\\text{tor}} = \\frac{\\mu_0 N^2 A}{2\\pi r}',
          symbols: [
            { symbol: 'n = N/l', meaning: 'Turns per unit length of solenoid', unit: 'm⁻¹' },
            { symbol: 'A', meaning: 'Cross-sectional area of core', unit: 'm²' },
            { symbol: 'L', meaning: 'Self-inductance', unit: 'H (Henry)' },
            { symbol: '\\mu_0', meaning: '4π × 10⁻⁷ T·m/A', unit: 'H/m' },
          ],
          calculates: 'Induced electric field around changing B-flux, or geometry-dependent inductance $L$.',
          whenToUse: 'Use $\\oint \\vec{E}\\cdot d\\vec{l} = -A\\frac{dB}{dt}$ inside solenoid ($r < R$) and $-(\\pi R^2)\\frac{dB}{dt}$ outside ($r > R$)!',
          questionCue: 'Check IOE 2076 Chaitra Q.14: "Long solenoid of radius $2\\text{ cm}$... find induced electric field at $r = 1\\text{ cm}$ and $r = 3\\text{ cm}$."',
        },
        {
          id: 'f6-2',
          name: 'LR Circuit Growth/Decay & Magnetic Energy Density',
          latex: 'i_{\\text{growth}}(t) = \\frac{\\mathcal{E}}{R}\\left(1 - e^{-Rt/L}\\right), \\quad i_{\\text{decay}}(t) = I_0 e^{-Rt/L}, \\quad U_B = \\frac{1}{2}LI^2, \\quad u_B = \\frac{B^2}{2\\mu_0}',
          symbols: [
            { symbol: '\\tau_L = L/R', meaning: 'Inductive time constant', unit: 's' },
            { symbol: 'u_B', meaning: 'Magnetic energy density (energy per unit volume)', unit: 'J/m³' },
          ],
          calculates: 'Current at time $t$, initial slope $(di/dt)_0 = \\mathcal{E}/L$, and magnetic energy density.',
          whenToUse: 'Use for RL transients and magnetic energy problems.',
          questionCue: 'At $t = 0$ on closing switch, $i = 0$ so ALL battery voltage drops across inductor: $\\left(\\frac{di}{dt}\\right)_{t=0} = \\frac{\\mathcal{E}}{L}$!',
        },
      ],
      ioeExample: {
        question: '(IOE 2083 Baishakh / 2082 Shrawan Q.14) A series circuit has $25\\,\\Omega$ resistance and $0.1\\text{ H}$ inductance. What will be initial rate of increase of current if the circuit contains a $12\\text{ V}$ steady source? What time is required for the current to attain $100\\text{ mA}$?',
        given: ['$R = 25\\,\\Omega$', '$L = 0.1\\text{ H}$', '$\\mathcal{E} = 12\\text{ V}$', '$i(t) = 100\\text{ mA} = 0.10\\text{ A}$'],
        toFind: '(i) Initial $\\left(\\frac{di}{dt}\\right)_0$, (ii) time $t$ for $i = 0.10\\text{ A}$',
        formulaUsed: '$\\mathcal{E} = iR + L\\frac{di}{dt}$ and $i(t) = I_0(1 - e^{-Rt/L})$ where $I_0 = \\mathcal{E}/R$',
        steps: [
          '(i) At $t = 0$, $i = 0 \\implies \\left(\\frac{di}{dt}\\right)_0 = \\frac{\\mathcal{E}}{L} = \\frac{12}{0.1} = 120\\text{ A/s}$.',
          'Steady-state current: $I_0 = \\frac{\\mathcal{E}}{R} = \\frac{12}{25} = 0.48\\text{ A}$.',
          'Substitute $i = 0.10\\text{ A}$: $0.10 = 0.48(1 - e^{-25t/0.1}) \\implies e^{-250t} = 1 - \\frac{0.10}{0.48} = 0.7917$.',
          'Take $\\ln$: $-250t = \\ln(0.7917) = -0.2336 \\implies t = \\frac{0.2336}{250} = 9.34\\times 10^{-4}\\text{ s} = 0.934\\text{ ms}$.',
        ],
        finalAnswer: '(i) $(di/dt)_0 = 120\\text{ A/s}$, (ii) $t = 0.934\\text{ ms}$',
      },
      examPoints: [
        'Both $u_E = \\frac{1}{2}\\varepsilon_0 E^2$ and $u_B = \\frac{B^2}{2\\mu_0}$ are quadratic in field strength and equal in free-space EM waves.',
      ],
    },
    {
      id: 'ch6-displacement-current',
      code: '6.1.7',
      title: "Modified Ampere's Law & Displacement Current",
      basicUnderstanding:
        'Ampere\'s original law said magnetic fields come only from moving charges (conduction current $I_c$). Maxwell spotted a paradox inside a charging capacitor: current flows up to the plates, stops at the air gap, yet a magnetic field still circles the gap! What bridges the gap? A changing electric field! Maxwell named $\\varepsilon_0 \\frac{d\\Phi_E}{dt}$ the "displacement current" $I_d$, restoring symmetry to electromagnetism.',
      realLifeExample:
        'Without displacement current, electromagnetic waves (radio, Wi-Fi, light) could never propagate through vacuum!',
      examDefinition:
        'Displacement current is the effective current in a region of time-varying electric flux, defined by $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$. Maxwell\'s modified Ampere-Maxwell law is $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 (I_c + I_d) = \\mu_0 I_c + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$.',
      physicalMeaning:
        'Between charging parallel plates of area $A$, electric field is $E = \\frac{q}{\\varepsilon_0 A}$, so $\\Phi_E = EA = q/\\varepsilon_0$. Differentiating gives $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt} = I_c$, ensuring current continuity across the capacitor gap.',
      formulas: [
        {
          id: 'f6-3',
          name: 'Displacement Current & Ampere-Maxwell Law',
          latex: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = \\varepsilon_0 A \\frac{dE}{dt}, \\qquad J_d = \\varepsilon_0 \\frac{dE}{dt}, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)',
          symbols: [
            { symbol: 'I_d', meaning: 'Displacement current', unit: 'A' },
            { symbol: 'J_d', meaning: 'Displacement current density', unit: 'A/m²' },
            { symbol: 'dE/dt', meaning: 'Time rate of change of electric field', unit: 'V/(m·s)' },
          ],
          calculates: 'Displacement current, current density, or induced $B$ inside a charging capacitor ($B = \\frac{1}{2}\\mu_0 J_d r$ for $r < R$).',
          whenToUse: 'Use for parallel plate capacitors being charged/discharged.',
          questionCue: 'Keywords: "displacement current", "rate of electric field change", "circular capacitor plates".',
        },
      ],
      simpleExample: {
        question: '(IOE 2081 Baishakh Q.14) Calculate displacement current between capacitor plates of area $1.5\\times 10^{-2}\\text{ m}^2$ when rate of electric field change is $1.5\\times 10^{12}\\text{ V m}^{-1}\\text{s}^{-1}$. Also calculate displacement current density.',
        given: ['$A = 1.5\\times 10^{-2}\\text{ m}^2$', '$\\frac{dE}{dt} = 1.5\\times 10^{12}\\text{ V/(m}\\cdot\\text{s)}$', '$\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$'],
        toFind: '$J_d$ and $I_d$',
        formulaUsed: '$J_d = \\varepsilon_0\\frac{dE}{dt}$ and $I_d = J_d A$',
        steps: [
          '$J_d = (8.854\\times 10^{-12})(1.5\\times 10^{12}) = 13.28\\text{ A/m}^2$',
          '$I_d = J_d A = 13.28 \\times 1.5\\times 10^{-2} = 0.199\\text{ A} \\approx 0.20\\text{ A}$',
        ],
        finalAnswer: '$I_d = 0.20\\text{ A}$, $J_d = 13.28\\text{ A/m}^2$',
      },
      examPoints: [
        'Displacement current involves NO actual flow of charges in vacuum—only a time-varying electric field.',
      ],
    },
    {
      id: 'ch6-eddy-cyclotron',
      code: '6.2.1 – 6.2.3',
      title: 'Eddy Currents (Induction Cooker, Guitar, Metal Detector, Braking) & Cyclotron / Synchrotron',
      basicUnderstanding:
        'Move a solid metal sheet through a magnetic field and swirling loops of current—called Eddy currents—whirl inside the metal like water eddies behind a boat oar. By Lenz\'s law, they oppose motion (smooth frictionless braking in bullet trains) and heat metal rapidly (induction cookers). Meanwhile, a Cyclotron uses magnetic fields to spiral ions in circles while an AC gap kicks their speed higher every half-turn; at relativistic speeds, a Synchrotron ramps up the frequency/field synchronously.',
      realLifeExample:
        'Kitchen induction stoves heat only ferromagnetic pans (keeping the glass top cool), electric guitars sense vibrating steel strings magnetically, airport walk-through metal detectors, and high-speed train eddy-current brakes.',
      examDefinition:
        'Eddy currents (Foucault currents) are closed loops of induced electric currents circulating within bulk metallic conductors subjected to a changing magnetic flux. A cyclotron is a particle accelerator using perpendicular static magnetic field $\\vec{B}$ and high-frequency alternating electric field between two hollow D-shaped electrodes to accelerate heavy ions.',
      physicalMeaning:
        'In a Cyclotron, magnetic Lorentz force $qvB = \\frac{mv^2}{r}$ bends ions into circles of radius $r = \\frac{mv}{qB}$ with angular frequency $\\omega_c = \\frac{qB}{m}$, completely independent of speed or radius! As long as speed is non-relativistic ($m \\approx \\text{const}$), the oscillator stays in sync until ions exit at $R$ with $K_{\\max} = \\frac{q^2 B^2 R^2}{2m}$. At relativistic energies ($m = \\gamma m_0$), $\\omega_c$ drops; a Synchrotron overcomes this by synchronizing both $B(t)$ and RF frequency along a fixed-radius ring.',
      diagramIds: ['ch6-cyclotron'],
      formulas: [
        {
          id: 'f6-4',
          name: 'Cyclotron Frequency & Maximum Kinetic Energy',
          latex: 'f_c = \\frac{qB}{2\\pi m}, \\qquad v_{\\max} = \\frac{qBR}{m} = 2\\pi R f_c, \\qquad K_{\\max} = \\frac{1}{2}mv_{\\max}^2 = \\frac{q^2 B^2 R^2}{2m}',
          symbols: [
            { symbol: 'f_c', meaning: 'Cyclotron resonance frequency (= applied RF frequency)', unit: 'Hz' },
            { symbol: 'R', meaning: 'Maximum exit radius of Dees', unit: 'm' },
            { symbol: 'K_{\\max}', meaning: 'Maximum kinetic energy of emerging ions', unit: 'J (divide by e for eV)' },
          ],
          calculates: 'Required magnetic field $B$ for given RF $f_c$, exit velocity $v_{\\max}$, and $K_{\\max}$.',
          whenToUse: 'Use for proton/deuteron/alpha cyclotron problems.',
          questionCue: 'Notice: $K_{\\max}$ depends ONLY on $q, B, R, m$—it is INDEPENDENT of the accelerating dee voltage $V_0$ (lower $V_0$ simply takes more spiral turns to reach $R$)!',
        },
      ],
      ioeExample: {
        question: '(IOE 2082 Baishakh Q.13) Deuterons in a cyclotron describe a circle of radius $0.3\\text{ m}$ just before emerging from dees. The frequency of applied EMF is $10\\text{ MHz}$. Find the magnetic flux density $B$ and velocity of deuterons emerging ($m_d = 3.32\\times 10^{-27}\\text{ kg}$, $q = 1.6\\times 10^{-19}\\text{ C}$).',
        given: ['$R = 0.3\\text{ m}$', '$f = 10\\text{ MHz} = 10^7\\text{ Hz}$', '$m = 3.32\\times 10^{-27}\\text{ kg}$', '$q = 1.6\\times 10^{-19}\\text{ C}$'],
        toFind: 'Magnetic flux density $B$ and exit velocity $v$',
        formulaUsed: '$B = \\frac{2\\pi m f}{q}$ and $v = 2\\pi R f$',
        steps: [
          '$B = \\frac{2\\pi (3.32\\times 10^{-27})(10^7)}{1.6\\times 10^{-19}} = 1.304\\text{ T}$',
          '$v = 2\\pi R f = 2\\pi (0.3)(10^7) = 1.885\\times 10^7\\text{ m/s}$',
        ],
        finalAnswer: '$B = 1.30\\text{ T}$, $v = 1.885 \\times 10^7\\text{ m/s}$',
      },
      examPoints: [
        'Four Eddy Current Applications (prescribed in ENSH 102): (1) Induction Cooker — high-frequency coil induces eddy currents in ferromagnetic pan base ($I^2R$ Joule heat); (2) Electric Guitar — magnetized pickups induce AC signals as steel strings vibrate (Faraday + eddy-damped sensing); (3) Metal Detector — pulsed primary coil induces eddy currents in buried metal, whose secondary field triggers the receiver coil; (4) Eddy Current Braking — magnets near spinning metal disc/rail generate opposing drag without mechanical pad wear.',
        'Cyclotron Limitation: Fails for electrons (tiny mass turns relativistic quickly) and very high-energy protons ($m = \\gamma m_0$ breaks resonance); overcome by Synchrocyclotron (modulates $f$) or Synchrotron (varies $B$ and $f$ synchronously around fixed ring).',
      ],
    },
  ],
  derivations: [
    {
      id: 'd6-lr-circuit',
      title: 'Growth and Decay of Current in Series LR Circuit & Inductive Time Constant',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2078 Bhadra, 2075 Chaitra, 2070 Chaitra, 2067 Ashwin',
      goal: 'Derive $i(t) = I_0(1 - e^{-Rt/L})$ for growth and $i(t) = I_0 e^{-Rt/L}$ for decay, and define time constant $\\tau_L = L/R$.',
      diagramId: 'ch6-lr-circuit',
      basicPrinciple: 'Kirchhoff\'s Loop Law: $\\mathcal{E} - iR - L\\frac{di}{dt} = 0$.',
      assumptions: ['Ideal constant DC source $\\mathcal{E}$ and constant $L, R$.'],
      steps: [
        {
          explanation: 'Growth: With battery $\\mathcal{E}$ connected at $t = 0$ ($i(0) = 0$), KVL gives $L\\frac{di}{dt} = \\mathcal{E} - iR$. Let $I_0 = \\mathcal{E}/R$:',
          math: '\\frac{di}{I_0 - i} = \\frac{R}{L}\\,dt',
        },
        {
          explanation: 'Integrate from $0$ to $i$ and $0$ to $t$:',
          math: '-\\ln\\left(\\frac{I_0 - i}{I_0}\\right) = \\frac{R}{L}t \\implies i(t) = I_0\\left(1 - e^{-Rt/L}\\right)',
        },
        {
          explanation: 'Decay: Disconnect battery and short the $LR$ loop ($\\mathcal{E} = 0$) starting from $i(0) = I_0$:',
          math: 'L\\frac{di}{dt} + iR = 0 \\implies \\frac{di}{i} = -\\frac{R}{L}\\,dt \\implies i(t) = I_0 e^{-Rt/L}',
        },
        {
          explanation: 'At $t = \\tau_L = L/R$ (inductive time constant), growth current reaches $1 - e^{-1} = 63.2\\%$ of $I_0$, and decay current drops to $e^{-1} = 36.8\\%$ of $I_0$.',
          math: '\\tau_L = \\frac{L}{R}',
        },
      ],
      finalEquation: 'i_{\\text{growth}} = I_0(1 - e^{-t/\\tau_L}), \\quad i_{\\text{decay}} = I_0 e^{-t/\\tau_L}, \\quad \\tau_L = \\frac{L}{R}',
    },
    {
      id: 'd6-solenoid-energy',
      title: 'Self-Inductance of Solenoid & Magnetic Energy Density',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2083 Baishakh, 2080 Baishakh, 2078 Kartik, 2075 Ashwin',
      goal: 'Derive $L = \\mu_0 n^2 A l$ for a long solenoid and prove magnetic energy density $u_B = \\frac{B^2}{2\\mu_0}$.',
      basicPrinciple: 'Uniform interior field $B = \\mu_0 n I$, flux linkage $N\\Phi_B = LI$, and magnetic work $dU = L i\\,di$.',
      assumptions: ['Long solenoid ($l \\gg r$) with negligible fringing field.'],
      steps: [
        {
          explanation: 'Magnetic field inside a long solenoid with $n = N/l$ turns per meter carrying current $I$ is $B = \\mu_0 n I$. Total flux linkage through $N = nl$ turns of area $A$ is:',
          math: 'N\\Phi_B = (nl)(BA) = (nl)(\\mu_0 n I A) = \\mu_0 n^2 A l I',
        },
        {
          explanation: 'Comparing with $N\\Phi_B = L I$ proves $L$ depends purely on geometry ($A, l, n$) and permeability $\\mu_0$:',
          math: 'L = \\mu_0 n^2 A l',
        },
        {
          explanation: 'Work done against back-EMF $\\mathcal{E} = L\\frac{di}{dt}$ to build current from $0$ to $I$ is stored magnetic energy $U_B$:',
          math: 'U_B = \\int_0^I L i\\,di = \\frac{1}{2}LI^2',
        },
        {
          explanation: 'Substitute $L = \\mu_0 n^2 A l$ and $I = \\frac{B}{\\mu_0 n}$, then divide by solenoid volume $V = Al$:',
          math: 'U_B = \\frac{1}{2}(\\mu_0 n^2 A l)\\left(\\frac{B}{\\mu_0 n}\\right)^2 = \\frac{B^2}{2\\mu_0}(Al) \\implies u_B = \\frac{U_B}{Al} = \\frac{B^2}{2\\mu_0}',
        },
      ],
      finalEquation: 'L = \\mu_0 n^2 A l, \\qquad u_B = \\frac{B^2}{2\\mu_0}',
    },
  ],
  numericals: [
    {
      id: 'n6-1',
      title: 'Induced Electric Field Inside & Outside a Solenoid (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2076 Chaitra Q.14',
      question: 'A long solenoid of radius $2\\text{ cm}$ has $1\\times 10^3\\text{ turns/m}$ and carries a sinusoidally varying current $I = 5\\sin(100\\pi t)\\text{ A}$. Determine the magnitude of induced electric field at radius $r = 1\\text{ cm}$ and $r = 3\\text{ cm}$ from its central axis (find peak magnitude).',
      whatQuestionAsks: 'Find peak induced electric field $E$ inside ($r = 1\\text{ cm} < R$) and outside ($r = 3\\text{ cm} > R$) the solenoid.',
      givenValues: [
        { label: 'Solenoid radius $R$', original: '2 cm', siValue: '0.02 m' },
        { label: 'Turns/m $n$', original: '10³ m⁻¹', siValue: '1000 m⁻¹' },
        { label: 'Current $I(t)$', original: '5 sin(100πt) A', siValue: '$(dI/dt)_{\\max} = 500\\pi\\text{ A/s}$' },
      ],
      siConversionNote: 'Convert radii cm $\\to$ m ($0.02\\text{ m}, 0.01\\text{ m}, 0.03\\text{ m}$).',
      toCalculate: 'Peak induced electric field $E$ at $r = 1\\text{ cm}$ and $r = 3\\text{ cm}$.',
      selectedFormula: '$E(2\\pi r) = \\frac{d\\Phi_B}{dt}$, where $B = \\mu_0 n I$',
      whyThisFormula: 'Inside ($r < R$), enclosed flux area is $\\pi r^2$; outside ($r > R$), magnetic field exists only inside the solenoid core, so enclosed flux area caps at $\\pi R^2$!',
      steps: [
        { description: 'Calculate peak $\\frac{dB}{dt}$:', math: '\\left(\\frac{dB}{dt}\\right)_{\\max} = \\mu_0 n \\left(\\frac{dI}{dt}\\right)_{\\max} = (4\\pi\\times 10^{-7})(10^3)(500\\pi) = 1.974\\text{ T/s}' },
        { description: 'At $r = 0.01\\text{ m}$ (inside, $r < R$): $E = \\frac{r}{2}\\frac{dB}{dt}$:', math: 'E_1 = \\frac{0.01}{2}(1.974) = 9.87 \\times 10^{-3}\\text{ V/m}' },
        { description: 'At $r = 0.03\\text{ m}$ (outside, $r > R$): $E = \\frac{R^2}{2r}\\frac{dB}{dt}$:', math: 'E_2 = \\frac{(0.02)^2}{2(0.03)}(1.974) = 1.316 \\times 10^{-2}\\text{ V/m}' },
      ],
      finalAnswer: 'Peak $E(1\\text{ cm}) = 9.87\\text{ mV/m}$, Peak $E(3\\text{ cm}) = 13.16\\text{ mV/m}$ (instantaneous values vary as $\\cos(100\\pi t)$)',
      commonMistakes: ['Using $\\pi r^2$ instead of $\\pi R^2$ for the outside point $r = 3\\text{ cm}$! Outside the solenoid, $B = 0$, so flux only exists inside $R = 2\\text{ cm}$.'],
      patternRecognition: 'Induced $E$ around a solenoid grows linearly ($\\propto r$) inside and falls as $1/r$ outside—exact mirror of $B$ inside/outside a thick wire!',
    },
  ],
  theoryQuestions: [
    {
      id: 't6-1',
      category: 'Difference Between',
      marks: 4,
      question: 'Compare Cyclotron and Synchrotron.',
      answer: ['Key structural and operational differences:'],
      comparisonTable: {
        leftHeader: 'Cyclotron',
        rightHeader: 'Synchrotron',
        rows: [
          ['Uses constant static magnetic field $B$ and fixed RF frequency $f$.', 'Varies both magnetic field $B(t)$ and RF frequency $f(t)$ synchronously.'],
          ['Particles spiral outward in a growing circle from $r=0$ to $R$.', 'Particles travel in a fixed-radius ring vacuum tube.'],
          ['Limited to non-relativistic speeds (relativistic mass increase breaks resonance).', 'Accelerates particles (including electrons & TeV protons) to ultra-relativistic speeds.'],
        ],
      },
    },
  ],
};
