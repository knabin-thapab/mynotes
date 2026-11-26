import { ChapterData } from '../../types/textbook';

export const ch7EmWaves: ChapterData = {
  id: 7,
  slug: 'electromagnetic-waves',
  numberLabel: 'Chapter 7',
  title: 'Electromagnetic Waves',
  hours: 6,
  priorityNote: 'Guaranteed Exam Question (10 Marks Typical: Maxwell Conversion + Poynting / Radiation Pressure Numerical)',
  overview:
    'Maxwell\'s equations (integral & differential forms, Gauss/Stokes conversion, media forms), EM wave equations in free space, non-conducting and conducting media, plane wave solutions, wave speed & E/B ratio, continuity equation, Poynting vector, intensity, and radiation pressure.',
  syllabusTopics: [
    'Maxwell\'s equations: Integral & Differential forms',
    'Conversion between integral and differential forms',
    'Maxwell\'s equations in free space, dielectric & conducting media',
    'Wave equations in non-conducting, conducting media & free space',
    'Plane wave solutions, amplitude, speed & ratio E/B',
    'Continuity equation',
    'Energy transfer, Poynting vector & Radiation pressure',
  ],
  diagramIds: ['ch7-em-wave'],
  topics: [
    {
      id: 'ch7-maxwell-equations',
      code: '7.1.1 – 7.1.3',
      title: "Maxwell's Equations (Integral, Differential, Conversions & Media)",
      basicUnderstanding:
        'James Clerk Maxwell took four separate laws of electricity and magnetism, added his displacement current term, and unified them into four sleek equations. The integral forms look at big loops and closed boxes; the differential forms zoom into every single point in space using Divergence ($\nabla\cdot$) and Curl ($\nabla\times$).',
      realLifeExample:
        'Every antenna, Wi-Fi router, 5G tower, and optical fiber is engineered directly by solving Maxwell\'s equations.',
      examDefinition:
        'Maxwell\'s equations are four coupled partial differential (or integral) equations governing all macroscopic electric and magnetic fields: (1) Gauss\'s Law for Electricity, (2) Gauss\'s Law for Magnetism (no magnetic monopoles), (3) Faraday\'s Law of Induction, and (4) Ampere–Maxwell Circuital Law.',
      physicalMeaning:
        'Equations (1) and (2) state that electric fields diverge from charges ($\\rho/\\varepsilon_0$) whereas magnetic field lines always form closed loops ($\\nabla\\cdot\\vec{B}=0$). Equations (3) and (4) reveal dynamic coupling: a changing $\\vec{B}$ creates a curling $\\vec{E}$, and a changing $\\vec{E}$ creates a curling $\\vec{B}$—allowing self-sustaining waves to leap across empty space.',
      formulas: [
        {
          id: 'f7-1',
          name: "Maxwell's Four Equations (Integral & Differential Forms)",
          latex: '\\begin{aligned} \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q}{\\varepsilon_0} &\\iff \\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0} \\\\ \\oint \\vec{B}\\cdot d\\vec{A} = 0 &\\iff \\nabla\\cdot\\vec{B} = 0 \\\\ \\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt} &\\iff \\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t} \\\\ \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt} &\\iff \\nabla\\times\\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t} \\end{aligned}',
          symbols: [
            { symbol: '\\rho', meaning: 'Free volume charge density', unit: 'C/m³' },
            { symbol: '\\vec{J}', meaning: 'Conduction current density (σE)', unit: 'A/m²' },
            { symbol: '\\nabla\\cdot', meaning: 'Divergence operator', unit: 'm⁻¹' },
            { symbol: '\\nabla\\times', meaning: 'Curl operator', unit: 'm⁻¹' },
          ],
          calculates: 'Complete electromagnetic field behavior in vacuum or matter (in linear isotropic media replace $\\varepsilon_0 \\to \\varepsilon, \\mu_0 \\to \\mu$, and $\\vec{J} = \\sigma\\vec{E}$ in conductors).',
          whenToUse: 'Use in every Chapter 7 derivation (converting forms, wave equation, continuity equation).',
          questionCue: 'Keywords: "Maxwell equations in integral/differential form", "convert", "free space", "non-conducting", "conducting medium".',
        },
      ],
      examPoints: [
        'Free space: $\\rho = 0, \\vec{J} = 0, \\varepsilon = \\varepsilon_0, \\mu = \\mu_0$.',
        'Non-conducting dielectric medium: $\\rho = 0, \\vec{J} = 0$, $\\varepsilon = k\\varepsilon_0, \\mu = \\mu_r\\mu_0$.',
        'Conducting medium: $\\rho = 0$ (relaxed quickly), $\\vec{J} = \\sigma\\vec{E} \\neq 0$, giving damped wave equation with skin depth attenuation!',
      ],
    },
    {
      id: 'ch7-wave-poynting',
      code: '7.2.1 – 7.2.4',
      title: 'EM Wave Equations, Plane Waves, Continuity, Poynting Vector & Radiation Pressure',
      basicUnderstanding:
        'Combine Faraday\'s and Ampere-Maxwell\'s curl equations in vacuum, and out pops the classical wave equation with speed $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times 10^8\\text{ m/s}$—proving light IS an electromagnetic wave! Moreover, sunlight actually carries energy (Poynting vector $\\vec{S}$) AND gentle physical push (radiation pressure) that steers solar sails in space.',
      realLifeExample:
        'Sunlight warming Earth delivers $\\sim 1400\\text{ W/m}^2$ above the atmosphere and exerts tiny radiation pressure that pushes comet tails away from the Sun.',
      examDefinition:
        'The Poynting vector $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$ represents the instantaneous electromagnetic power crossing per unit area perpendicular to wave propagation. Continuity equation $\\nabla\\cdot\\vec{J} + \\frac{\\partial\\rho}{\\partial t} = 0$ expresses local conservation of electric charge.',
      physicalMeaning:
        'Because $\\vec{E} \\perp \\vec{B}$ and both are perpendicular to propagation direction $\\hat{k}$, the cross product $\\vec{E}\\times\\vec{B}$ always points along wave velocity $\\vec{c}$. Average intensity is $I = S_{\\text{avg}} = \\frac{E_0 B_0}{2\\mu_0} = \\frac{E_0^2}{2\\mu_0 c} = \\frac{E_{\\text{rms}}^2}{\\mu_0 c}$, and momentum transfer exerts radiation pressure $P_{\\text{rad}} = I/c$ on a perfect absorber ($2I/c$ on a mirror).',
      diagramIds: ['ch7-em-wave'],
      formulas: [
        {
          id: 'f7-2',
          name: 'Wave Speed, Field Ratio & Continuity Equation',
          latex: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\quad v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{c}{n}, \\quad \\frac{E_0}{B_0} = \\frac{E}{B} = c, \\quad \\nabla\\cdot\\vec{J} + \\frac{\\partial\\rho}{\\partial t} = 0',
          symbols: [
            { symbol: 'c', meaning: 'Speed of EM wave in vacuum (3.00 × 10⁸ m/s)', unit: 'm/s' },
            { symbol: 'v', meaning: 'Speed in dielectric medium', unit: 'm/s' },
            { symbol: 'E_0, B_0', meaning: 'Peak electric and magnetic field amplitudes', unit: 'V/m, T' },
          ],
          calculates: 'Wave speed in media and magnetic amplitude from electric amplitude.',
          whenToUse: 'Use whenever converting between $E_0$ and $B_0$ or proving $v < c$ in dielectrics.',
          questionCue: 'Remember $E_0 = c B_0$, NOT $B_0 = c E_0$! Numerically $E_0$ is huge ($\sim 10^3\\text{ V/m}$) and $B_0$ is tiny ($\sim 10^{-6}\\text{ T}$).',
        },
        {
          id: 'f7-3',
          name: 'Poynting Vector, Intensity & Radiation Pressure',
          latex: '\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}), \\quad I = S_{\\text{avg}} = \\frac{E_0^2}{2\\mu_0 c} = \\frac{c B_0^2}{2\\mu_0}, \\quad P_{\\text{abs}} = \\frac{I}{c}, \\quad P_{\\text{ref}} = \\frac{2I}{c}, \\quad F = P_{\\text{rad}} A',
          symbols: [
            { symbol: 'I = S_{\\text{avg}}', meaning: 'Average wave intensity (power per unit area = Power / 4πr² for isotropic point source)', unit: 'W/m²' },
            { symbol: 'P_{\\text{abs}}', meaning: 'Radiation pressure on perfect absorber', unit: 'N/m² (Pa)' },
            { symbol: 'F', meaning: 'Force on surface of area A', unit: 'N' },
          ],
          calculates: 'Peak fields $E_0, B_0$ from intensity $I$ (or source power $P$), radiation pressure, and radiation force.',
          whenToUse: 'Guaranteed numerical pattern in almost every IOE exam paper (Q.15)!',
          questionCue: 'Keywords: "sun delivers", "isotropic point source", "radiation pressure", "force on roof", "maximum E and B".',
        },
      ],
      ioeExample: {
        question: '(IOE 2082 Shrawan Q.15 / 2075 Ashwin Q.15) The sun delivers about $10^3\\text{ W/m}^2$ of energy to the Earth\'s surface through electromagnetic radiation. Calculate (i) total power incident on a roof of dimensions $8\\text{ m}\\times 20\\text{ m}$, (ii) radiation pressure, and (iii) force exerted on the roof, assuming roof is a perfect absorber ($c = 3\\times 10^8\\text{ m/s}$).',
        given: ['$I = 10^3\\text{ W/m}^2$', 'Area $A = 8\\times 20 = 160\\text{ m}^2$', '$c = 3\\times 10^8\\text{ m/s}$'],
        toFind: '(i) Total Power $P$, (ii) Radiation pressure $P_{\\text{rad}}$, (iii) Force $F$',
        formulaUsed: '$P = I \\cdot A$, $P_{\\text{rad}} = \\frac{I}{c}$, $F = P_{\\text{rad}} \\cdot A$',
        steps: [
          '(i) Total incident power: $P = I \\times A = 10^3 \\times 160 = 1.6 \\times 10^5\\text{ W}$ ($160\\text{ kW}$).',
          '(ii) Radiation pressure (perfect absorber): $P_{\\text{rad}} = \\frac{I}{c} = \\frac{10^3}{3\\times 10^8} = 3.33 \\times 10^{-6}\\text{ N/m}^2$.',
          '(iii) Total force on roof: $F = P_{\\text{rad}} \\times A = (3.33\\times 10^{-6}) \\times 160 = 5.33 \\times 10^{-4}\\text{ N}$.',
        ],
        finalAnswer: '(i) $P = 1.6\\times 10^5\\text{ W}$, (ii) $P_{\\text{rad}} = 3.33\\times 10^{-6}\\text{ Pa}$, (iii) $F = 5.33\\times 10^{-4}\\text{ N}$',
      },
      examPoints: [
        'For an isotropic point source of power $P_{\\text{src}}$ at distance $r$, intensity is $I = \\frac{P_{\\text{src}}}{4\\pi r^2}$ (inverse square law!).',
        'If surface is a perfect reflector instead of absorber, double the pressure and force: $P_{\\text{rad}} = 2I/c$.',
      ],
    },
  ],
  derivations: [
    {
      id: 'd7-integral-to-diff',
      title: "Conversion of Maxwell's Equations: Integral Form to Differential Form",
      marks: 5,
      examFrequencyNote: 'TOP IOE DERIVATION: 2083 Baishakh, 2082 Baishakh, 2080 Baishakh, 2076 Ashwin, 2072 Kartik',
      goal: 'Convert all 4 Maxwell equations between integral and differential forms using Gauss Divergence and Stokes Curl theorems.',
      basicPrinciple: 'Gauss Divergence Theorem: $\\oint_S \\vec{F}\\cdot d\\vec{A} = \\int_V (\\nabla\\cdot\\vec{F})\\,dV$; Stokes Theorem: $\\oint_C \\vec{F}\\cdot d\\vec{l} = \\int_S (\\nabla\\times\\vec{F})\\cdot d\\vec{A}$.',
      assumptions: ['Fields $\\vec{E}, \\vec{B}$ and their spatial derivatives are continuous across volume $V$ and surface $S$.'],
      steps: [
        {
          explanation: 'Equation 1 (Gauss Electricity): Write $q = \\int_V \\rho\\,dV$ and apply Divergence Theorem to LHS:',
          math: '\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{q}{\\varepsilon_0} \\implies \\int_V (\\nabla\\cdot\\vec{E})\\,dV = \\int_V \\frac{\\rho}{\\varepsilon_0}\\,dV \\implies \\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}',
        },
        {
          explanation: 'Equation 2 (Gauss Magnetism): Apply Divergence Theorem to $\\oint_S \\vec{B}\\cdot d\\vec{A} = 0$:',
          math: '\\int_V (\\nabla\\cdot\\vec{B})\\,dV = 0 \\implies \\nabla\\cdot\\vec{B} = 0',
        },
        {
          explanation: 'Equation 3 (Faraday): Write $\\Phi_B = \\int_S \\vec{B}\\cdot d\\vec{A}$ and apply Stokes Theorem to LHS:',
          math: '\\int_S (\\nabla\\times\\vec{E})\\cdot d\\vec{A} = -\\int_S \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{A} \\implies \\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}',
        },
        {
          explanation: 'Equation 4 (Ampere-Maxwell): Write $I = \\int_S \\vec{J}\\cdot d\\vec{A}$, $\\Phi_E = \\int_S \\vec{E}\\cdot d\\vec{A}$, and apply Stokes Theorem:',
          math: '\\int_S (\\nabla\\times\\vec{B})\\cdot d\\vec{A} = \\int_S \\left(\\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}\\right)\\cdot d\\vec{A} \\implies \\nabla\\times\\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}',
        },
      ],
      finalEquation: '\\nabla\\cdot\\vec{E}=\\frac{\\rho}{\\varepsilon_0},\\; \\nabla\\cdot\\vec{B}=0,\\; \\nabla\\times\\vec{E}=-\\frac{\\partial\\vec{B}}{\\partial t},\\; \\nabla\\times\\vec{B}=\\mu_0\\vec{J}+\\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}',
    },
    {
      id: 'd7-wave-equation',
      title: 'EM Wave Equation in Dielectric / Free Space & Speed of Light',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2074 Ashwin, 2071 Shawan, 2070 Chaitra',
      goal: 'Derive $\\nabla^2\\vec{E} = \\mu\\varepsilon\\frac{\\partial^2\\vec{E}}{\\partial t^2}$ and prove $v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} < c$.',
      diagramId: 'ch7-em-wave',
      basicPrinciple: 'Vector identity $\\nabla\\times(\\nabla\\times\\vec{A}) = \\nabla(\\nabla\\cdot\\vec{A}) - \\nabla^2\\vec{A}$ applied to source-free Maxwell equations.',
      assumptions: ['Homogeneous, isotropic, charge-free ($\\rho = 0$) and non-conducting ($\\vec{J} = 0$) medium.'],
      steps: [
        {
          explanation: 'In source-free dielectric medium ($\\rho=0, \\vec{J}=0$), Maxwell equations are $\\nabla\\cdot\\vec{E}=0$, $\\nabla\\cdot\\vec{B}=0$, $\\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$, and $\\nabla\\times\\vec{B} = \\mu\\varepsilon\\frac{\\partial\\vec{E}}{\\partial t}$.',
        },
        {
          explanation: 'Take the curl of Faraday\'s law:',
          math: '\\nabla\\times(\\nabla\\times\\vec{E}) = -\\frac{\\partial}{\\partial t}(\\nabla\\times\\vec{B}) = -\\mu\\varepsilon\\frac{\\partial^2\\vec{E}}{\\partial t^2}',
        },
        {
          explanation: 'Use $\\nabla\\times(\\nabla\\times\\vec{E}) = \\nabla(\\nabla\\cdot\\vec{E}) - \\nabla^2\\vec{E}$ and substitute $\\nabla\\cdot\\vec{E} = 0$:',
          math: '-\\nabla^2\\vec{E} = -\\mu\\varepsilon\\frac{\\partial^2\\vec{E}}{\\partial t^2} \\implies \\nabla^2\\vec{E} = \\mu\\varepsilon\\frac{\\partial^2\\vec{E}}{\\partial t^2}',
        },
        {
          explanation: 'Similarly, taking curl of $\\nabla\\times\\vec{B}$ gives $\\nabla^2\\vec{B} = \\mu\\varepsilon\\frac{\\partial^2\\vec{B}}{\\partial t^2}$. Comparing with standard 3D wave equation $\\nabla^2\\psi = \\frac{1}{v^2}\\frac{\\partial^2\\psi}{\\partial t^2}$:',
          math: 'v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{1}{\\sqrt{\\mu_r\\mu_0\\varepsilon_r\\varepsilon_0}} = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}} < c \\quad (\\text{since } \\mu_r\\varepsilon_r > 1)',
        },
      ],
      finalEquation: '\\nabla^2\\vec{E} = \\mu\\varepsilon\\frac{\\partial^2\\vec{E}}{\\partial t^2}, \\qquad v = \\frac{1}{\\sqrt{\\mu\\varepsilon}}',
    },
    {
      id: 'd7-poynting-theorem',
      title: 'Poynting Vector & Electromagnetic Energy Intensity Relation',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2081 Bhadra, 2080 Bhadra, 2076 Chaitra, 2075 Chaitra, 2073 Shrawan',
      goal: 'Prove $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$ and show average intensity $I \\propto E_{\\text{rms}}^2$.',
      basicPrinciple: 'Vector identity $\\nabla\\cdot(\\vec{E}\\times\\vec{B}) = \\vec{B}\\cdot(\\nabla\\times\\vec{E}) - \\vec{E}\\cdot(\\nabla\\times\\vec{B})$.',
      assumptions: ['Free space or linear medium where $u = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{B^2}{2\\mu_0}$.'],
      steps: [
        {
          explanation: 'Start with $\\nabla\\cdot(\\vec{E}\\times\\vec{B})$ and substitute Faraday\'s and Ampere-Maxwell\'s equations:',
          math: '\\nabla\\cdot(\\vec{E}\\times\\vec{B}) = \\vec{B}\\cdot\\left(-\\frac{\\partial\\vec{B}}{\\partial t}\\right) - \\vec{E}\\cdot\\left(\\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}\\right)',
        },
        {
          explanation: 'Divide by $\\mu_0$ and rewrite $\\vec{E}\\cdot\\frac{\\partial\\vec{E}}{\\partial t} = \\frac{1}{2}\\frac{\\partial E^2}{\\partial t}$:',
          math: '-\\nabla\\cdot\\left(\\frac{\\vec{E}\\times\\vec{B}}{\\mu_0}\\right) = \\vec{E}\\cdot\\vec{J} + \\frac{\\partial}{\\partial t}\\left(\\frac{1}{2}\\varepsilon_0 E^2 + \\frac{B^2}{2\\mu_0}\\right)',
        },
        {
          explanation: 'Integrating over volume $V$ shows that the outward energy flux equals decrease of stored EM energy minus Joule heating. Thus Poynting vector is $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$.',
        },
        {
          explanation: 'For a plane wave ($E \\perp B$ and $B = E/c$), magnitude $S = \\frac{EB}{\\mu_0} = \\frac{E^2}{\\mu_0 c}$. Averaging over one cycle ($\\langle\\sin^2(kx-\\omega t)\\rangle = 1/2$):',
          math: 'I = S_{\\text{avg}} = \\frac{E_0^2}{2\\mu_0 c} = \\frac{E_{\\text{rms}}^2}{\\mu_0 c} \\propto E_{\\text{rms}}^2',
        },
      ],
      finalEquation: '\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}), \\qquad I = \\frac{E_{\\text{rms}}^2}{\\mu_0 c}',
    },
  ],
  numericals: [
    {
      id: 'n7-1',
      title: 'Peak E and B Fields from Solar / Point Source Intensity (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2081 Baishakh Q.15 / 2078 Kartik Q.15',
      question: 'Sunlight just outside Earth\'s atmosphere has intensity $1.4\\text{ kW/m}^2$. Calculate the maximum electric and magnetic fields for the sunlight, assuming it to be a plane wave ($\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$, $c = 3\\times 10^8\\text{ m/s}$).',
      whatQuestionAsks: 'Find peak amplitudes $E_0$ and $B_0$ from average wave intensity $I$.',
      givenValues: [
        { label: 'Intensity $I$', original: '1.4 kW/m²', siValue: '1400 W/m²' },
        { label: '$\\mu_0$', original: '4π × 10⁻⁷ H/m', siValue: '1.2566 × 10⁻⁶ H/m' },
        { label: '$c$', original: '3 × 10⁸ m/s', siValue: '3 × 10⁸ m/s' },
      ],
      siConversionNote: 'Convert kW/m² to W/m² ($\\times 10^3$).',
      toCalculate: 'Peak $E_0$ (V/m) and peak $B_0$ (T).',
      selectedFormula: '$I = \\frac{E_0^2}{2\\mu_0 c}$ and $B_0 = \\frac{E_0}{c}$',
      whyThisFormula: 'Links average energy flux directly to wave amplitudes in free space.',
      steps: [
        { description: 'Solve for $E_0$:', math: 'E_0 = \\sqrt{2\\mu_0 c I} = \\sqrt{2(4\\pi\\times 10^{-7})(3\\times 10^8)(1400)} = \\sqrt{1.0556\\times 10^6} = 1027.4\\text{ V/m}' },
        { description: 'Find $B_0 = E_0 / c$:', math: 'B_0 = \\frac{1027.4}{3\\times 10^8} = 3.42 \\times 10^{-6}\\text{ T} = 3.42\\,\\mu\\text{T}' },
      ],
      finalAnswer: '$E_0 = 1027\\text{ V/m}$ ($1.03\\text{ kV/m}$), $B_0 = 3.42\\,\\mu\\text{T}$',
      commonMistakes: ['Forgetting the factor of $2$ inside $\\sqrt{2\\mu_0 c I}$ (which gives $E_{\\text{rms}} = 726\\text{ V/m}$ instead of maximum $E_0$!).'],
      patternRecognition: 'If source power $P$ and distance $r$ are given (like 2078 Kartik Q.15), first compute $I = \\frac{P}{4\\pi r^2}$, then use the exact same $E_0, B_0$ formulas.',
    },
  ],
  theoryQuestions: [
    {
      id: 't7-1',
      category: 'Short Answer',
      marks: 4,
      question: 'State the Continuity Equation and derive it from Maxwell\'s equations.',
      answer: [
        'Continuity Equation: $\\nabla\\cdot\\vec{J} + \\frac{\\partial\\rho}{\\partial t} = 0$. It states that the net current flowing out of any closed surface equals the rate of decrease of charge enclosed inside that volume (conservation of electric charge).',
        'Derivation: Take divergence of Ampere–Maxwell\'s law $\\nabla\\cdot(\\nabla\\times\\vec{B}) = \\mu_0\\nabla\\cdot\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial}{\\partial t}(\\nabla\\cdot\\vec{E})$. Since divergence of any curl is identically zero ($\\nabla\\cdot(\\nabla\\times\\vec{B}) \\equiv 0$) and $\\nabla\\cdot\\vec{E} = \\rho/\\varepsilon_0$, we get $0 = \\mu_0\\nabla\\cdot\\vec{J} + \\mu_0\\frac{\\partial\\rho}{\\partial t} \\implies \\nabla\\cdot\\vec{J} + \\frac{\\partial\\rho}{\\partial t} = 0$.',
      ],
    },
  ],
};
