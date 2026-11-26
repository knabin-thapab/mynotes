import { ChapterData } from '../../types/textbook';

export const ch5Electrostatics: ChapterData = {
  id: 5,
  slug: 'electrostatics',
  numberLabel: 'Chapter 5',
  title: 'Electrostatics',
  hours: 8,
  priorityNote: 'High Exam Weightage · 10–15 Marks Typical (Dipole/Quadrupole/Ring/Cylindrical Capacitor + Dielectrics)',
  overview:
    'Electric dipole & linear quadrupole fields/potentials, dipole in external field, ring and disc of charge (field & potential), cylindrical capacitor, RC charging & discharging, dielectrics & Gauss\'s law (E, P, D), and high-intensity electrostatic applications (xerography, inkjet, electrostatic precipitator) & hazards.',
  syllabusTopics: [
    'Electric field due to dipole (axial & equatorial) & dipole in external field',
    'Electric field & potential due to linear electric quadrupole',
    'Electric field & potential due to ring of charge and disc of charge',
    'Potential due to electric dipole & continuous charge distributions',
    'Cylindrical capacitor & Charging/discharging of capacitor',
    'Capacitor with dielectrics & Gauss\'s law in dielectrics',
    'High-intensity electrostatic fields: xerography, inkjet, precipitation, uses & hazards',
  ],
  diagramIds: ['ch5-dipole-quadrupole', 'ch5-ring-disc', 'ch5-rc-curves'],
  topics: [
    {
      id: 'ch5-dipole-quadrupole',
      code: '5.1.1 – 5.1.3, 5.2.1 – 5.2.2',
      title: 'Electric Dipole, Linear Quadrupole & Dipole in External Field',
      basicUnderstanding:
        'An electric dipole is a pair of equal and opposite charges ($+q$ and $-q$) separated by a small gap $2a$, like a polar water molecule. Because the charges nearly cancel from afar, its field drops faster ($1/r^3$) than a single point charge ($1/r^2$). Place two opposite dipoles back-to-back ($+q, -2q, +q$) and you get a linear electric quadrupole—its cancellation is even stronger, dropping as $1/r^4$!',
      realLifeExample:
        'Microwave ovens spin polar $\\text{H}_2\\text{O}$ dipoles back and forth via torque $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ to heat food; $\\text{CO}_2$ has zero dipole moment but a strong linear electric quadrupole moment.',
      examDefinition:
        'An electric dipole consists of two equal and opposite point charges $+q$ and $-q$ separated by a small distance $2a$, characterized by dipole moment $\\vec{p} = q(2\\vec{a})$ directed from $-q$ to $+q$. A linear electric quadrupole consists of two collinear anti-parallel dipoles ($+q, -2q, +q$ spaced by $a$), characterized by quadrupole moment $Q = 2qa^2$.',
      physicalMeaning:
        'In a uniform electric field $\\vec{E}$, $+q$ and $-q$ feel equal opposite forces, so net force is zero, but they form a twisting couple $\\tau = pE\\sin\\theta$ that aligns $\\vec{p}$ along $\\vec{E}$ (minimum potential energy $U = -\\vec{p}\\cdot\\vec{E}$). For continuous charge distributions, we integrate $dV = \\frac{dq}{4\\pi\\varepsilon_0 r}$ and $d\\vec{E} = \\frac{dq}{4\\pi\\varepsilon_0 r^2}\\hat{r}$.',
      diagramIds: ['ch5-dipole-quadrupole'],
      formulas: [
        {
          id: 'f5-1',
          name: 'Electric Dipole Field, Potential, Torque & Energy',
          latex: 'E_{\\text{axial}} = \\frac{2p}{4\\pi\\varepsilon_0 r^3}, \\quad E_{\\text{eq}} = \\frac{p}{4\\pi\\varepsilon_0 r^3}, \\quad V(r,\\theta) = \\frac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2}, \\quad \\tau = pE\\sin\\theta, \\quad U = -pE\\cos\\theta',
          symbols: [
            { symbol: 'p = 2qa', meaning: 'Electric dipole moment', unit: 'C·m' },
            { symbol: 'r', meaning: 'Distance from dipole center (r ≫ a)', unit: 'm' },
            { symbol: '\\tau', meaning: 'Torque on dipole in external field E', unit: 'N·m' },
            { symbol: 'U', meaning: 'Potential energy of dipole (U = 0 at θ = 90°)', unit: 'J' },
          ],
          calculates: 'Short dipole field/potential, maximum torque ($\\theta = 90^\\circ$), and work done rotating dipole.',
          whenToUse: 'Use for dipole problems; notice $E_{\\text{axial}} = 2 E_{\\text{equatorial}}$ at equal distances.',
          questionCue: 'Keywords: "electric dipole", "maximum torque", "axial line", "equatorial line".',
        },
        {
          id: 'f5-2',
          name: 'Linear Electric Quadrupole (Axial Line)',
          latex: 'V_{\\text{quad}} = \\frac{Q}{4\\pi\\varepsilon_0 r^3}, \\qquad E_{\\text{quad}} = -\\frac{dV}{dr} = \\frac{3Q}{4\\pi\\varepsilon_0 r^4}, \\qquad Q = 2qa^2',
          symbols: [
            { symbol: 'Q = 2qa^2', meaning: 'Electric quadrupole moment', unit: 'C·m²' },
          ],
          calculates: 'Axial potential ($\\propto r^{-3}$) and axial field ($\\propto r^{-4}$) of a linear quadrupole.',
          whenToUse: 'Use for far-field ($r \\gg a$) quadrupole problems.',
          questionCue: 'Keywords: "linear electric quadrupole", "quadrupole moment", "proportional to r^-3 or r^-4".',
        },
      ],
      ioeExample: {
        question: '(IOE 2083 Baishakh Q.10 / 2076 Ashwin Q.10) An electric dipole consists of charges $+10\\,\\mu\\text{C}$ and $-10\\,\\mu\\text{C}$ separated by $1\\text{ mm}$. Find the maximum torque experienced in a uniform electric field of intensity $400\\text{ V/cm}$.',
        given: ['$q = 10\\,\\mu\\text{C} = 10^{-5}\\text{ C}$', '$2a = 1\\text{ mm} = 10^{-3}\\text{ m}$', '$E = 400\\text{ V/cm} = 4\\times 10^4\\text{ V/m}$'],
        toFind: 'Maximum torque $\\tau_{\\max}$',
        formulaUsed: '$p = q(2a)$ and $\\tau_{\\max} = pE\\sin 90^\\circ = pE$',
        steps: [
          'Convert $E$: $400\\text{ V/cm} = \\frac{400\\text{ V}}{0.01\\text{ m}} = 4\\times 10^4\\text{ V/m}$.',
          'Calculate dipole moment: $p = (10^{-5}\\text{ C})(10^{-3}\\text{ m}) = 10^{-8}\\text{ C}\\cdot\\text{m}$.',
          '$\\tau_{\\max} = pE = (10^{-8})(4\\times 10^4) = 4 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.',
        ],
        finalAnswer: '$\\tau_{\\max} = 4 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$',
      },
      examPoints: [
        'At every point on the equatorial perpendicular bisector ($\\theta = 90^\\circ$), $V = 0$, so zero work is done moving a test charge along it.',
        'Watch V/cm to V/m conversion: $1\\text{ V/cm} = 100\\text{ V/m}$!',
      ],
    },
    {
      id: 'ch5-ring-disc',
      code: '5.1.4, 5.2.3',
      title: 'Charged Ring & Charged Disc (Electric Field and Potential)',
      basicUnderstanding:
        'Instead of a single point charge, real objects spread charge over rings or flat discs. By slicing a charged ring into tiny dots $dq$, every point on the ring sits at the exact same distance $\\sqrt{R^2 + x^2}$ from an axial point $P$. For a solid flat disc, we simply slice it into nested concentric rings of radius $r$ and integrate from $0$ to $R$!',
      realLifeExample:
        'Circular electrodes in particle accelerators, capacitive touch-screen pads, and charged plastic discs in electrostatics labs.',
      examDefinition:
        'A continuous charge distribution is characterized by linear ($\\lambda = dq/dl$), surface ($\\sigma = dq/dA$), or volume ($\\rho = dq/dV$) charge density. Using symmetry and superposition, the axial field and potential of rings and discs are integrated over all charge elements.',
      physicalMeaning:
        'At the center of a charged ring ($x=0$), opposite ring elements push radially outward in all directions and cancel completely ($E=0$), while scalar potentials add constructively ($V = \\frac{q}{4\\pi\\varepsilon_0 R}$). Moving away along $x$, $E$ rises to a peak at $x = \\frac{R}{\\sqrt{2}}$ and then falls off like a point charge ($1/x^2$) at $x \\gg R$. For an infinite sheet ($R \\to \\infty$), the disc field becomes uniform: $E = \\frac{\\sigma}{2\\varepsilon_0}$.',
      diagramIds: ['ch5-ring-disc'],
      formulas: [
        {
          id: 'f5-3',
          name: 'Charged Ring (Total Charge q, Radius R)',
          latex: 'E_{\\text{ring}} = \\frac{q x}{4\\pi\\varepsilon_0 (R^2 + x^2)^{3/2}}, \\quad V_{\\text{ring}} = \\frac{q}{4\\pi\\varepsilon_0 \\sqrt{R^2 + x^2}}, \\quad E_{\\max} \\text{ at } x = \\pm\\frac{R}{\\sqrt{2}}',
          symbols: [
            { symbol: 'R', meaning: 'Radius of charged ring', unit: 'm' },
            { symbol: 'x', meaning: 'Axial distance from center of ring', unit: 'm' },
          ],
          calculates: 'Axial field and potential of a circular ring, and location of peak field.',
          whenToUse: 'Use for uniformly charged rings or circular plastic loops.',
          questionCue: 'Also remember $\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$ when potential $V(x,y,z)$ is given!',
        },
        {
          id: 'f5-4',
          name: 'Uniformly Charged Disc (Surface Density σ, Radius R)',
          latex: 'E_{\\text{disc}} = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2 + x^2}}\\right), \\qquad V_{\\text{disc}} = \\frac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2 + x^2} - x\\right)',
          symbols: [
            { symbol: '\\sigma', meaning: 'Uniform surface charge density (Q / πR²)', unit: 'C/m²' },
          ],
          calculates: 'Axial field and potential of a flat circular disc.',
          whenToUse: 'Use for flat circular discs; as $R \\to \\infty$, $E_{\\text{disc}} \\to \\frac{\\sigma}{2\\varepsilon_0}$ (infinite sheet!).',
          questionCue: 'For $x \\gg R$, binomial expansion reduces $E_{\\text{disc}} \\to \\frac{\\sigma \\pi R^2}{4\\pi\\varepsilon_0 x^2} = \\frac{Q}{4\\pi\\varepsilon_0 x^2}$ (point charge).',
        },
      ],
      simpleExample: {
        question: '(IOE 2082 Shrawan Q.10) The potential at any point due to charge is $V = 2x^2 y$. Determine the acceleration gained by an electron along the $x$-direction at point $(-1, 2)$.',
        given: ['$V = 2x^2 y$', 'Point $(-1, 2)$', '$e = -1.6\\times 10^{-19}\\text{ C}$', '$m_e = 9.1\\times 10^{-31}\\text{ kg}$'],
        toFind: 'Acceleration $a_x$ of electron at $(-1, 2)$',
        formulaUsed: '$E_x = -\\frac{\\partial V}{\\partial x}$ and $a_x = \\frac{F_x}{m_e} = \\frac{q E_x}{m_e}$',
        steps: [
          '$E_x = -\\frac{\\partial}{\\partial x}(2x^2 y) = -4xy$',
          'At $(-1, 2)$: $E_x = -4(-1)(2) = +8\\text{ V/m}$',
          'Force on electron ($q = -e$): $F_x = (-1.6\\times 10^{-19})(8) = -1.28\\times 10^{-18}\\text{ N}$',
          '$a_x = \\frac{-1.28\\times 10^{-18}}{9.1\\times 10^{-31}} = -1.407\\times 10^{12}\\text{ m/s}^2$ (along $-x$ direction)',
        ],
        finalAnswer: '$a_x = -1.41 \\times 10^{12}\\text{ m/s}^2$',
      },
      examPoints: [
        'For a charged ring, $E$ is maximum at $x = \\pm \\frac{R}{\\sqrt{2}}$ with value $E_{\\max} = \\frac{q}{6\\sqrt{3}\\pi\\varepsilon_0 R^2}$.',
      ],
    },
    {
      id: 'ch5-capacitors-dielectrics',
      code: '5.3.1 – 5.3.4',
      title: 'Cylindrical Capacitor, RC Circuits, Dielectrics & High-Intensity Applications',
      basicUnderstanding:
        'A coaxial cable is literally a cylindrical capacitor: an inner metal wire inside an outer metal sheath separated by plastic insulation. When connected to a battery through a resistor, charge builds up smoothly (not instantly) over time constant $\\tau = RC$. Sliding an insulating dielectric slab between capacitor plates reduces the internal electric field via bound surface dipoles—boosting capacitance by factor $k$! At ultra-high electric fields, air ionizes (corona discharge), powering laser printers, inkjet drops, and factory smoke scrubbers—or causing dangerous lightning and sparks.',
      realLifeExample:
        'Coaxial TV/RF cables, smartphone touchscreens, xerography photocopiers, inkjet printers, and industrial electrostatic precipitators trapping chimney soot.',
      examDefinition:
        'Capacitance is $C = Q/V$. In a dielectric medium of dielectric constant $k$, Gauss\'s law takes the form $\\oint \\vec{D}\\cdot d\\vec{A} = q_{\\text{free}}$, where electric displacement $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = k\\varepsilon_0\\vec{E}$ and $\\vec{P}$ is polarization (bound dipole moment per unit volume).',
      physicalMeaning:
        'External field $\\vec{E}_0$ stretches neutral dielectric molecules, creating bound surface charge density $\\sigma_b = P$ that opposes $\\vec{E}_0$, reducing net field inside to $E = E_0/k$ and raising capacitance $C = k C_0$. In high-intensity electrostatic fields ($E \\sim 3\\times 10^6\\text{ V/m}$ in air), sharp tips concentrate charge density and ionize surrounding air molecules.',
      diagramIds: ['ch5-rc-curves'],
      formulas: [
        {
          id: 'f5-5',
          name: 'Cylindrical Capacitor & RC Charging/Discharging',
          latex: 'C = \\frac{2\\pi\\varepsilon_0 k L}{\\ln(b/a)}, \\qquad q_{\\text{chg}}(t) = C\\mathcal{E}\\left(1 - e^{-t/RC}\\right), \\qquad q_{\\text{dis}}(t) = Q_0 e^{-t/RC}',
          symbols: [
            { symbol: 'a, b', meaning: 'Inner and outer cylinder radii', unit: 'm' },
            { symbol: 'L', meaning: 'Length of coaxial cylinders', unit: 'm' },
            { symbol: '\\tau = RC', meaning: 'Capacitive time constant', unit: 's' },
          ],
          calculates: 'Coaxial capacitance or instantaneous charge/current/stored energy $U = \\frac{q^2}{2C}$.',
          whenToUse: 'Use for coaxial cables or RC transient decay problems.',
          questionCue: 'Note: Stored energy $U \\propto q^2$, so when $U$ drops to $1/4$ of initial value, $q$ drops to $1/2$ ($e^{-t/RC} = 1/2 \\implies t = RC\\ln 2$). When $U$ drops to $1/8$, $t = \\frac{3}{2}RC\\ln 2$!',
        },
        {
          id: 'f5-6',
          name: 'Three Electric Vectors (E, D, P) & Energy Density',
          latex: '\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = k\\varepsilon_0\\vec{E}, \\quad E = \\frac{V}{d}, \\quad q_{\\text{free}} = CV, \\quad q_{\\text{induced}} = q_{\\text{free}}\\left(1 - \\frac{1}{k}\\right), \\quad u_E = \\frac{1}{2}k\\varepsilon_0 E^2',
          symbols: [
            { symbol: 'D', meaning: 'Electric displacement magnitude ($\\sigma_{\\text{free}} = q_{\\text{free}} / A$)', unit: 'C/m²' },
            { symbol: 'P', meaning: 'Polarization vector magnitude ($\\sigma_{\\text{induced}} = q_{\\text{ind}} / A$)', unit: 'C/m²' },
            { symbol: 'k', meaning: 'Dielectric constant (relative permittivity $\\varepsilon_r$)', unit: 'unitless' },
          ],
          calculates: 'Free charge, induced bound charge, field $E$, displacement $D$, and polarization $P$.',
          whenToUse: 'Use for parallel-plate capacitors filled with dielectric slab.',
          questionCue: 'Very frequent IOE 4-part numerical (2083 Baishakh Q.11, 2076 Chaitra Q.10)!',
        },
      ],
      ioeExample: {
        question: '(IOE 2083 Baishakh Q.11) A parallel plate capacitor has a capacitance of $110\\text{ pF}$, with plate area $90\\text{ cm}^2$, filled with a dielectric of constant $k = 5.5$. A potential difference of $50\\text{ V}$ is maintained. Determine (i) electric field strength in dielectric, (ii) free charge, (iii) induced surface charge, and (iv) magnitude of polarization vector.',
        given: ['$C = 110\\text{ pF} = 1.1\\times 10^{-10}\\text{ F}$', '$A = 90\\text{ cm}^2 = 9.0\\times 10^{-3}\\text{ m}^2$', '$k = 5.5$', '$V = 50\\text{ V}$', '$\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$'],
        toFind: '(i) $E$, (ii) $q_f$, (iii) $q_i$, (iv) $P$',
        formulaUsed: '$C = \\frac{k\\varepsilon_0 A}{d}$, $E = \\frac{V}{d}$, $q_f = CV$, $q_i = q_f(1 - 1/k)$, $P = \\frac{q_i}{A}$',
        steps: [
          'First find plate separation $d = \\frac{k\\varepsilon_0 A}{C} = \\frac{5.5 \\times 8.854\\times 10^{-12} \\times 9\\times 10^{-3}}{1.1\\times 10^{-10}} = 3.984\\times 10^{-3}\\text{ m}$ ($3.98\\text{ mm}$).',
          '(i) Electric field: $E = \\frac{V}{d} = \\frac{50}{3.984\\times 10^{-3}} = 1.255 \\times 10^4\\text{ V/m}$.',
          '(ii) Free charge: $q_f = CV = (1.1\\times 10^{-10})(50) = 5.5 \\times 10^{-9}\\text{ C}$ ($5.5\\text{ nC}$).',
          '(iii) Induced charge: $q_i = q_f\\left(1 - \\frac{1}{k}\\right) = 5.5\\times 10^{-9}\\left(1 - \\frac{1}{5.5}\\right) = 4.5 \\times 10^{-9}\\text{ C}$ ($4.5\\text{ nC}$).',
          '(iv) Polarization vector: $P = \\frac{q_i}{A} = \\frac{4.5\\times 10^{-9}}{9.0\\times 10^{-3}} = 5.0 \\times 10^{-7}\\text{ C/m}^2$ (Check: $\\varepsilon_0(k-1)E = 8.854\\times 10^{-12}(4.5)(1.255\\times 10^4) = 5.0\\times 10^{-7}\\text{ C/m}^2$).',
        ],
        finalAnswer: '(i) $E = 1.255\\times 10^4\\text{ V/m}$, (ii) $q_f = 5.5\\text{ nC}$, (iii) $q_i = 4.5\\text{ nC}$, (iv) $P = 5.0\\times 10^{-7}\\text{ C/m}^2$',
      },
      examPoints: [
        'Xerography: Photoconducting selenium drum holds positive static charge in dark, discharges where light reflects off white paper, attracts negatively charged black toner to dark text, transfers to paper, and fuses with heat.',
        'Inkjet Printing: Tiny ink droplets pass a charging electrode, get deflected proportionally by high-voltage deflection plates onto exact paper coordinates.',
        'Electrostatic Precipitator: High-voltage central wire ($\\sim 50\\text{ kV}$) ionizes flue gas; soot/ash particles acquire charge and stick to grounded collector plates—removing $>99\\%$ of industrial particulate smoke.',
        'Hazards: Dielectric breakdown, flammable fuel-vapor sparks (fuel trucks use grounding chains), lightning strikes, and ESD damage to CMOS computer chips.',
      ],
    },
  ],
  derivations: [
    {
      id: 'd5-charged-ring',
      title: 'Electric Field Intensity on Axial Line of Uniformly Charged Ring & Peak Field',
      marks: 5,
      examFrequencyNote: 'TOP IOE DERIVATION: 2083 Baishakh, 2082 Shrawan, 2082 Baishakh, 2081 Bhadra, 2080 Bhadra',
      goal: 'Derive $E = \\frac{qx}{4\\pi\\varepsilon_0(R^2 + x^2)^{3/2}}$ and prove $E$ is maximum at $x = \\pm R/\\sqrt{2}$.',
      diagramId: 'ch5-ring-disc',
      basicPrinciple: 'Coulomb\'s law for infinitesimal charge element $dq$ + symmetry cancellation of perpendicular components.',
      assumptions: ['Charge $q$ is uniformly distributed along a thin circular ring of radius $R$.'],
      steps: [
        {
          explanation: 'Consider an element of length $dl$ carrying charge $dq$. Distance to axial point $P(x)$ is $r = \\sqrt{R^2 + x^2}$. Field magnitude due to $dq$ is:',
          math: 'dE = \\frac{1}{4\\pi\\varepsilon_0} \\frac{dq}{r^2} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{dq}{R^2 + x^2}',
        },
        {
          explanation: 'Resolve $d\\vec{E}$ into axial ($dE\\cos\\theta$) and radial ($dE\\sin\\theta$) components. For every element $dq$, a diametrically opposite element cancels $dE\\sin\\theta$. Only axial components sum up:',
          math: 'E = \\int dE\\cos\\theta = \\int \\frac{1}{4\\pi\\varepsilon_0}\\frac{dq}{R^2 + x^2} \\cdot \\frac{x}{\\sqrt{R^2 + x^2}}',
        },
        {
          explanation: 'Since $x$ and $R$ are constant for all elements around the ring, pull them outside and integrate $\\int dq = q$:',
          math: 'E = \\frac{qx}{4\\pi\\varepsilon_0(R^2 + x^2)^{3/2}}',
        },
        {
          explanation: 'To locate maximum $E$, differentiate with respect to $x$ and set $\\frac{dE}{dx} = 0$:',
          math: '\\frac{dE}{dx} = \\frac{q}{4\\pi\\varepsilon_0}\\left[(R^2 + x^2)^{-3/2} - \\frac{3}{2}x(2x)(R^2 + x^2)^{-5/2}\\right] = 0',
        },
        {
          explanation: 'Simplify bracket $(R^2 + x^2) - 3x^2 = 0$:',
          math: 'R^2 - 2x^2 = 0 \\implies x = \\pm\\frac{R}{\\sqrt{2}}',
        },
      ],
      finalEquation: 'E = \\frac{qx}{4\\pi\\varepsilon_0(R^2 + x^2)^{3/2}}, \\qquad E_{\\max} \\text{ at } x = \\pm\\frac{R}{\\sqrt{2}}',
    },
    {
      id: 'd5-quadrupole',
      title: 'Electric Potential & Field on Axial Line of Linear Electric Quadrupole',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2083 Baishakh, 2082 Shrawan, 2082 Baishakh, 2080 Bhadra, 2080 Baishakh',
      goal: 'Derive $V = \\frac{Q}{4\\pi\\varepsilon_0 r^3}$ and $E = \\frac{3Q}{4\\pi\\varepsilon_0 r^4}$ for a linear quadrupole at large distance $r \\gg a$.',
      diagramId: 'ch5-dipole-quadrupole',
      basicPrinciple: 'Scalar superposition of electric potentials from $+q$ at $+a$, $-2q$ at $0$, and $+q$ at $-a$.',
      assumptions: ['Point $P$ lies on the axis at $r \\gg a$.'],
      steps: [
        {
          explanation: 'Net potential at axial distance $r$ from the central $-2q$ charge is:',
          math: 'V = \\frac{1}{4\\pi\\varepsilon_0}\\left[\\frac{q}{r - a} - \\frac{2q}{r} + \\frac{q}{r + a}\\right]',
        },
        {
          explanation: 'Combine the fractions over common denominator $r(r^2 - a^2)$:',
          math: 'V = \\frac{q}{4\\pi\\varepsilon_0}\\left[\\frac{r(r+a) - 2(r^2 - a^2) + r(r-a)}{r(r^2 - a^2)}\\right] = \\frac{q}{4\\pi\\varepsilon_0}\\frac{2a^2}{r(r^2 - a^2)}',
        },
        {
          explanation: 'Define quadrupole moment $Q = 2qa^2$. For large distance $r \\gg a$, $r^2 - a^2 \\approx r^2$:',
          math: 'V = \\frac{Q}{4\\pi\\varepsilon_0 r^3} \\propto r^{-3}',
        },
        {
          explanation: 'Differentiate $E = -\\frac{dV}{dr}$ to obtain axial field:',
          math: 'E = -\\frac{d}{dr}\\left(\\frac{Q}{4\\pi\\varepsilon_0} r^{-3}\\right) = \\frac{3Q}{4\\pi\\varepsilon_0 r^4} \\propto r^{-4}',
        },
      ],
      finalEquation: 'V = \\frac{Q}{4\\pi\\varepsilon_0 r^3}, \\qquad E = \\frac{3Q}{4\\pi\\varepsilon_0 r^4}',
    },
    {
      id: 'd5-cylindrical-capacitor',
      title: 'Capacitance of a Cylindrical Capacitor',
      marks: 5,
      examFrequencyNote: 'Asked in IOE 2082 Baishakh, 2081 Baishakh, 2080 Bhadra, 2076 Ashwin',
      goal: 'Derive $C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$ for coaxial cylinders of radii $a < b$ and length $L$.',
      basicPrinciple: 'Steps: (1) Assume $\\pm q$, (2) Find $\\vec{E}$ via Gauss\'s law, (3) Integrate $V = -\\int_b^a \\vec{E}\\cdot d\\vec{r}$, (4) Compute $C = q/V$.',
      assumptions: ['$L \\gg b$ so fringing fields at the ends are negligible.'],
      steps: [
        {
          explanation: 'Draw a coaxial cylindrical Gaussian surface of radius $r$ ($a < r < b$) and length $L$. Flux leaves only the curved wall ($2\\pi r L$):',
          math: '\\oint \\vec{E}\\cdot d\\vec{A} = E(2\\pi r L) = \\frac{q}{\\varepsilon_0} \\implies E = \\frac{q}{2\\pi\\varepsilon_0 L r}',
        },
        {
          explanation: 'Integrate from outer plate ($b$) to inner plate ($a$) to find potential difference $V$:',
          math: 'V = -\\int_b^a E\\,dr = \\int_a^b \\frac{q}{2\\pi\\varepsilon_0 L r}\\,dr = \\frac{q}{2\\pi\\varepsilon_0 L} \\ln\\left(\\frac{b}{a}\\right)',
        },
        {
          explanation: 'Calculate capacitance $C = \\frac{q}{V}$:',
          math: 'C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}',
        },
      ],
      finalEquation: 'C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}',
    },
  ],
  numericals: [
    {
      id: 'n5-1',
      title: 'Cylindrical Capacitor Capacitance (Basic)',
      level: 'Basic',
      sourceNote: 'IOE 2079 Bhadra Q.10',
      question: 'A long cylindrical conductor has length $1\\text{ m}$ and is surrounded by a coaxial cylindrical conducting shell with inner radius double that of the inner conductor. Calculate the capacitance assuming vacuum between cylinders.',
      whatQuestionAsks: 'Find $C$ when $b = 2a$ and $L = 1\\text{ m}$.',
      givenValues: [
        { label: 'Length $L$', original: '1 m', siValue: '1 m' },
        { label: 'Radius ratio $b/a$', original: '2', siValue: '2' },
        { label: '$\\varepsilon_0$', original: '8.854 × 10⁻¹² F/m', siValue: '8.854 × 10⁻¹² F/m' },
      ],
      siConversionNote: 'All values are in SI; individual radii cancel in the ratio $\\ln(b/a) = \\ln 2$.',
      toCalculate: 'Capacitance $C$ in Farads (pF).',
      selectedFormula: '$C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$',
      whyThisFormula: 'Direct coaxial cylinder capacitance formula.',
      steps: [
        { description: 'Substitute $L = 1\\text{ m}$ and $b/a = 2$:', math: 'C = \\frac{2\\pi (8.854\\times 10^{-12})(1)}{\\ln(2)} = \\frac{5.563\\times 10^{-11}}{0.6931} = 8.026 \\times 10^{-11}\\text{ F}' },
      ],
      finalAnswer: '$C = 80.3\\text{ pF}$',
      commonMistakes: ['Using $\\log_{10}(2) = 0.301$ instead of natural logarithm $\\ln(2) = 0.6931$.'],
      patternRecognition: 'Whenever "outer radius is $N$ times inner radius" appears, only $\\ln(N)$ is needed—you don\'t need individual radii!',
    },
    {
      id: 'n5-2',
      title: 'RC Discharging Energy Decay Time Constants (Intermediate)',
      level: 'Intermediate',
      sourceNote: 'IOE 2078 Kartik Q.10 / 2070 Chaitra Q.10',
      question: 'A capacitor of capacitance $C$ is discharged through a resistor of resistance $R$. After how many time constants is the stored energy $\\frac{1}{4}$ of its initial value?',
      whatQuestionAsks: 'Find ratio $t / \\tau$ where $\\tau = RC$ when $U(t) = \\frac{1}{4}U_0$.',
      givenValues: [
        { label: 'Energy condition', original: '$U(t) = U_0 / 4$', siValue: '$U(t)/U_0 = 0.25$' },
      ],
      siConversionNote: 'Dimensionless ratio problem—no unit conversions needed.',
      toCalculate: 'Number of time constants $n = t / (RC)$.',
      selectedFormula: '$q(t) = Q_0 e^{-t/RC}$ and $U(t) = \\frac{q^2}{2C} = U_0 e^{-2t/RC}$',
      whyThisFormula: 'Energy stored is proportional to $q^2$, so its exponent has a factor of $2$.',
      steps: [
        { description: 'Write energy ratio:', math: '\\frac{U(t)}{U_0} = e^{-2t/(RC)} = \\frac{1}{4}' },
        { description: 'Take natural log on both sides:', math: '-\\frac{2t}{RC} = \\ln\\left(\\frac{1}{4}\\right) = -\\ln 4 = -2\\ln 2' },
        { description: 'Solve for $t / (RC)$:', math: '\\frac{t}{RC} = \\ln 2 \\approx 0.693' },
      ],
      finalAnswer: '$0.693$ time constants ($\\ln 2$)',
      commonMistakes: ['Writing $e^{-t/RC} = 1/4$ (which is for charge/current, NOT energy!).'],
      patternRecognition: 'Energy halves/quarters twice as fast as charge: $U(t) = U_0 e^{-2t/RC}$.',
    },
  ],
  theoryQuestions: [
    {
      id: 't5-1',
      category: 'Application',
      marks: 4,
      question: 'Explain the working principles of Xerography and Electrostatic Precipitation using high-intensity electrostatic fields.',
      answer: [
        'Xerography (Photocopier/Laser Printer): A photoconductive selenium-coated drum is uniformly positively charged in darkness. Bright light reflected from white regions of the original document discharges those areas on the drum, leaving a positive latent image corresponding to dark text. Negatively charged toner powder clings to the positive areas, transfers to positively charged paper, and is permanently fused by heated rollers.',
        'Electrostatic Precipitation: Industrial flue gas containing ash/soot passes between a negatively charged central wire at $40\\text{–}60\\text{ kV}$ and grounded metal collector plates. Corona discharge ionizes gas molecules, charging dust particles negatively, which then migrate under strong $\\vec{E}$ to the grounded plates and are shaken into collection hoppers.',
      ],
    },
  ],
};
