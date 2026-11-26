import { ChapterData } from '../../types/textbook';

export const ch2Acoustics: ChapterData = {
  id: 2,
  slug: 'acoustics',
  numberLabel: 'Chapter 2',
  title: 'Acoustics',
  hours: 3,
  priorityNote: 'High Yield per Hour · 5–8 Marks Typical (Sabine\'s Law / Piezoelectric / Room Numerical)',
  overview:
    'Threshold of hearing & loudness (dB), reverberation & reverberation time, absorption coefficient, Sabine\'s law, conditions for good acoustics, piezoelectric ultrasound production, and industrial/medical applications.',
  syllabusTopics: [
    'Threshold of hearing and loudness',
    'Reverberation and reverberation time',
    'Absorption coefficient & Sabine\'s law',
    'Conditions for good acoustics',
    'Production of ultrasound using piezoelectric method',
    'Applications of ultrasound: testing of structures/materials & medical uses',
  ],
  diagramIds: ['ch2-reverberation', 'ch2-piezoelectric'],
  topics: [
    {
      id: 'ch2-loudness',
      code: '2.1.1',
      title: 'Threshold of Hearing and Loudness (Decibel Scale)',
      basicUnderstanding:
        'Our ears do not judge sound loudness linearly. A sound with 10 times more physical power does not sound 10 times louder—it only sounds roughly twice as loud! That is why engineers measure sound level in decibels (dB) on a logarithmic scale starting from the faintest audible sound.',
      realLifeExample:
        'A quiet library (~40 dB) has $10,000$ times the sound intensity of the hearing threshold, while a rock concert (~110 dB) has $10^{11}$ times more intensity.',
      examDefinition:
        'The threshold of hearing ($I_0 = 10^{-12}\\text{ W/m}^2$ at $1\\text{ kHz}$) is the minimum sound intensity audible to an average human ear. Loudness ($L$) is the physiological sensation of sound intensity, proportional to the logarithm of intensity ratio (Weber–Fechner law).',
      physicalMeaning:
        'Sound waves transport acoustic energy per unit area per second (intensity $I$ in $\\text{W/m}^2$). Because the human ear responds logarithmically from $10^{-12}\\text{ W/m}^2$ (threshold of hearing) up to $1\\text{ W/m}^2$ (threshold of pain), compressing 12 orders of magnitude into a $0\\text{–}120\\text{ dB}$ scale makes acoustic engineering practical.',
      formulas: [
        {
          id: 'f2-1',
          name: 'Intensity Level in Decibels (dB)',
          latex: '\\beta = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right)\\text{ dB}, \\quad I_0 = 10^{-12}\\text{ W/m}^2',
          symbols: [
            { symbol: '\\beta', meaning: 'Sound intensity level', unit: 'dB' },
            { symbol: 'I', meaning: 'Measured sound intensity', unit: 'W/m²' },
            { symbol: 'I_0', meaning: 'Reference threshold of hearing (10⁻¹² W/m²)', unit: 'W/m²' },
          ],
          calculates: 'Decibel loudness level from physical intensity, or intensity from dB.',
          whenToUse: 'Use when converting between $\\text{W/m}^2$ and decibels (dB), or comparing two loudness levels.',
          questionCue: 'Keywords: "threshold of hearing", "loudness", "decibel", "intensity level".',
        },
      ],
      simpleExample: {
        question: 'If the sound intensity in a lecture hall is $10^{-6}\\text{ W/m}^2$, calculate the intensity level in decibels.',
        given: ['$I = 10^{-6}\\text{ W/m}^2$', '$I_0 = 10^{-12}\\text{ W/m}^2$'],
        toFind: 'Sound intensity level $\\beta$',
        formulaUsed: '$\\beta = 10\\log_{10}(I/I_0)$',
        steps: [
          '$\\frac{I}{I_0} = \\frac{10^{-6}}{10^{-12}} = 10^6$',
          '$\\beta = 10 \\log_{10}(10^6) = 10 \\times 6 = 60\\text{ dB}$',
        ],
        finalAnswer: '$\\beta = 60\\text{ dB}$',
      },
      examPoints: [
        'Increasing intensity by a factor of $10$ adds $+10\\text{ dB}$; doubling intensity adds $+3\\text{ dB}$ ($10\\log_{10} 2 \\approx 3.01\\text{ dB}$).',
        '1 bel = 10 decibels (dB). Always quote $I_0 = 10^{-12}\\text{ W/m}^2$ in exams.',
      ],
    },
    {
      id: 'ch2-reverberation',
      code: '2.1.2 – 2.1.5',
      title: 'Reverberation, Absorption Coefficient, Sabine\'s Law & Good Acoustics',
      basicUnderstanding:
        'Clap your hands inside an empty concrete room: the sound lingers for a couple of seconds before fading away. Put curtains, carpets, and people in the room, and the sound dies quickly. That lingering persistence of sound due to repeated wall reflections is reverberation.',
      realLifeExample:
        'A bathroom tile wall makes your voice echo and linger (high reverberation), whereas a cinema hall uses thick carpets, cushioned seats, and perforated acoustic panels to control reverberation.',
      examDefinition:
        'Reverberation is the persistence of audible sound in an enclosed hall even after the sound source has stopped, due to multiple reflections from walls, ceiling, and floor. Reverberation time ($T$) is the time taken for the sound intensity to fall to one-millionth ($10^{-6}$) of its steady-state value (a $60\\text{ dB}$ drop).',
      physicalMeaning:
        'In a room of volume $V$ and surface area $S$, sound travels at speed $v$ with mean free path $\\lambda = \\frac{4V}{S}$, hitting walls $\\frac{vS}{4V}$ times per second. At each bounce, fraction $\\bar{a}$ (average absorption coefficient) is absorbed and converted to heat, causing energy density to decay exponentially.',
      diagramIds: ['ch2-reverberation'],
      formulas: [
        {
          id: 'f2-2',
          name: 'Sabine\'s Formula & Mean Free Path',
          latex: 'T = \\frac{0.161\\,V}{A} = \\frac{0.161\\,V}{\\sum a_i S_i}, \\quad \\lambda = \\frac{4V}{S}, \\quad N = \\frac{v}{\\lambda} = \\frac{vS}{4V}',
          symbols: [
            { symbol: 'T', meaning: 'Reverberation time (60 dB decay)', unit: 's' },
            { symbol: 'V', meaning: 'Volume of the hall/room', unit: 'm³' },
            { symbol: 'A = \\sum a_i S_i', meaning: 'Total sound absorption of the hall', unit: 'm² (Sabin)' },
            { symbol: 'a_i', meaning: 'Absorption coefficient of i-th surface (0 ≤ a ≤ 1)', unit: 'unitless' },
            { symbol: '\\lambda', meaning: 'Mean free path between successive reflections', unit: 'm' },
            { symbol: 'N', meaning: 'Number of reflections per second', unit: 's⁻¹' },
          ],
          calculates: 'Reverberation time $T$, average absorption coefficient, mean free path, or audience count.',
          whenToUse: 'Use for any room acoustics problem involving volume, surface areas, absorption coefficients, or people entering a hall.',
          questionCue: 'Keywords: "reverberation time", "Sabine", "empty hall", "audience", "mean free path", "reflections per second".',
        },
      ],
      simpleExample: {
        question: 'A hall of volume $5500\\text{ m}^3$ has total absorbing surface area $750\\text{ m}^2$ and reverberation time $2.3\\text{ s}$. Find its average absorption coefficient.',
        given: ['$V = 5500\\text{ m}^3$', '$S = 750\\text{ m}^2$', '$T = 2.3\\text{ s}$'],
        toFind: 'Average absorption coefficient $\\bar{a}$',
        formulaUsed: '$T = \\frac{0.161 V}{\\bar{a} S}$',
        steps: [
          '$\\bar{a} = \\frac{0.161 V}{T \\cdot S} = \\frac{0.161 \\times 5500}{2.3 \\times 750}$',
          '$\\bar{a} = \\frac{885.5}{1725} = 0.513$',
        ],
        finalAnswer: '$\\bar{a} = 0.513$',
      },
      examPoints: [
        'An open window absorbs 100% of incident sound ($a = 1$), so 1 m² of open window is the standard unit of absorption (1 open-window unit = 1 Sabin).',
        'Optimum reverberation time: $0.5\\text{–}1.0\\text{ s}$ for speech/lecture halls; $1.5\\text{–}2.0\\text{ s}$ for music halls.',
        'Acoustic defects & remedies: excessive reverberation (add carpets, curtains, upholstered seats), echoes (avoid curved concave walls), focusing/dead spots (use diffusing surfaces), resonance/outside noise (double-glazed windows).',
      ],
    },
    {
      id: 'ch2-ultrasound',
      code: '2.2.1 – 2.2.3',
      title: 'Ultrasound: Piezoelectric Production & Engineering/Medical Uses',
      basicUnderstanding:
        'Humans hear frequencies between $20\\text{ Hz}$ and $20\\text{ kHz}$. Sound waves above $20\\text{ kHz}$ are called ultrasonic waves. Because their wavelength is tiny, they travel in narrow, focused beams that bounce cleanly off tiny cracks inside metal or organs inside the human body.',
      realLifeExample:
        'Medical pregnancy/organ ultrasound scans, SONAR depth sounding, and inspecting railway tracks or concrete bridges for hidden internal cracks.',
      examDefinition:
        'Ultrasonic waves are longitudinal mechanical waves with frequency greater than $20\\text{ kHz}$. The piezoelectric method generates them by applying a high-frequency alternating electric field across opposite faces of an X-cut quartz crystal tuned to its mechanical natural frequency.',
      physicalMeaning:
        'In a quartz crystal lacking a center of symmetry, applying an electric voltage shifts internal ions, physically stretching or compressing the crystal (inverse piezoelectric effect). When the AC oscillator frequency matches the crystal\'s fundamental natural frequency $f = \\frac{1}{2t}\\sqrt{\\frac{Y}{\\rho}}$, resonance produces intense ultrasonic waves.',
      diagramIds: ['ch2-piezoelectric'],
      formulas: [
        {
          id: 'f2-3',
          name: 'Quartz Crystal Fundamental Frequency',
          latex: 'f = \\frac{p}{2t}\\sqrt{\\frac{Y}{\\rho}} \\quad (p = 1, 2, 3\\dots)',
          symbols: [
            { symbol: 'f', meaning: 'Resonant ultrasonic frequency', unit: 'Hz' },
            { symbol: 't', meaning: 'Thickness of quartz crystal plate', unit: 'm' },
            { symbol: 'Y', meaning: 'Young\'s modulus of quartz along X-axis', unit: 'N/m²' },
            { symbol: '\\rho', meaning: 'Density of quartz', unit: 'kg/m³' },
            { symbol: 'p', meaning: 'Harmonic order (1 for fundamental)', unit: 'unitless' },
          ],
          calculates: 'Required crystal thickness $t$ or emitted ultrasonic frequency $f$.',
          whenToUse: 'Use for piezoelectric oscillator design problems.',
          questionCue: 'Keywords: "quartz crystal", "piezoelectric", "thickness of crystal", "Young\'s modulus".',
        },
      ],
      simpleExample: {
        question: 'Calculate the fundamental frequency of a quartz crystal of thickness $2\\text{ mm}$ ($Y = 7.9\\times 10^{10}\\text{ N/m}^2$, $\\rho = 2650\\text{ kg/m}^3$).',
        given: ['$t = 2\\times 10^{-3}\\text{ m}$', '$Y = 7.9\\times 10^{10}\\text{ N/m}^2$', '$\\rho = 2650\\text{ kg/m}^3$'],
        toFind: 'Fundamental frequency $f$',
        formulaUsed: '$f = \\frac{1}{2t}\\sqrt{\\frac{Y}{\\rho}}$',
        steps: [
          '$\\sqrt{\\frac{Y}{\\rho}} = \\sqrt{\\frac{7.9\\times 10^{10}}{2650}} = \\sqrt{2.981\\times 10^7} = 5460\\text{ m/s}$',
          '$f = \\frac{5460}{2 \\times 2\\times 10^{-3}} = 1.365 \\times 10^6\\text{ Hz} = 1.365\\text{ MHz}$',
        ],
        finalAnswer: '$f = 1.365\\text{ MHz}$',
      },
      examPoints: [
        'Structure & Material Testing (NDT): pulse-echo flaw detection in welds/castings/rails, thickness gauging from single side, ultrasonic cleaning & drilling.',
        'Medical Uses: ultrasonography (fetal/organ imaging without ionizing radiation), Doppler blood-flow measurement, lithotripsy (breaking kidney stones), physiotherapy diathermy.',
      ],
    },
  ],
  derivations: [
    {
      id: 'd2-sabine',
      title: "Sabine's Formula for Reverberation Time",
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2081 Baishakh, 2078 Bhadra, 2075 Chaitra, 2072 Kartik, 2071 Shawan',
      goal: 'Derive $T = \\frac{0.161\\,V}{\\sum a_i S_i}$ for a hall of volume $V$ and total absorption $A = \\sum a_i S_i$.',
      diagramId: 'ch2-reverberation',
      basicPrinciple: 'Rate of change of acoustic energy inside the hall equals power supplied by the source minus rate of energy absorbed at the walls.',
      assumptions: [
        'Sound energy is uniformly distributed throughout the hall.',
        'Sound waves travel with equal probability in all directions (diffuse sound field).',
      ],
      steps: [
        {
          explanation: 'Let $E$ be the acoustic energy density (energy per unit volume) in a hall of volume $V$ and total surface area $S$. Consider a small wall element $dS$. Sound waves arriving from solid angle $d\\Omega$ at angle $\\theta$ to the normal in time $dt$ lie in a slant cylinder of volume $(v\\,dt\\cos\\theta)\\,dS$. Energy hitting $dS$ per second across the hemisphere ($0 \\le \\theta \\le \\pi/2, 0 \\le \\phi \\le 2\\pi$) is:',
          math: '\\frac{dE_{\\text{incident}}}{dt} = \\int_0^{2\\pi} \\int_0^{\\pi/2} \\frac{E}{4\\pi} v\\cos\\theta\\sin\\theta\\,d\\theta\\,d\\phi\\,dS = \\frac{1}{4} E v\\,dS',
        },
        {
          explanation: 'Summing over all wall elements $S_i$ with absorption coefficients $a_i$ (total absorption $A = \\sum a_i S_i$), the total rate of energy absorption is:',
          math: 'P_{\\text{abs}} = \\frac{1}{4} E v A',
        },
        {
          explanation: 'If the source emits power $P$, the energy balance inside the hall is:',
          math: 'V\\frac{dE}{dt} = P - \\frac{1}{4} E v A \\implies \\frac{dE}{dt} + \\alpha E = \\frac{P}{V}, \\quad \\text{where } \\alpha = \\frac{vA}{4V}',
        },
        {
          explanation: 'At steady state ($\\frac{dE}{dt} = 0$), $E_m = \\frac{4P}{vA}$. When the source is switched off ($P = 0$) at $t = 0$, integrating $\\frac{dE}{E} = -\\alpha\\,dt$ gives exponential decay:',
          math: 'E(t) = E_m e^{-\\alpha t} = E_m e^{-\\frac{vA}{4V}t}',
        },
        {
          explanation: 'By Sabine\'s definition, reverberation time $T$ is the time for $E(t)$ to fall to $10^{-6} E_m$:',
          math: '10^{-6} = e^{-\\frac{vA}{4V}T} \\implies \\frac{vA}{4V}T = \\ln(10^6) = 6\\ln(10) = 13.816',
        },
        {
          explanation: 'Substituting the speed of sound in air at room temperature $v = 343\\text{ m/s}$ (or $344\\text{ m/s}$):',
          math: 'T = \\frac{4 \\times 13.816\\,V}{343\\,A} = \\frac{0.161\\,V}{A} = \\frac{0.161\\,V}{\\sum a_i S_i}',
        },
      ],
      finalEquation: 'T = \\frac{0.161\\,V}{\\sum a_i S_i}',
    },
  ],
  numericals: [
    {
      id: 'n2-1',
      title: 'Mean Free Path & Wall Reflections per Second (Basic)',
      level: 'Basic',
      sourceNote: 'IOE 2082 Baishakh Q.3 / 2080 Bhadra Q.3',
      question: 'A room has dimensions of $6\\text{ m} \\times 4\\text{ m} \\times 5\\text{ m}$. Find (a) the mean free path of the sound wave in the room and (b) the number of reflections made per second by sound waves with the walls of the room. Given velocity of sound in air $= 350\\text{ m/s}$.',
      whatQuestionAsks: 'Calculate average distance traveled by sound between bounces ($\\lambda$) and reflection frequency ($N$).',
      givenValues: [
        { label: 'Dimensions $L, B, H$', original: '6 m, 4 m, 5 m', siValue: '6 m, 4 m, 5 m' },
        { label: 'Speed of sound $v$', original: '350 m/s', siValue: '350 m/s' },
      ],
      siConversionNote: 'All dimensions and speed are already in SI units.',
      toCalculate: 'Mean free path $\\lambda$ (m) and reflections per second $N$ ($\\text{s}^{-1}$).',
      selectedFormula: '$V = LBH$, $S = 2(LB + BH + HL)$, $\\lambda = \\frac{4V}{S}$, $N = \\frac{v}{\\lambda}$',
      whyThisFormula: 'Statistical acoustics gives $\\lambda = 4V/S$ for a diffuse sound field inside a rectangular enclosure.',
      steps: [
        { description: 'Calculate volume $V$:', math: 'V = 6 \\times 4 \\times 5 = 120\\text{ m}^3' },
        { description: 'Calculate total interior surface area $S$ (walls + floor + ceiling):', math: 'S = 2(6\\times 4 + 4\\times 5 + 5\\times 6) = 2(24 + 20 + 30) = 148\\text{ m}^2' },
        { description: '(a) Mean free path $\\lambda$:', math: '\\lambda = \\frac{4V}{S} = \\frac{4 \\times 120}{148} = 3.243\\text{ m}' },
        { description: '(b) Reflections per second $N$:', math: 'N = \\frac{v}{\\lambda} = \\frac{350}{3.243} = 107.9\\text{ s}^{-1} \\approx 108\\text{ reflections/s}' },
      ],
      finalAnswer: '(a) $\\lambda = 3.24\\text{ m}$, (b) $N = 108\\text{ reflections/s}$',
      commonMistakes: ['Forgetting the floor and ceiling when computing total surface area $S$.'],
      patternRecognition: 'Whenever dimensions $L\\times B\\times H$ and sound speed are given without absorption coefficients, compute $V$ and $S$ for $\\lambda = 4V/S$ and $N = v/\\lambda$.',
    },
    {
      id: 'n2-2',
      title: 'Audience Effect on Reverberation Time (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2080 Baishakh Q.3 / 2076 Chaitra Q.3',
      question: 'The reverberation time for an empty hall is $1.5\\text{ s}$. With $500$ audience members present in the hall, the reverberation time falls to $1.4\\text{ s}$. Find the number of persons present in the hall if the reverberation time falls down to $1.312\\text{ s}$.',
      whatQuestionAsks: 'Find unknown audience count $N$ corresponding to $T_3 = 1.312\\text{ s}$.',
      givenValues: [
        { label: 'Empty hall period $T_1$', original: '1.5 s', siValue: '1.5 s' },
        { label: 'Period with 500 persons $T_2$', original: '1.4 s', siValue: '1.4 s' },
        { label: 'Target period $T_3$', original: '1.312 s', siValue: '1.312 s' },
      ],
      siConversionNote: 'Notice volume $V$ is not given—it cancels out cleanly by taking ratios!',
      toCalculate: 'Number of persons $N$.',
      selectedFormula: '$T = \\frac{0.161 V}{A}$, so $\\frac{1}{T} \\propto A = A_0 + n\\alpha$',
      whyThisFormula: 'Adding $n$ people increases total absorption linearly by $n\\alpha$ (where $\\alpha$ is absorption per person) while $0.161 V$ remains constant.',
      steps: [
        { description: 'Let $A_0$ be empty hall absorption and $\\alpha$ be absorption per person. Then:', math: '\\frac{0.161 V}{A_0} = 1.5 \\implies A_0 = \\frac{0.161 V}{1.5}' },
        { description: 'With $500$ persons:', math: 'A_0 + 500\\alpha = \\frac{0.161 V}{1.4}' },
        { description: 'Subtracting the two equations eliminates $A_0$:', math: '500\\alpha = 0.161 V \\left(\\frac{1}{1.4} - \\frac{1}{1.5}\\right) = 0.161 V \\left(\\frac{0.1}{2.1}\\right) = 0.161 V (0.04762)' },
        { description: 'For $N$ persons giving $T_3 = 1.312\\text{ s}$:', math: 'N\\alpha = 0.161 V \\left(\\frac{1}{1.312} - \\frac{1}{1.5}\\right) = 0.161 V (0.7622 - 0.6667) = 0.161 V (0.09553)' },
        { description: 'Divide the $N\\alpha$ equation by the $500\\alpha$ equation:', math: '\\frac{N}{500} = \\frac{0.09553}{0.04762} = 2.006 \\implies N \\approx 1003 \\approx 1000\\text{ persons}' },
      ],
      finalAnswer: '$N = 1003\\text{ persons}$ (approx. $1000$ persons)',
      commonMistakes: ['Attempting to assume a random volume $V$ instead of keeping $0.161 V$ symbolic so it cancels out.'],
      patternRecognition: 'This exact 3-state hall problem ($T_{\\text{empty}}$, $T_{\\text{500}}$, $T_{\\text{target}}$) has appeared repeatedly in IOE papers (2080, 2076, 2069).',
    },
  ],
  theoryQuestions: [
    {
      id: 't2-1',
      category: 'Descriptive',
      marks: 5,
      question: 'Give an account of bad acoustic properties of a hall and discuss methods to improve these defects.',
      answer: [
        '1. Excessive Reverberation: Sound persists too long, blurring consecutive syllables. Remedy: Cover walls/ceilings with porous acoustic tiles, heavy curtains, carpets, and cushioned seats.',
        '2. Insufficient Loudness / Dead Spots: Sound fails to reach back rows or cancels in corners. Remedy: Place a hard parabolic sound reflector behind the stage and slant the ceiling downward toward the audience.',
        '3. Echoes: Distinct repeated sound occurs if reflected path exceeds direct path by $\\ge 17\\text{ m}$ ($\\ge 0.1\\text{ s}$ delay). Remedy: Roughen or break up large flat rear walls using diffusers.',
        '4. Focusing Effect: Curved concave walls or domes focus sound to hot spots leaving other areas quiet. Remedy: Avoid concave surfaces or line them with absorbent material.',
        '5. Echelon Effect & Exterior Noise: Equally spaced stairs produce musical ringing; traffic noise enters. Remedy: Use irregular stair spacing, carpets, and double-walled soundproof doors/windows.',
      ],
    },
    {
      id: 't2-2',
      category: 'Application',
      marks: 4,
      question: 'Describe the applications of ultrasonic waves in testing structures/materials and in medicine.',
      answer: [
        'Testing of Structures & Materials (NDT): (a) Flaw detection — high-frequency pulses reflect off internal cracks, blowholes, or weld defects in steel rails, bridges, and pressure vessels; (b) Thickness gauging — measures thickness from one accessible side using $d = vt/2$; (c) Concrete testing — ultrasonic pulse velocity estimates concrete strength and voids.',
        'Medical Uses: (a) Ultrasonography — safe, non-ionizing imaging of soft tissues, heart valves (echocardiography), and fetus; (b) Doppler ultrasound — measures blood flow velocity via frequency shift; (c) Lithotripsy — focused ultrasonic shockwaves shatter kidney/gall stones without surgery.',
      ],
    },
  ],
};
