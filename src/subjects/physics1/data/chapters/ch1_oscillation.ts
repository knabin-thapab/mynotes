import { ChapterData } from '../../types/textbook';

export const ch1Oscillation: ChapterData = {
  id: 1,
  slug: 'oscillation',
  numberLabel: 'Chapter 1',
  title: 'Oscillation',
  hours: 6,
  priorityNote: 'High Exam Weightage · 10–15 Marks Typical (1 Derivation + 1 Numerical)',
  overview:
    'Physical and bar pendulum, interchangeability of suspension & oscillation centers, torsion pendulum, damped harmonic motion, relaxation time, forced oscillation, resonance, sharpness of resonance, and quality factor.',
  syllabusTopics: [
    'Physical pendulum & Bar pendulum',
    'Interchangeability of point of suspension and point of oscillation',
    'Minimum time period of physical pendulum',
    'Torsion pendulum',
    'Damped harmonic oscillator & Free vs damped oscillations',
    'Energy in damped oscillation & Relaxation time',
    'Forced oscillation, Resonance, Sharpness of resonance & Quality factor',
  ],
  diagramIds: [
    'ch1-physical-pendulum',
    'ch1-torsion-pendulum',
    'ch1-damped-oscillation',
    'ch1-resonance',
  ],
  topics: [
    {
      id: 'ch1-physical-pendulum',
      code: '1.1.1 – 1.1.3',
      title: 'Physical Pendulum, Bar Pendulum & Minimum Time Period',
      basicUnderstanding:
        'A simple pendulum is an ideal point mass on a massless string. In real life, any extended rigid object—like a metal scale, a ceiling rod, or a swinging leg—pivoted so it can swing freely under gravity is a physical (compound) pendulum. A bar pendulum is simply a uniform rectangular metal bar with holes drilled along its length so we can hang it from different points.',
      realLifeExample:
        'A playground swing bar, a grandfather clock brass rod, or a door swinging slightly off-plumb behaves as a physical pendulum.',
      examDefinition:
        'A physical (or compound) pendulum is any rigid body of arbitrary shape capable of oscillating freely in a vertical plane about a fixed horizontal axis passing through a point other than its center of gravity.',
      physicalMeaning:
        'When displaced by a small angle $\\theta$, gravity $mg$ acting through the center of gravity $G$ at distance $l$ from the pivot $S$ creates a restoring torque $\\tau = -mgl\\sin\\theta \\approx -mgl\\theta$. Because the entire body rotates with angular acceleration $\\alpha$, its rotational inertia $I = m(k^2 + l^2)$ resists the motion, giving an equivalent simple pendulum length $L = l + \\frac{k^2}{l}$.',
      diagramIds: ['ch1-physical-pendulum'],
      formulas: [
        {
          id: 'f1-1',
          name: 'Time Period of a Physical Pendulum',
          latex: 'T = 2\\pi \\sqrt{\\frac{I}{mgl}} = 2\\pi \\sqrt{\\frac{k^2 + l^2}{lg}} = 2\\pi \\sqrt{\\frac{L}{g}}',
          symbols: [
            { symbol: 'T', meaning: 'Time period of one complete oscillation', unit: 's' },
            { symbol: 'I', meaning: 'Moment of inertia about the axis of suspension', unit: 'kg·m²' },
            { symbol: 'm', meaning: 'Total mass of the rigid body', unit: 'kg' },
            { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
            { symbol: 'l', meaning: 'Distance between suspension point S and center of gravity G', unit: 'm' },
            { symbol: 'k', meaning: 'Radius of gyration about an axis through G', unit: 'm' },
            { symbol: 'L', meaning: 'Equivalent length of simple pendulum (L = l + k²/l)', unit: 'm' },
          ],
          calculates: 'Oscillation period of any rigid body pivoted at distance l from its center of mass.',
          whenToUse: 'Use whenever a rod, disc, ring, or bar swings in a vertical plane about a horizontal pivot.',
          questionCue: 'Look for keywords: "compound pendulum", "bar pendulum", "meter stick swings", or "disc suspended from rim".',
        },
        {
          id: 'f1-2',
          name: 'Center of Oscillation & Minimum Time Period',
          latex: 'l_1 l_2 = k^2, \\quad L = l_1 + l_2, \\quad T_{\\min} = 2\\pi \\sqrt{\\frac{2k}{g}} \\text{ at } l = k',
          symbols: [
            { symbol: 'l_1, l_2', meaning: 'Distances of S and O from center of gravity G', unit: 'm' },
            { symbol: 'T_{\\min}', meaning: 'Minimum possible time period of the body', unit: 's' },
          ],
          calculates: 'Conjugate pivot positions having identical time period, and the minimum achievable period.',
          whenToUse: 'Use when asked for another pivot point with the same period, or the minimum time period.',
          questionCue: 'Keywords: "same time period", "four collinear points", "interchangeable", "minimum period".',
        },
      ],
      simpleExample: {
        question: 'A uniform meter stick of length $1\\text{ m}$ swings as a compound pendulum suspended from one end. Calculate its time period ($g = 9.8\\text{ m/s}^2$).',
        given: ['Length of rod $L_0 = 1.0\\text{ m}$', 'Pivot at one end $\\Rightarrow l = L_0/2 = 0.5\\text{ m}$', 'Moment of inertia of uniform rod about end: $I = \\frac{1}{3}mL_0^2$'],
        toFind: 'Time period $T$',
        formulaUsed: '$T = 2\\pi\\sqrt{\\frac{I}{mgl}}$',
        steps: [
          'Substitute $I = \\frac{1}{3}mL_0^2$ and $l = L_0/2$: $T = 2\\pi\\sqrt{\\frac{\\frac{1}{3}mL_0^2}{mg(L_0/2)}} = 2\\pi\\sqrt{\\frac{2L_0}{3g}}$',
          'Put $L_0 = 1.0\\text{ m}$ and $g = 9.8\\text{ m/s}^2$: $T = 2\\pi\\sqrt{\\frac{2 \\times 1.0}{3 \\times 9.8}} = 2\\pi\\sqrt{0.06803}$',
          '$T = 2\\pi \\times 0.2608 = 1.639\\text{ s}$',
        ],
        finalAnswer: '$T = 1.64\\text{ s}$ (equivalent simple pendulum length $L = 0.667\\text{ m}$)',
      },
      examPoints: [
        'For a uniform rod of length $L_0$, $k^2 = L_0^2/12$, so $k = L_0/\\sqrt{12}$.',
        'For a circular disc of radius $R$ pivoted at rim: $l = R$, $k^2 = R^2/2$, so $T = 2\\pi\\sqrt{\\frac{3R}{2g}}$ and conjugate point is at $r = k^2/l = R/2$.',
        'Always mention that $T \\to \\infty$ as $l \\to 0$ (pivoted at C.G. — no restoring torque).',
      ],
    },
    {
      id: 'ch1-torsion-pendulum',
      code: '1.1.4',
      title: 'Torsion Pendulum',
      basicUnderstanding:
        'If you hang a heavy metal disc from a thin vertical wire and twist the disc horizontally, the twisted wire tries to untwist itself, making the disc twist back and forth. Unlike a swinging pendulum, gravity does not provide the restoring force—the elastic twist (shear rigidity) of the wire does.',
      realLifeExample:
        'The balance wheel inside mechanical wristwatches or a tire hanging from a tree rope spinning back and forth.',
      examDefinition:
        'A torsion pendulum consists of a rigid body (usually a circular disc or cylinder) suspended by a thin elastic wire fixed at its upper end, executing angular simple harmonic oscillations in a horizontal plane under the restoring torque of the twisted wire.',
      physicalMeaning:
        'Twisting the wire by angle $\\theta$ produces shear strain along the wire. The material resists with restoring torque $\\tau = -c\\theta$, where $c = \\frac{\\pi \\eta r^4}{2L}$ is the torsional constant. Because torque is strictly proportional to $-\\theta$ (without any $\\sin\\theta \\approx \\theta$ approximation), the oscillation remains purely SHM even for large twist angles.',
      diagramIds: ['ch1-torsion-pendulum'],
      formulas: [
        {
          id: 'f1-3',
          name: 'Time Period & Modulus of Rigidity',
          latex: 'T = 2\\pi\\sqrt{\\frac{I}{c}}, \\quad c = \\frac{\\pi \\eta r^4}{2L}, \\quad \\eta = \\frac{8\\pi I L}{T^2 r^4}',
          symbols: [
            { symbol: 'T', meaning: 'Time period of torsional oscillation', unit: 's' },
            { symbol: 'I', meaning: 'Moment of inertia of disc/body about wire axis ($\\frac{1}{2}MR^2$ for disc)', unit: 'kg·m²' },
            { symbol: 'c', meaning: 'Restoring torque per unit twist (torsional constant)', unit: 'N·m/rad' },
            { symbol: '\\eta', meaning: 'Modulus of rigidity (shear modulus) of wire', unit: 'N/m² (Pa)' },
            { symbol: 'r', meaning: 'Radius of the suspension wire', unit: 'm' },
            { symbol: 'L', meaning: 'Length of the suspension wire', unit: 'm' },
          ],
          calculates: 'Period of angular oscillation or shear modulus $\\eta$ of the wire.',
          whenToUse: 'Use when a disc, sphere, or bar twists horizontally on a suspension wire.',
          questionCue: 'Keywords: "torsion pendulum", "modulus of rigidity", "torsional constant", "twisted horizontally".',
        },
      ],
      simpleExample: {
        question: 'A solid sphere of mass $3\\text{ kg}$ and diameter $0.20\\text{ m}$ is suspended on a wire of torsional constant $6\\times 10^{-3}\\text{ N}\\cdot\\text{m/rad}$. Find the time period.',
        given: ['$m = 3\\text{ kg}$', '$R = 0.20/2 = 0.10\\text{ m}$', '$c = 6\\times 10^{-3}\\text{ N}\\cdot\\text{m/rad}$'],
        toFind: 'Time period $T$',
        formulaUsed: '$I = \\frac{2}{5}mR^2$ and $T = 2\\pi\\sqrt{\\frac{I}{c}}$',
        steps: [
          '$I = \\frac{2}{5}(3)(0.10)^2 = 0.012\\text{ kg}\\cdot\\text{m}^2$',
          '$T = 2\\pi\\sqrt{\\frac{0.012}{6\\times 10^{-3}}} = 2\\pi\\sqrt{2} = 8.886\\text{ s}$',
        ],
        finalAnswer: '$T = 8.89\\text{ s}$',
      },
      examPoints: [
        'Torsion pendulum time period is independent of $g$ (works identically on the Moon or in space) and independent of amplitude (even for large $\\theta$).',
        'Notice $r^4$ in $\\eta = \\frac{8\\pi I L}{T^2 r^4}$ — always measure wire radius accurately in meters (half of diameter)!',
      ],
    },
    {
      id: 'ch1-damped',
      code: '1.2.1 – 1.2.4',
      title: 'Damped Harmonic Oscillator, Energy & Relaxation Time',
      basicUnderstanding:
        'In the real world, a pendulum or spring does not swing forever. Air drag, fluid friction, or electrical resistance steals energy every cycle, causing the swing amplitude to shrink gradually until it stops. That is damped oscillation.',
      realLifeExample:
        'Car shock absorbers (critically damped so the car does not bounce), a guitar string fading out, or an RLC circuit with resistance $R$.',
      examDefinition:
        'A damped harmonic oscillator is an oscillating system subjected to a velocity-dependent resistive (damping) force $F_d = -b\\frac{dx}{dt}$ in addition to the linear restoring force $-kx$, causing mechanical energy and amplitude to decay exponentially with time.',
      physicalMeaning:
        'At any instant, two forces oppose motion: restoring force $-kx$ and viscous drag $-bv$. Depending on how large the damping parameter $\\gamma = \\frac{b}{2m}$ is compared to natural frequency $\\omega_0 = \\sqrt{k/m}$, the system either oscillates with decaying amplitude ($\\gamma < \\omega_0$, underdamped), returns to equilibrium fastest without oscillating ($\\gamma = \\omega_0$, critical), or creeps slowly back ($\\gamma > \\omega_0$, overdamped).',
      diagramIds: ['ch1-damped-oscillation'],
      formulas: [
        {
          id: 'f1-4',
          name: 'Damped Differential Equation & Frequency',
          latex: '\\frac{d^2x}{dt^2} + 2\\gamma\\frac{dx}{dt} + \\omega_0^2 x = 0, \\quad \\omega\' = \\sqrt{\\omega_0^2 - \\gamma^2}',
          symbols: [
            { symbol: '\\gamma', meaning: 'Damping factor (b / 2m)', unit: 's⁻¹' },
            { symbol: 'b', meaning: 'Damping constant ($F_d = -bv$)', unit: 'N·s/m (kg/s)' },
            { symbol: '\\omega_0', meaning: 'Undamped natural angular frequency (√(k/m))', unit: 'rad/s' },
            { symbol: '\\omega\'', meaning: 'Damped angular frequency', unit: 'rad/s' },
          ],
          calculates: 'Damped angular frequency $\\omega\'$ and amplitude decay envelope $A(t) = A_0 e^{-\\gamma t}$.',
          whenToUse: 'Use when a mass-spring or LCR circuit has resistive damping $b$ or $R$.',
          questionCue: 'Keywords: "damping constant", "amplitude drops to 1/e or 1/2", "damped frequency is x% lower than natural frequency".',
        },
        {
          id: 'f1-5',
          name: 'Energy Decay & Relaxation Time',
          latex: 'E(t) = E_0 e^{-2\\gamma t} = E_0 e^{-t/\\tau}, \\quad \\tau = \\frac{1}{2\\gamma} = \\frac{m}{b}',
          symbols: [
            { symbol: 'E(t)', meaning: 'Mechanical energy at time t', unit: 'J' },
            { symbol: '\\tau', meaning: 'Relaxation time (time for energy to drop to 1/e of E₀)', unit: 's' },
          ],
          calculates: 'Energy remaining after time $t$, and the energy relaxation time $\\tau$.',
          whenToUse: 'Use when asked for energy decay rate or relaxation time.',
          questionCue: 'Note carefully: Amplitude decays as $e^{-\\gamma t}$ (time constant $1/\\gamma = 2\\tau$), whereas Energy decays twice as fast as $e^{-2\\gamma t}$ (time constant $\\tau = 1/2\\gamma$)!',
        },
      ],
      simpleExample: {
        question: 'In a damped oscillation, amplitude drops to $1/e$ of its initial value in $50\\text{ s}$. Find the amplitude decay constant $\\gamma$ and energy relaxation time $\\tau$.',
        given: ['$A(t) = A_0/e$ at $t = 50\\text{ s}$'],
        toFind: 'Damping factor $\\gamma$ and energy relaxation time $\\tau$',
        formulaUsed: '$A(t) = A_0 e^{-\\gamma t}$ and $\\tau = \\frac{1}{2\\gamma}$',
        steps: [
          '$\\frac{A_0}{e} = A_0 e^{-\\gamma(50)} \\Rightarrow 50\\gamma = 1 \\Rightarrow \\gamma = 0.02\\text{ s}^{-1}$',
          'Energy relaxation time $\\tau = \\frac{1}{2\\gamma} = \\frac{1}{2(0.02)} = 25\\text{ s}$',
        ],
        finalAnswer: '$\\gamma = 0.02\\text{ s}^{-1}$, Energy relaxation time $\\tau = 25\\text{ s}$ (Amplitude decay time = $50\\text{ s}$).',
      },
      examPoints: [
        'In IOE exams, clearly distinguish amplitude relaxation time ($2m/b = 1/\\gamma$) vs energy relaxation time ($m/b = 1/2\\gamma$) by writing the formula explicitly.',
        'For an LCR circuit, $m \\leftrightarrow L$, $b \\leftrightarrow R$, $k \\leftrightarrow 1/C$, so $\\gamma = R/(2L)$ and $\\omega_0 = 1/\\sqrt{LC}$.',
      ],
    },
    {
      id: 'ch1-forced-resonance',
      code: '1.2.5 – 1.2.7',
      title: 'Forced Oscillation, Resonance, Sharpness & Quality Factor',
      basicUnderstanding:
        'If you keep pushing a child on a swing gently at the exact rhythm the swing naturally likes, the swing goes higher and higher. Pushing with an external periodic force is forced oscillation; matching the driving frequency to the system\'s natural frequency is resonance.',
      realLifeExample:
        'Tuning a radio receiver to a single station (high-Q electrical resonance), MRI nuclear spin resonance, or bridges vibrating in wind.',
      examDefinition:
        'Forced oscillation is the oscillation of a body under the influence of an external periodic driving force $F_0\\sin\\omega t$. Resonance occurs when the driving frequency matches the natural frequency of the system, maximizing steady-state amplitude or velocity/energy transfer.',
      physicalMeaning:
        'After transient vibrations die out, the oscillator vibrates at the driver\'s frequency $\\omega$. When $\\omega \\approx \\omega_0$, the driving force stays in phase with velocity, pumping maximum power into the oscillator. Sharpness of resonance measures how rapidly amplitude drops when $\\omega$ moves away from $\\omega_0$, quantified by the dimensionless Quality factor $Q$.',
      diagramIds: ['ch1-resonance'],
      formulas: [
        {
          id: 'f1-6',
          name: 'Forced Amplitude, Bandwidth & Quality Factor',
          latex: 'A(\\omega) = \\frac{F_0 / m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2 \\omega^2}}, \\quad Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0}{2\\gamma} = \\omega_0 \\tau',
          symbols: [
            { symbol: 'F_0', meaning: 'Amplitude of external periodic driving force', unit: 'N' },
            { symbol: 'Q', meaning: 'Quality factor (dimensionless)', unit: 'unitless' },
            { symbol: '\\Delta\\omega', meaning: 'Full bandwidth at half-maximum power (ω₂ - ω₁ = 2γ)', unit: 'rad/s' },
          ],
          calculates: 'Steady-state amplitude at any driving frequency and sharpness $Q$.',
          whenToUse: 'Use for driven mechanical or AC series LCR circuits ($Q = \\frac{1}{R}\\sqrt{L/C}$).',
          questionCue: 'Keywords: "driven by sinusoidal force", "resonance amplitude", "sharpness of resonance", "quality factor", "bandwidth".',
        },
      ],
      ioeExample: {
        question: '(IOE 2081 Baishakh) A mass of $1\\text{ kg}$ is attached to a spring of spring constant $300\\text{ N/m}$, damping constant $1.5\\text{ kg/s}$. It is driven by a sinusoidal force of maximum value $8\\text{ N}$ and angular frequency $9\\text{ rad/s}$. Find the resonant frequency and amplitude at resonance.',
        given: ['$m = 1\\text{ kg}$', '$k = 300\\text{ N/m}$', '$b = 1.5\\text{ kg/s}$', '$F_0 = 8\\text{ N}$'],
        toFind: 'Resonant frequency $f_r$ (or $\\omega_r$) and amplitude at resonance $A_r$',
        formulaUsed: '$\\omega_r = \\sqrt{\\omega_0^2 - 2\\gamma^2}$ (amplitude resonance) and $A_r = \\frac{F_0}{b\\sqrt{\\omega_0^2 - \\gamma^2}}$',
        steps: [
          '$\\omega_0^2 = \\frac{k}{m} = \\frac{300}{1} = 300\\text{ rad}^2/\\text{s}^2$, so $\\omega_0 = 17.32\\text{ rad/s}$.',
          '$\\gamma = \\frac{b}{2m} = \\frac{1.5}{2(1)} = 0.75\\text{ s}^{-1}$.',
          '$\\omega_r = \\sqrt{300 - 2(0.75)^2} = \\sqrt{298.875} = 17.29\\text{ rad/s}$ ($f_r = \\frac{17.29}{2\\pi} = 2.75\\text{ Hz}$).',
          '$A_r = \\frac{F_0}{b\\sqrt{\\omega_0^2 - \\gamma^2}} = \\frac{8}{1.5 \\times \\sqrt{300 - 0.5625}} = \\frac{8}{1.5 \\times 17.304} = 0.308\\text{ m}$.',
        ],
        finalAnswer: 'Resonant frequency $\\omega_r = 17.29\\text{ rad/s}$ ($2.75\\text{ Hz}$), Amplitude at resonance $A_r = 0.308\\text{ m}$',
      },
      examPoints: [
        'Velocity resonance occurs strictly at $\\omega = \\omega_0$, whereas amplitude resonance occurs at $\\omega_r = \\sqrt{\\omega_0^2 - 2\\gamma^2}$ (for small damping, $\\omega_r \\approx \\omega_0$).',
        'High $Q$ means low damping, narrow bandwidth $\\Delta\\omega$, and very sharp resonance.',
      ],
    },
  ],
  derivations: [
    {
      id: 'd1-physical-pendulum',
      title: 'Time Period of Physical Pendulum & Interchangeability of S and O',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2083 Baishakh, 2082 Baishakh, 2080 Bhadra, 2078 Kartik, 2076 Chaitra, 2076 Ashwin',
      goal: 'Derive $T = 2\\pi\\sqrt{\\frac{k^2 + l^2}{lg}}$, prove that the center of suspension $S$ and center of oscillation $O$ are interchangeable, and show $T$ is minimum when $l = k$.',
      diagramId: 'ch1-physical-pendulum',
      basicPrinciple: 'Rotational Newton\'s Second Law: $\\tau = I\\alpha = I\\frac{d^2\\theta}{dt^2}$ and Parallel Axis Theorem $I = I_G + ml^2 = m(k^2 + l^2)$.',
      assumptions: [
        'The rigid body oscillates in a vertical plane without friction at the pivot.',
        'Angular displacement $\\theta$ is small so that $\\sin\\theta \\approx \\theta$ (in radians).',
      ],
      steps: [
        {
          explanation: 'Consider a rigid body of mass $m$ suspended about a horizontal axis through $S$ at distance $l$ from center of gravity $G$. When displaced by small angle $\\theta$, gravity $mg$ produces a restoring torque about $S$:',
          math: '\\tau = -mgl\\sin\\theta \\approx -mgl\\theta',
        },
        {
          explanation: 'By rotational dynamics $\\tau = I\\frac{d^2\\theta}{dt^2}$, where $I$ is the moment of inertia about $S$:',
          math: 'I\\frac{d^2\\theta}{dt^2} = -mgl\\theta \\implies \\frac{d^2\\theta}{dt^2} + \\left(\\frac{mgl}{I}\\right)\\theta = 0',
        },
        {
          explanation: 'This matches angular SHM $\\frac{d^2\\theta}{dt^2} + \\omega^2\\theta = 0$ with $\\omega^2 = \\frac{mgl}{I}$. Therefore the time period is:',
          math: 'T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{I}{mgl}}',
        },
        {
          explanation: 'By the Parallel Axis Theorem, $I = I_G + ml^2 = mk^2 + ml^2 = m(k^2 + l^2)$, where $k$ is radius of gyration about $G$:',
          math: 'T = 2\\pi\\sqrt{\\frac{m(k^2 + l^2)}{mgl}} = 2\\pi\\sqrt{\\frac{k^2 + l^2}{gl}} = 2\\pi\\sqrt{\\frac{l + \\frac{k^2}{l}}{g}}',
        },
        {
          explanation: 'Comparing with simple pendulum $T = 2\\pi\\sqrt{L/g}$, the equivalent length is $L = l + \\frac{k^2}{l}$. Mark point $O$ on line $SG$ extended on the opposite side of $G$ at distance $l\' = \\frac{k^2}{l}$ (so $L = l + l\'$). Now suspend the pendulum from $O$ instead of $S$:',
          math: 'T\' = 2\\pi\\sqrt{\\frac{l\' + \\frac{k^2}{l\'}}{g}} = 2\\pi\\sqrt{\\frac{\\frac{k^2}{l} + l}{g}} = T',
        },
        {
          explanation: 'Since $T\' = T$, the center of suspension $S$ and center of oscillation $O$ are interchangeable. For minimum time period, write $L = l + \\frac{k^2}{l} = \\left(\\sqrt{l} - \\frac{k}{\\sqrt{l}}\\right)^2 + 2k$ (or differentiate $\\frac{dL}{dl} = 1 - \\frac{k^2}{l^2} = 0$):',
          math: '\\frac{dT}{dl} = 0 \\implies l^2 = k^2 \\implies l = k, \\quad T_{\\min} = 2\\pi\\sqrt{\\frac{2k}{g}}',
        },
      ],
      finalEquation: 'T = 2\\pi\\sqrt{\\frac{k^2 + l^2}{lg}}, \\quad l_1 l_2 = k^2, \\quad T_{\\min} = 2\\pi\\sqrt{\\frac{2k}{g}} \\text{ at } l = k',
      conclusionNote: 'Also note why there are 4 collinear points on a bar pendulum with equal $T$: two points on each side of $G$ at distances $l$ and $k^2/l$ give the exact same quadratic roots for $l^2 - Ll + k^2 = 0$.',
    },
    {
      id: 'd1-torsion-pendulum',
      title: 'Time Period of Torsion Pendulum & Modulus of Rigidity',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2081 Bhadra, 2081 Baishakh, 2080 Baishakh, 2075 Chaitra',
      goal: 'Prove that a torsion pendulum executes angular SHM and derive $T = 2\\pi\\sqrt{\\frac{I}{c}}$ and $\\eta = \\frac{8\\pi I L}{T^2 r^4}$.',
      diagramId: 'ch1-torsion-pendulum',
      basicPrinciple: 'Elastic restoring couple of a twisted cylindrical wire $\\tau = -c\\theta$ equals $I\\frac{d^2\\theta}{dt^2}$.',
      assumptions: [
        'Twist stays within the elastic limit of the wire.',
        'Wire mass is negligible compared to the suspended disc; air drag is negligible.',
      ],
      steps: [
        {
          explanation: 'When the disc is twisted horizontally through angle $\\theta$, the wire develops a restoring torque proportional to $\\theta$:',
          math: '\\tau = -c\\theta',
        },
        {
          explanation: 'Equating to rotational inertia times angular acceleration ($I\\alpha$):',
          math: 'I\\frac{d^2\\theta}{dt^2} = -c\\theta \\implies \\frac{d^2\\theta}{dt^2} + \\frac{c}{I}\\theta = 0',
        },
        {
          explanation: 'This is the standard equation of angular SHM with $\\omega^2 = c/I$. Thus the time period is:',
          math: 'T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{I}{c}}',
        },
        {
          explanation: 'For a uniform cylindrical wire of length $L$, radius $r$, and modulus of rigidity $\\eta$, the torsional constant is $c = \\frac{\\pi \\eta r^4}{2L}$. Substituting $c$:',
          math: 'T^2 = 4\\pi^2 \\frac{I \\cdot 2L}{\\pi \\eta r^4} = \\frac{8\\pi I L}{\\eta r^4} \\implies \\eta = \\frac{8\\pi I L}{T^2 r^4}',
        },
      ],
      finalEquation: 'T = 2\\pi\\sqrt{\\frac{I}{c}} = 2\\pi\\sqrt{\\frac{2IL}{\\pi \\eta r^4}}',
    },
    {
      id: 'd1-damped-oscillator',
      title: 'Differential Equation of Damped Harmonic Oscillator & Three Cases',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2083 Baishakh, 2080 Baishakh, 2076 Chaitra, 2073 Shrawan',
      goal: 'Set up and solve the differential equation of damped harmonic motion and explain underdamped, critically damped, and overdamped motion.',
      diagramId: 'ch1-damped-oscillation',
      basicPrinciple: 'Newton\'s Second Law: $m\\frac{d^2x}{dt^2} = F_{\\text{restoring}} + F_{\\text{damping}} = -kx - b\\frac{dx}{dt}$.',
      assumptions: ['Damping force is linear in velocity ($-bv$), valid at low speeds.'],
      steps: [
        {
          explanation: 'Write the net force equation and divide by mass $m$, defining $2\\gamma = b/m$ and $\\omega_0^2 = k/m$:',
          math: 'm\\frac{d^2x}{dt^2} + b\\frac{dx}{dt} + kx = 0 \\implies \\frac{d^2x}{dt^2} + 2\\gamma\\frac{dx}{dt} + \\omega_0^2 x = 0',
        },
        {
          explanation: 'Try trial solution $x = A e^{\\lambda t}$. Substituting into the differential equation gives the auxiliary quadratic equation:',
          math: '\\lambda^2 + 2\\gamma\\lambda + \\omega_0^2 = 0 \\implies \\lambda = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2}',
        },
        {
          explanation: 'Case 1 — Underdamped ($\\gamma < \\omega_0$): Square root becomes imaginary, $\\sqrt{\\gamma^2 - \\omega_0^2} = i\\omega\'$ where $\\omega\' = \\sqrt{\\omega_0^2 - \\gamma^2}$. The real solution is oscillatory with exponentially decaying amplitude:',
          math: 'x(t) = A_0 e^{-\\gamma t} \\cos(\\omega\' t + \\phi)',
        },
        {
          explanation: 'Case 2 — Critically Damped ($\\gamma = \\omega_0$): Repeated roots $\\lambda = -\\gamma$. System returns to equilibrium in minimum time without oscillating:',
          math: 'x(t) = (A + Bt) e^{-\\gamma t}',
        },
        {
          explanation: 'Case 3 — Overdamped ($\\gamma > \\omega_0$): Two distinct real negative roots. System returns sluggishly without oscillating:',
          math: 'x(t) = C_1 e^{(-\\gamma + \\sqrt{\\gamma^2 - \\omega_0^2})t} + C_2 e^{(-\\gamma - \\sqrt{\\gamma^2 - \\omega_0^2})t}',
        },
      ],
      finalEquation: 'x(t) = A_0 e^{-\\gamma t}\\cos(\\sqrt{\\omega_0^2 - \\gamma^2}\\,t + \\phi) \\quad (\\gamma < \\omega_0)',
    },
    {
      id: 'd1-forced-q-factor',
      title: 'Forced Oscillation Amplitude, Sharpness of Resonance & Quality Factor',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2078 Bhadra, 2075 Ashwin, 2074 Chaitra, 2070 Chaitra',
      goal: 'Derive the steady-state amplitude of a forced oscillator and derive $Q = \\frac{\\omega_0}{\\Delta\\omega}$ in terms of bandwidth.',
      diagramId: 'ch1-resonance',
      basicPrinciple: 'Net force equals restoring + damping + external driving force $F_0\\sin\\omega t$.',
      assumptions: ['Steady-state motion has the same angular frequency $\\omega$ as the driving force.'],
      steps: [
        {
          explanation: 'Equation of motion divided by mass $m$ (with $f_0 = F_0/m$):',
          math: '\\frac{d^2x}{dt^2} + 2\\gamma\\frac{dx}{dt} + \\omega_0^2 x = f_0 \\sin\\omega t',
        },
        {
          explanation: 'Assume steady-state solution $x(t) = A\\sin(\\omega t - \\delta)$. Taking derivatives and matching coefficients of $\\sin(\\omega t - \\delta)$ and $\\cos(\\omega t - \\delta)$ gives:',
          math: 'A(\\omega_0^2 - \\omega^2) = f_0 \\cos\\delta, \\quad 2\\gamma\\omega A = f_0 \\sin\\delta',
        },
        {
          explanation: 'Squaring and adding both equations eliminates $\\delta$:',
          math: 'A = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2 \\omega^2}}',
        },
        {
          explanation: 'Power absorbed $P \\propto A^2 \\omega^2$. At half-power points $\\omega_1$ and $\\omega_2$ near resonance ($\\omega_0 + \\omega \\approx 2\\omega_0$), the denominator doubles ($\\omega_0^2 - \\omega^2 = \\pm 2\\gamma\\omega$):',
          math: '\\omega_2 - \\omega_0 \\approx \\gamma, \\quad \\omega_0 - \\omega_1 \\approx \\gamma \\implies \\Delta\\omega = \\omega_2 - \\omega_1 = 2\\gamma',
        },
        {
          explanation: 'Defining Quality factor $Q = \\frac{\\omega_0}{2\\gamma}$ gives $Q$ directly in terms of bandwidth $\\Delta\\omega$:',
          math: 'Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{f_0}{f_2 - f_1}',
        },
      ],
      finalEquation: 'A = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2}}, \\quad Q = \\frac{\\omega_0}{\\Delta\\omega}',
    },
  ],
  numericals: [
    {
      id: 'n1-1',
      title: 'Spring-Mass Velocity & Energy (Basic)',
      level: 'Basic',
      sourceNote: 'IOE 2083 Baishakh Q.2 / 2076 Ashwin Q.3',
      question: 'A spring is stretched by $5\\text{ cm}$ when a load of $1\\text{ kg}$ is suspended to its lower end (upper end is fixed). What will be the maximum velocity of the object if it is pulled down further by $5\\text{ cm}$ from the equilibrium position and then released? ($g = 9.8\\text{ m/s}^2$)',
      whatQuestionAsks: 'Find the maximum speed $v_{\\max}$ of the mass oscillating vertically in SHM.',
      givenValues: [
        { label: 'Static extension $x_0$', original: '5 cm', siValue: '0.05 m' },
        { label: 'Mass $m$', original: '1 kg', siValue: '1 kg' },
        { label: 'Amplitude $A$ (extra pull)', original: '5 cm', siValue: '0.05 m' },
      ],
      siConversionNote: 'Convert extensions from cm to meters ($\\div 100$) before computing $k$ in N/m.',
      toCalculate: 'Maximum velocity $v_{\\max}$ in m/s.',
      selectedFormula: '$k = \\frac{mg}{x_0}$, $\\omega = \\sqrt{\\frac{k}{m}}$, $v_{\\max} = \\omega A$',
      whyThisFormula: 'At equilibrium, upward spring force $kx_0$ balances weight $mg$. Once pulled further by $A$ and released, the mass executes SHM around the equilibrium point with peak speed $\\omega A$ as it passes through equilibrium.',
      steps: [
        { description: 'Find spring constant $k$ from static equilibrium:', math: 'k = \\frac{mg}{x_0} = \\frac{1 \\times 9.8}{0.05} = 196\\text{ N/m}' },
        { description: 'Compute angular frequency $\\omega$:', math: '\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{196}{1}} = 14\\text{ rad/s}' },
        { description: 'Compute maximum velocity $v_{\\max} = \\omega A$:', math: 'v_{\\max} = 14 \\times 0.05 = 0.70\\text{ m/s}' },
      ],
      finalAnswer: '$v_{\\max} = 0.70\\text{ m/s}$',
      commonMistakes: [
        'Adding static extension + pull ($10\\text{ cm}$) as amplitude! Amplitude is ONLY the displacement from the equilibrium position ($5\\text{ cm}$).',
        'Forgetting to convert cm to m.',
      ],
      patternRecognition: 'Whenever static stretch $x_0$ is given first, immediately solve $k = mg/x_0$ (or notice $\\omega = \\sqrt{g/x_0}$ directly!).',
    },
    {
      id: 'n1-2',
      title: 'Torsion Pendulum Modulus of Rigidity (Intermediate)',
      level: 'Intermediate',
      sourceNote: 'IOE 2082 Baishakh Q.2',
      question: 'A metallic disc of mass $0.5\\text{ kg}$ and radius $0.1\\text{ m}$ is suspended by a wire of length $40\\text{ cm}$ and radius $1\\text{ mm}$. The torsion oscillations of the disc are found to have a period of $2.5\\text{ s}$. Find the modulus of rigidity of the wire.',
      whatQuestionAsks: 'Calculate shear modulus (modulus of rigidity) $\\eta$ of the wire.',
      givenValues: [
        { label: 'Disc mass $M$', original: '0.5 kg', siValue: '0.5 kg' },
        { label: 'Disc radius $R$', original: '0.1 m', siValue: '0.1 m' },
        { label: 'Wire length $L$', original: '40 cm', siValue: '0.40 m' },
        { label: 'Wire radius $r$', original: '1 mm', siValue: '1 \\times 10^{-3}\\text{ m}' },
        { label: 'Time period $T$', original: '2.5 s', siValue: '2.5 s' },
      ],
      siConversionNote: 'Convert wire length cm $\\to$ m and wire radius mm $\\to$ m ($10^{-3}\\text{ m}$). Note $r^4$ amplifies unit mistakes by $10^{12}$!',
      toCalculate: 'Modulus of rigidity $\\eta$ in $\\text{N/m}^2$ (Pa).',
      selectedFormula: '$I = \\frac{1}{2}MR^2$ and $\\eta = \\frac{8\\pi I L}{T^2 r^4}$',
      whyThisFormula: 'A uniform circular disc oscillates about its central perpendicular axis ($I = \\frac{1}{2}MR^2$), and torsional period relates $I, L, r, \\eta$.',
      steps: [
        { description: 'Calculate moment of inertia of the disc:', math: 'I = \\frac{1}{2}MR^2 = \\frac{1}{2}(0.5)(0.1)^2 = 2.5 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2' },
        { description: 'Compute $r^4$:', math: 'r^4 = (1 \\times 10^{-3})^4 = 1 \\times 10^{-12}\\text{ m}^4' },
        { description: 'Substitute into $\\eta = \\frac{8\\pi I L}{T^2 r^4}$:', math: '\\eta = \\frac{8\\pi (2.5\\times 10^{-3})(0.40)}{(2.5)^2 (1\\times 10^{-12})} = \\frac{0.02513}{6.25 \\times 10^{-12}} = 4.02 \\times 10^{9}\\text{ N/m}^2' },
      ],
      finalAnswer: '$\\eta = 4.02 \\times 10^{9}\\text{ N/m}^2$',
      commonMistakes: [
        'Confusing disc radius $R$ ($0.1\\text{ m}$) with wire radius $r$ ($1\\text{ mm}$).',
        'Using diameter instead of radius, or forgetting the 4th power $r^4$.',
      ],
      patternRecognition: 'Torsion pendulum problems always have two parts: find $I$ of the suspended object, then plug into $T = 2\\pi\\sqrt{I/c}$ or $\\eta = 8\\pi I L / (T^2 r^4)$.',
    },
    {
      id: 'n1-3',
      title: 'Damped Frequency Reduction & Damping Constant (IOE Exam Level)',
      level: 'IOE Exam Level',
      sourceNote: 'IOE 2080 Bhadra Q.2 / 2081 Bhadra Q.2',
      question: 'A $0.5\\text{ kg}$ block is attached to a spring of spring constant $12.5\\text{ N/m}$. The damped frequency is $0.2\\%$ lower than the natural frequency. Calculate the damping constant $b$.',
      whatQuestionAsks: 'Find the damping constant $b$ (in $\\text{kg/s}$ or $\\text{N}\\cdot\\text{s/m}$) given a $0.2\\%$ drop in frequency.',
      givenValues: [
        { label: 'Mass $m$', original: '0.5 kg', siValue: '0.5 kg' },
        { label: 'Spring constant $k$', original: '12.5 N/m', siValue: '12.5 N/m' },
        { label: 'Damped frequency $\\omega\'$', original: '0.2% lower than $\\omega_0$', siValue: '$\\omega\' = 0.998\\,\\omega_0$' },
      ],
      siConversionNote: 'All given quantities are already in SI units.',
      toCalculate: 'Damping constant $b$ in $\\text{kg/s}$.',
      selectedFormula: '$\\omega_0 = \\sqrt{\\frac{k}{m}}$, $\\omega\' = \\sqrt{\\omega_0^2 - \\gamma^2}$, $b = 2m\\gamma$',
      whyThisFormula: 'Relates damped frequency $\\omega\'$ directly to natural frequency $\\omega_0$ and damping factor $\\gamma = b/2m$.',
      steps: [
        { description: 'Find natural angular frequency $\\omega_0$:', math: '\\omega_0 = \\sqrt{\\frac{12.5}{0.5}} = \\sqrt{25} = 5.0\\text{ rad/s}' },
        { description: 'Express $\\omega\'$ as $0.998\\,\\omega_0$ and square $\\omega\' = \\sqrt{\\omega_0^2 - \\gamma^2}$:', math: '\\gamma^2 = \\omega_0^2 - (0.998\\omega_0)^2 = \\omega_0^2 (1 - 0.996004) = 25 \\times 0.003996 = 0.0999\\text{ s}^{-2}' },
        { description: 'Take square root to find $\\gamma$:', math: '\\gamma = \\sqrt{0.0999} = 0.3161\\text{ s}^{-1}' },
        { description: 'Find $b = 2m\\gamma$:', math: 'b = 2(0.5)(0.3161) = 0.316\\text{ kg/s}' },
      ],
      finalAnswer: '$b = 0.316\\text{ N}\\cdot\\text{s/m}$',
      commonMistakes: [
        'Setting $\\omega\' = 0.2\\,\\omega_0$ instead of $(1 - 0.002)\\omega_0 = 0.998\\,\\omega_0$.',
        'Reporting $\\gamma$ instead of $b = 2m\\gamma$.',
      ],
      patternRecognition: 'Percentage frequency reduction ($p\\%$) always translates to $\\omega\' = (1 - p/100)\\omega_0$; for LCR circuits, replace $b$ with $R$ and $m$ with $L$.',
    },
  ],
  theoryQuestions: [
    {
      id: 't1-1',
      category: 'Difference Between',
      marks: 4,
      question: 'Differentiate between free oscillation and damped oscillation.',
      answer: ['Key structural and energetic differences are summarized below:'],
      comparisonTable: {
        leftHeader: 'Free Oscillation',
        rightHeader: 'Damped Oscillation',
        rows: [
          ['Occurs when no resistive/dissipative force acts on the oscillating body.', 'Occurs in the presence of a velocity-dependent resistive force ($-bv$).'],
          ['Amplitude remains constant indefinitely.', 'Amplitude decreases exponentially with time ($A_0 e^{-\\gamma t}$).'],
          ['Total mechanical energy stays conserved ($E = \\text{constant}$).', 'Total energy decays exponentially ($E = E_0 e^{-2\\gamma t}$), dissipated as heat.'],
          ['Frequency equals natural frequency $\\omega_0 = \\sqrt{k/m}$.', 'Damped frequency is lower: $\\omega\' = \\sqrt{\\omega_0^2 - \\gamma^2} < \\omega_0$.'],
        ],
      },
    },
    {
      id: 't1-2',
      category: 'Difference Between',
      marks: 4,
      question: 'Compare bar pendulum and torsion pendulum.',
      answer: ['Comparison of physical mechanism and dependencies:'],
      comparisonTable: {
        leftHeader: 'Bar (Physical) Pendulum',
        rightHeader: 'Torsion Pendulum',
        rows: [
          ['Restoring torque is provided by gravity ($-mgl\\sin\\theta$).', 'Restoring torque is provided by elastic twist of wire ($-c\\theta$).'],
          ['Oscillates in a vertical plane.', 'Oscillates in a horizontal plane.'],
          ['SHM holds only for small angular amplitudes ($\\sin\\theta \\approx \\theta$).', 'Strictly angular SHM even for large twist angles.'],
          ['Time period depends on $g$: $T = 2\\pi\\sqrt{\\frac{k^2+l^2}{lg}}$.', 'Time period is independent of $g$: $T = 2\\pi\\sqrt{I/c}$.'],
        ],
      },
    },
    {
      id: 't1-3',
      category: 'Short Answer',
      marks: 2,
      question: 'Why does a torsion pendulum remain strictly simple harmonic even when the angular amplitude is large?',
      answer: [
        'In a simple or bar pendulum, restoring torque is $-mgl\\sin\\theta$, which is linear only for small $\\theta$ ($\\sin\\theta \\approx \\theta$). In a torsion pendulum, the wire obeys Hooke\'s law in shear: restoring torque $\\tau = -c\\theta$ is exactly proportional to $\\theta$ for all angles within the elastic limit.',
      ],
    },
    {
      id: 't1-4',
      category: 'Short Answer',
      marks: 2,
      question: 'Define relaxation time and quality factor ($Q$). How are they related?',
      answer: [
        'Relaxation time ($\\tau$) is the time taken for the total energy of a damped oscillator to drop to $1/e$ (about $36.8\\%$) of its initial value: $\\tau = \\frac{1}{2\\gamma} = \\frac{m}{b}$.',
        'Quality factor ($Q$) measures the sharpness of resonance and equals $2\\pi$ times the ratio of energy stored to energy lost per cycle: $Q = \\omega_0 \\tau = \\frac{\\omega_0}{2\\gamma} = \\frac{\\omega_0}{\\Delta\\omega}$.',
      ],
    },
  ],
};
