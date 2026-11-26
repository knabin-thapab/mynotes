import { ChapterData } from '@/src/types/textbook';

export const chapter1Data: ChapterData = {
  id: 1,
  slug: 'basic-circuits-concepts',
  numberLabel: 'Chapter 1',
  title: 'Basic Circuits Concepts',
  hours: 6,
  priorityNote: 'Foundational — 13%–18% exam weightage (Network theorems are tested every session)',
  shortDescription:
    'Current, potential, passive components (R, L, C), KVL, KCL, ideal & controlled sources, and DC network theorems.',
  syllabusOutline: [
    '1.1 Current and Potential',
    '1.2 Passive Components: Resistance, Inductance, Capacitance; Series & Parallel; KVL & KCL',
    '1.3 Signal Sources: Ideal & Non-ideal; Linearity; Controlled Sources (VCVS, CCVS, VCCS, CCCS); Gain, Transconductance, Transimpedance',
    '1.4 Network Theorems: Maximum Power Transfer, Superposition, Thevenin’s, and Norton’s Theorem',
  ],
  interactiveWidgetId: 'dc-divider',
  topics: [
    {
      id: 'ch1-1-current-potential',
      code: '1.1',
      title: 'Current and Potential (Voltage)',
      basicUnderstanding: {
        summary:
          'Think of electricity like water flowing in a pipe. Electric current ($I$) is how much charge flows past a point every second (like liters per second of water). Electric potential or voltage ($V$) is the electrical "push" or pressure difference between two points that forces the charge to move.',
        realLifeExamples: [
          {
            device: 'Mobile Phone Battery (3.7 V)',
            connection: 'Provides a steady 3.7 V electrical push between its + and - terminals to drive current through your phone processor.',
          },
          {
            device: 'Household Wall Socket (220 V)',
            connection: 'Has a much stronger electrical pressure (220 V RMS) than a battery, capable of driving high current to a heater or iron.',
          },
          {
            device: 'LED Torch',
            connection: 'When the switch closes, electrons flow from the battery negative terminal through the LED to light it up and return to the positive terminal.',
          },
        ],
      },
      technicalDefinition:
        'Electric current is defined as the time rate of flow of net electric charge through a cross-sectional area of a conductor, measured in Amperes ($\\text{A}$). Electric potential difference (voltage) between two points is the work done in moving a unit positive charge ($1\\text{ C}$) from one point to the other, measured in Volts ($\\text{V}$).',
      workingPrinciple: [
        'In metals, free electrons drift randomly when no voltage is applied, so net current is zero.',
        'When a battery or source creates a potential difference across the wire, an electric field pushes free electrons from lower potential ($-$) toward higher potential ($+$).',
        'By engineering convention, conventional current direction is taken from positive ($+$) to negative ($-$), opposite to electron flow.',
        'Current only flows in a closed loop; voltage can exist between two open terminals even when zero current flows.',
      ],
      formulas: [
        {
          name: 'Electric Current',
          expression: 'I = \\frac{Q}{t} \\quad \\text{or} \\quad i(t) = \\frac{dq}{dt}',
          symbols: [
            { symbol: 'I', meaning: 'Steady DC current', unit: 'Ampere (A)' },
            { symbol: 'Q', meaning: 'Total electric charge', unit: 'Coulomb (C)' },
            { symbol: 't', meaning: 'Time interval', unit: 'Second (s)' },
          ],
          calculates: 'Rate of charge flow past a point in a circuit.',
          whenToUse: 'When charge $Q$ and time $t$ are given, or $q(t)$ is given as a function of time.',
          examCue: 'Look for phrases like "charge of X coulombs flows in Y seconds".',
        },
        {
          name: 'Potential Difference & Power',
          expression: 'V = \\frac{W}{Q}, \\qquad P = V \\cdot I',
          symbols: [
            { symbol: 'V', meaning: 'Potential difference (voltage)', unit: 'Volt (V)' },
            { symbol: 'W', meaning: 'Energy or work done', unit: 'Joule (J)' },
            { symbol: 'P', meaning: 'Electrical power', unit: 'Watt (W)' },
          ],
          calculates: 'Energy transferred per unit charge, and rate of energy transfer (power).',
          whenToUse: 'Whenever finding energy, voltage from work, or power absorbed/delivered by an element.',
          examCue: 'Questions asking for "power dissipated" or "energy in Joules".',
        },
      ],
      diagrams: [
        {
          id: 'ch1-dc-ohm-basic',
          title: 'Fig. 1.1 — Basic Closed DC Circuit (Voltage, Current & Load)',
          caption: 'A 12 V DC battery drives a conventional current of 3 A through a 4 Ω resistive load.',
          components: [
            '12 V DC Battery: Provides constant potential difference (+ top plate, - bottom plate).',
            '4 Ω Resistor: Limits current flow and converts electrical energy into heat.',
            'Ground Symbol: Reference point defined as 0 V.',
          ],
          currentFlow:
            'Conventional current leaves the + terminal of the 12 V battery, travels right along the top wire, flows down through the 4 Ω resistor, and returns to the - terminal.',
          voltageBehavior:
            'The top node is at +12 V with respect to ground. As current passes through the 4 Ω resistor, potential drops by $I \\times R = 3 \\times 4 = 12\\text{ V}$, reaching 0 V at the bottom rail.',
          inputChangeEffect:
            'If battery voltage increases to 24 V while $R = 4\\,\\Omega$, current doubles to 6 A. If the wire is cut (open circuit), voltage remains 12 V across the battery but current drops to 0 A.',
        },
      ],
      simpleExample: {
        id: 'ch1-ex-basic-1',
        title: 'Charge & Power in a Mobile Charger',
        level: 'Basic',
        question: 'A mobile charger supplies a steady current of $2\\text{ A}$ at $5\\text{ V}$ for $30\\text{ seconds}$. Find the total charge transferred and the power delivered.',
        asking: 'Total electric charge $Q$ and electrical power $P$.',
        given: ['$I = 2\\text{ A}$', '$V = 5\\text{ V}$', '$t = 30\\text{ s}$'],
        required: 'Charge $Q$ (in Coulombs) and Power $P$ (in Watts).',
        formula: '$Q = I \\cdot t$ and $P = V \\cdot I$',
        formulaReason: 'Current is steady (DC), so total charge is current multiplied by time, and DC power is voltage times current.',
        substitution: '$Q = 2 \\times 30$, $P = 5 \\times 2$',
        steps: [
          { label: 'Calculate Charge', detail: '$Q = I \\times t = 2\\text{ A} \\times 30\\text{ s} = 60\\text{ C}$' },
          { label: 'Calculate Power', detail: '$P = V \\times I = 5\\text{ V} \\times 2\\text{ A} = 10\\text{ W}$' },
        ],
        units: 'Coulombs ($\\text{C}$) for charge; Watts ($\\text{W}$) for power.',
        finalAnswer: '$Q = 60\\text{ C}$, $P = 10\\text{ W}$',
      },
      ioeExample: {
        id: 'ch1-ex-ioe-1',
        title: 'Energy & Current from Time-Varying Charge',
        level: 'IOE Exam-Level',
        question: 'The charge entering a terminal is $q(t) = 5t^2 + 2t\\text{ mC}$, and the voltage across it is $v = 10\\text{ V}$. Find the current at $t = 2\\text{ s}$ and instantaneous power at $t = 2\\text{ s}$.',
        asking: 'Instantaneous current $i(2)$ and power $p(2)$.',
        given: ['$q(t) = (5t^2 + 2t) \\times 10^{-3}\\text{ C}$', '$v = 10\\text{ V}$', '$t = 2\\text{ s}$'],
        required: 'Current $i$ at $t=2\\text{ s}$ and power $p$ at $t=2\\text{ s}$.',
        formula: '$i(t) = \\frac{dq}{dt}$ and $p(t) = v \\cdot i(t)$',
        formulaReason: 'Charge varies with time, so instantaneous current requires differentiation with respect to time.',
        substitution: '$i(t) = \\frac{d}{dt}(5t^2 + 2t)\\text{ mA} = (10t + 2)\\text{ mA}$',
        steps: [
          { label: 'Differentiate charge', detail: '$i(t) = (10t + 2)\\text{ mA}$' },
          { label: 'Evaluate at t = 2 s', detail: '$i(2) = 10(2) + 2 = 22\\text{ mA} = 0.022\\text{ A}$' },
          { label: 'Compute instantaneous power', detail: '$p(2) = v \\cdot i(2) = 10\\text{ V} \\times 22\\text{ mA} = 220\\text{ mW} = 0.22\\text{ W}$' },
        ],
        units: 'Milliamperes ($\\text{mA}$) or Amperes ($\\text{A}$); Milliwatts ($\\text{mW}$) or Watts ($\\text{W}$).',
        finalAnswer: '$i(2) = 22\\text{ mA}$, $p(2) = 0.22\\text{ W}$',
      },
      commonMistakes: [
        {
          mistake: 'Forgetting to convert millicoulombs (mC) or milliamperes (mA) to SI base units (C, A) before multiplying by Volts.',
          correction: 'Always convert $\\text{mA} = 10^{-3}\\text{ A}$ and $\\text{k}\\Omega = 10^3\\,\\Omega$ when computing Watts or Volts.',
        },
        {
          mistake: 'Confusing current with voltage ("voltage flows through a resistor").',
          correction: 'Voltage exists ACROSS two points; current flows THROUGH a component.',
        },
      ],
    },
    {
      id: 'ch1-2-passive-kvl-kcl',
      code: '1.2',
      title: 'Passive Components, Series/Parallel, KVL & KCL',
      basicUnderstanding: {
        summary:
          'Passive components do not generate energy—they consume or store it. A Resistor ($R$) opposes current and turns energy into heat (like an electric kettle coil). An Inductor ($L$) stores energy in a magnetic field and opposes sudden changes in current. A Capacitor ($C$) stores energy in an electric field and opposes sudden changes in voltage. KVL and KCL are the two golden conservation laws for solving any DC circuit.',
        realLifeExamples: [
          {
            device: 'Ceiling Fan Regulator & Heater Coil (Resistor)',
            connection: 'Heater coils use resistance to turn electrical energy into heat; resistors inside electronics limit LED current.',
          },
          {
            device: 'Tubelight Choke / Motor Winding (Inductor)',
            connection: 'A coiled copper wire creates a magnetic field when current passes through it.',
          },
          {
            device: 'Ceiling Fan Capacitor & Phone Charger Filter (Capacitor)',
            connection: 'Stores electric charge briefly to smooth out voltage ripples or help motors start.',
          },
        ],
      },
      technicalDefinition:
        'Resistance ($R$, in $\\Omega$) opposes current flow ($V = IR$). Inductance ($L$, in $\\text{H}$) opposes change in current ($v = L\\frac{di}{dt}$). Capacitance ($C$, in $\\text{F}$) opposes change in voltage ($i = C\\frac{dv}{dt}$). Kirchhoff’s Current Law (KCL) states that the algebraic sum of currents entering a node is zero. Kirchhoff’s Voltage Law (KVL) states that the algebraic sum of voltages around any closed loop is zero.',
      workingPrinciple: [
        'In steady-state DC: an ideal Inductor acts as a SHORT CIRCUIT ($v_L = 0$ because $\\frac{di}{dt} = 0$), and an ideal Capacitor acts as an OPEN CIRCUIT ($i_C = 0$ because $\\frac{dv}{dt} = 0$).',
        'Series Combination: Components share the same current ($I$); total resistance adds ($R_{\\text{eq}} = R_1 + R_2 + \\dots$), while voltage divides proportionally.',
        'Parallel Combination: Components share the same voltage ($V$); reciprocals add ($\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$), while current divides inversely.',
        'KCL enforces conservation of electric charge at every junction node: $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$.',
        'KVL enforces conservation of energy around every closed mesh/loop: $\\sum V_{\\text{rises}} = \\sum V_{\\text{drops}}$.',
      ],
      formulas: [
        {
          name: "Ohm's Law & Passive Elements",
          expression: 'V = I R, \\qquad v_L = L\\frac{di}{dt}, \\qquad i_C = C\\frac{dv}{dt}',
          symbols: [
            { symbol: 'R', meaning: 'Resistance', unit: 'Ohm (Ω)' },
            { symbol: 'L', meaning: 'Inductance', unit: 'Henry (H)' },
            { symbol: 'C', meaning: 'Capacitance', unit: 'Farad (F)' },
          ],
          calculates: 'Voltage-current relationship for R, L, and C.',
          whenToUse: 'Use $V=IR$ in every resistive branch; remember $L$ shorts and $C$ opens in steady DC.',
          examCue: 'Any DC circuit with resistors and batteries.',
        },
        {
          name: 'Series & Parallel Equivalents (R, L, C)',
          expression: 'R_{\\text{series}} = R_1 + R_2, \\quad R_{\\text{parallel}} = \\frac{R_1 R_2}{R_1 + R_2}, \\quad C_{\\text{series}} = \\frac{C_1 C_2}{C_1 + C_2}, \\quad C_{\\text{parallel}} = C_1 + C_2',
          symbols: [
            { symbol: 'R_{\\text{eq}}', meaning: 'Equivalent resistance', unit: 'Ω' },
            { symbol: 'C_{\\text{eq}}', meaning: 'Equivalent capacitance', unit: 'F' },
          ],
          calculates: 'Combined resistance (or inductance, which follows the same rule as R) and capacitance.',
          whenToUse: 'Whenever reducing a ladder or series-parallel network.',
          examCue: 'Notice carefully: Capacitors combine OPPOSITE to resistors!',
        },
        {
          name: 'Voltage & Current Divider Rules',
          expression: 'V_1 = V_{\\text{total}} \\frac{R_1}{R_1 + R_2}, \\qquad I_1 = I_{\\text{total}} \\frac{R_2}{R_1 + R_2}',
          symbols: [
            { symbol: 'V_1', meaning: 'Voltage across series resistor R1', unit: 'V' },
            { symbol: 'I_1', meaning: 'Current in parallel branch R1', unit: 'A' },
          ],
          calculates: 'Branch voltage in a 2-resistor series circuit, or branch current in a 2-resistor parallel circuit.',
          whenToUse: 'Fastest way to find voltage or current without solving full KVL/KCL equations.',
          examCue: 'Note the opposite numerator ($R_2$) in Current Divider!',
        },
      ],
      diagrams: [
        {
          id: 'ch1-series-resistors',
          title: 'Fig. 1.2 — Series Resistors & Voltage Division',
          caption: 'A 24 V source drives the same 2 A current through R1 = 2 Ω, R2 = 4 Ω, and R3 = 6 Ω.',
          components: [
            '24 V DC Battery: Total supply voltage.',
            'R1 (2 Ω), R2 (4 Ω), R3 (6 Ω): Connected end-to-end along one path.',
          ],
          currentFlow: 'Only one closed path exists, so $I = \\frac{24}{2+4+6} = 2\\text{ A}$ flows identically through every resistor.',
          voltageBehavior: 'Total 24 V divides across each resistor: $V_1 = 4\\text{ V}$, $V_2 = 8\\text{ V}$, $V_3 = 12\\text{ V}$ ($4+8+12=24\\text{ V}$).',
          inputChangeEffect: 'If R3 is removed (open circuit), current everywhere drops immediately to 0 A.',
        },
        {
          id: 'ch1-parallel-resistors',
          title: 'Fig. 1.3 — Parallel Resistors & Current Division',
          caption: 'R1 = 4 Ω and R2 = 12 Ω share the same 12 V across nodes A and B.',
          components: [
            '12 V DC Source connected directly across nodes A and B.',
            'R1 (4 Ω) and R2 (12 Ω) in parallel branches.',
          ],
          currentFlow: 'Total current $I = 4\\text{ A}$ splits at node A: $I_1 = 12/4 = 3\\text{ A}$ takes the easier 4 Ω path, while $I_2 = 12/12 = 1\\text{ A}$ takes the 12 Ω path.',
          voltageBehavior: 'Both branches have full 12 V across them.',
          inputChangeEffect: 'Disconnecting R2 stops $I_2$, but R1 still receives full 12 V and continues carrying 3 A.',
        },
        {
          id: 'ch1-kvl-loop',
          title: 'Fig. 1.4 — Kirchhoff’s Voltage Law (KVL) Loop',
          caption: 'Walking clockwise around the loop: $+20\\text{ V} - 8\\text{ V} - 12\\text{ V} = 0$.',
          components: ['20 V Source', 'R1 = 4 Ω (8 V drop)', 'R2 = 6 Ω (12 V drop)'],
          currentFlow: 'Loop current $I = 20 / (4 + 6) = 2\\text{ A}$ clockwise.',
          voltageBehavior: 'The +20 V rise from the battery equals the sum of voltage drops ($8 + 12 = 20\\text{ V}$).',
          inputChangeEffect: 'Increasing R2 increases its voltage drop and reduces the loop current.',
        },
        {
          id: 'ch1-kcl-node',
          title: 'Fig. 1.5 — Kirchhoff’s Current Law (KCL) at Node N',
          caption: 'Currents entering ($5 + 2 = 7\\text{ A}$) equal currents leaving ($3 + 4 = 7\\text{ A}$).',
          components: ['Junction Node N connecting 4 wires.'],
          currentFlow: '$I_1$ and $I_2$ flow into node N; $I_3$ and $I_4$ flow out of node N.',
          voltageBehavior: 'All wires meeting at Node N share a single common node voltage $V_N$.',
          inputChangeEffect: 'If $I_1$ increases to 6 A while $I_2, I_3$ stay fixed, $I_4$ must increase to 5 A.',
        },
      ],
      simpleExample: {
        id: 'ch1-ex-sp-1',
        title: 'Step-by-Step Series-Parallel Circuit Reduction',
        level: 'Basic',
        question: 'A $24\\text{ V}$ battery feeds $R_1 = 2\\,\\Omega$ in series with a parallel combination of $R_2 = 6\\,\\Omega$ and $R_3 = 3\\,\\Omega$. Find the total current $I$ and current through $R_2$.',
        asking: 'Total circuit current $I$ and branch current $I_2$ through $6\\,\\Omega$.',
        given: ['$V = 24\\text{ V}$', '$R_1 = 2\\,\\Omega$', '$R_2 = 6\\,\\Omega$', '$R_3 = 3\\,\\Omega$'],
        required: '$I$ and $I_2$.',
        formula: '$R_{23} = \\frac{R_2 R_3}{R_2 + R_3}$, $R_{\\text{eq}} = R_1 + R_{23}$, $I = \\frac{V}{R_{\\text{eq}}}$',
        formulaReason: 'First combine the parallel pair $R_2 \\parallel R_3$, then add the series resistor $R_1$ to get total resistance.',
        substitution: '$R_{23} = \\frac{6 \\times 3}{6 + 3}$, $R_{\\text{eq}} = 2 + R_{23}$',
        initialDiagramId: 'ch1-series-parallel-red-orig',
        steps: [
          {
            label: 'Step 1: Reduce Parallel Pair (R2 || R3)',
            detail: '$R_{23} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$',
            diagramId: 'ch1-series-parallel-red-s1',
          },
          {
            label: 'Step 2: Reduce Series Pair (R1 + R23)',
            detail: '$R_{\\text{eq}} = R_1 + R_{23} = 2 + 2 = 4\\,\\Omega$',
            diagramId: 'ch1-series-parallel-red-s2',
          },
          {
            label: 'Step 3: Find Total Current',
            detail: '$I = \\frac{V}{R_{\\text{eq}}} = \\frac{24\\text{ V}}{4\\,\\Omega} = 6\\text{ A}$',
          },
          {
            label: 'Step 4: Find Branch Current I2 via Current Divider',
            detail: '$I_2 = I \\times \\frac{R_3}{R_2 + R_3} = 6 \\times \\frac{3}{6 + 3} = 6 \\times \\frac{1}{3} = 2\\text{ A}$',
          },
        ],
        units: 'Ohms ($\\Omega$) and Amperes ($\\text{A}$).',
        finalAnswer: '$I = 6\\text{ A}$, $I_2 = 2\\text{ A}$',
        verification: 'Node A voltage $V_A = 24 - 6(2) = 12\\text{ V}$. Check $I_2 = 12/6 = 2\\text{ A}$ and $I_3 = 12/3 = 4\\text{ A}$. $2 + 4 = 6\\text{ A}$ (KCL verified).',
      },
      ioeExample: {
        id: 'ch1-ex-kvl-ioe',
        title: 'Two-Mesh KVL & KCL Analysis',
        level: 'IOE Exam-Level',
        question: 'In a two-loop DC circuit, a $12\\text{ V}$ battery connects to a $4\\,\\Omega$ vertical resistor at node A, followed by a $2\\,\\Omega$ horizontal resistor to node B, where a $6\\,\\Omega$ resistor in series with a $10\\text{ V}$ battery (+ on top) goes to ground. Find the current in the $2\\,\\Omega$ resistor.',
        asking: 'Current flowing from node A to node B through the $2\\,\\Omega$ resistor.',
        given: ['Left source: $12\\text{ V}$ in parallel with $4\\,\\Omega$? Wait: $12\\text{ V}$ is directly across $4\\,\\Omega$, so $V_A = 12\\text{ V}$!'],
        required: 'Current $I_{2\\Omega}$.',
        formula: 'KVL around the right loop: $V_A - I_{2\\Omega}(2) - I_{2\\Omega}(6) - 10 = 0$',
        formulaReason: 'Because $12\\text{ V}$ is connected directly across node A and ground, node A potential is fixed at $12\\text{ V}$, making the right loop a single-unknown KVL loop.',
        substitution: '$12 - 2I - 6I - 10 = 0$',
        initialDiagramId: 'ch1-ex-2081-chaitra-q1',
        steps: [
          { label: 'Identify Node A voltage', detail: 'The $12\\text{ V}$ ideal voltage source is connected directly between node A and the bottom reference rail, so $V_A = 12\\text{ V}$.' },
          { label: 'Apply KVL in the right loop (without RL)', detail: '$V_A - I(2\\,\\Omega) - I(6\\,\\Omega) - 10\\text{ V} = 0$' },
          { label: 'Solve for I', detail: '$12 - 10 = 8I \\implies 2 = 8I \\implies I = 0.25\\text{ A}$' },
        ],
        units: 'Amperes ($\\text{A}$).',
        finalAnswer: '$I_{2\\Omega} = 0.25\\text{ A}$ (from left to right)',
      },
      commonMistakes: [
        {
          mistake: 'Using the wrong numerator in the Current Divider Formula ($I_1 = I \\frac{R_1}{R_1+R_2}$).',
          correction: 'Remember: Current prefers the smaller resistor, so put the OPPOSITE branch resistor in the numerator: $I_1 = I \\frac{R_2}{R_1+R_2}$.',
        },
        {
          mistake: 'Adding parallel resistors directly ($R_1 + R_2$) instead of $\\frac{R_1 R_2}{R_1 + R_2}$.',
          correction: 'Parallel equivalent is always SMALLER than the smallest individual branch resistor.',
        },
      ],
    },
    {
      id: 'ch1-3-signal-controlled-sources',
      code: '1.3',
      title: 'Signal Sources, Linearity & Controlled Sources',
      basicUnderstanding: {
        summary:
          'An independent source (like a battery) gives a fixed voltage or current no matter what else happens in the circuit. A practical battery drops its terminal voltage slightly when heavy current is drawn because of internal resistance. A controlled (dependent) source is like an amplifier: its output voltage or current depends on another voltage or current somewhere else in the circuit (this is how transistors and op-amps work!).',
        realLifeExamples: [
          {
            device: 'Car Battery Starting an Engine (Practical Voltage Source)',
            connection: 'A 12.6 V car battery drops to ~10 V during cranking because of its internal resistance ($R_{\\text{int}}$).',
          },
          {
            device: 'Audio Amplifier / Transistor (Controlled Source)',
            connection: 'A tiny microphone voltage ($v_{\\text{in}}$) controls a large speaker voltage ($\\mu v_{\\text{in}}$) — a real-life VCVS!',
          },
        ],
      },
      technicalDefinition:
        'An ideal voltage source maintains constant terminal voltage regardless of load current ($R_{\\text{int}} = 0$). A practical (non-ideal) voltage source has a small series internal resistance $R_s$. Controlled sources are four-terminal elements whose output depends linearly on a controlling voltage or current: VCVS, CCVS, VCCS, and CCCS.',
      workingPrinciple: [
        'Under the assumption of linearity, output response is directly proportional to input excitation (Homogeneity + Additivity).',
        'VCVS (Voltage-Controlled Voltage Source): $V_o = \\mu V_x$, where $\\mu$ is dimensionless voltage gain.',
        'CCVS (Current-Controlled Voltage Source): $V_o = r_m I_x$, where $r_m$ is transimpedance (Ohms, $\\Omega$).',
        'VCCS (Voltage-Controlled Current Source): $I_o = g_m V_x$, where $g_m$ is transconductance (Siemens, $\\text{S}$ or $\\mho$).',
        'CCCS (Current-Controlled Current Source): $I_o = \\beta I_x$, where $\\beta$ is dimensionless current gain.',
      ],
      formulas: [
        {
          name: 'Gain, Transconductance & Transimpedance',
          expression: 'A_v = \\frac{V_{\\text{out}}}{V_{\\text{in}}}, \\qquad g_m = \\frac{I_{\\text{out}}}{V_{\\text{in}}}, \\qquad r_m = \\frac{V_{\\text{out}}}{I_{\\text{in}}}',
          symbols: [
            { symbol: 'A_v (\\mu)', meaning: 'Voltage gain', unit: 'Dimensionless (V/V)' },
            { symbol: 'g_m', meaning: 'Transconductance', unit: 'Siemens (S) or A/V' },
            { symbol: 'r_m', meaning: 'Transimpedance (Transresistance)', unit: 'Ohm (Ω) or V/A' },
          ],
          calculates: 'Transfer ratios between input and output signals for amplifiers and controlled sources.',
          whenToUse: 'Directly tested as 3-mark definitions in IOE 2082 Chaitra Q2b & 2081 Baishakh Q2!',
          examCue: '"Define transconductance, transimpedance, and voltage gain."',
        },
        {
          name: 'Practical Voltage & Current Source Conversion',
          expression: 'V_L = V_s - I_L R_s, \\qquad I_s = \\frac{V_s}{R_s} \\quad (R_p = R_s)',
          symbols: [
            { symbol: 'V_s', meaning: 'Open-circuit source voltage', unit: 'V' },
            { symbol: 'R_s', meaning: 'Series internal resistance', unit: 'Ω' },
          ],
          calculates: 'Terminal voltage under load, or source transformation between voltage and current sources.',
          whenToUse: 'When converting a practical voltage source to an equivalent current source to simplify circuits.',
          examCue: 'Watch for series resistor with voltage source $\\leftrightarrow$ parallel resistor with current source.',
        },
      ],
      diagrams: [
        {
          id: 'ch1-ideal-vs-practical-source',
          title: 'Fig. 1.6 — Ideal vs. Practical Voltage Source',
          caption: 'An ideal source has zero internal resistance; a practical source has series $R_{\\text{int}}$.',
          components: ['Ideal DC source $V_s$', 'Internal resistance $R_{\\text{int}}$ in series with output terminal A.'],
          currentFlow: 'When a load is connected across A–B, current flows out of terminal A, creating an internal voltage drop $I \\cdot R_{\\text{int}}$.',
          voltageBehavior: 'Ideal: $V_{AB} = V_s$ always. Practical: $V_{AB} = V_s - I \\cdot R_{\\text{int}}$ drops as load current rises.',
          inputChangeEffect: 'Connecting a smaller load resistance draws more current, causing larger internal drop and lower terminal voltage.',
        },
        {
          id: 'ch1-controlled-sources',
          title: 'Fig. 1.7 — Four Types of Controlled (Dependent) Sources',
          caption: 'Diamond symbols represent dependent sources controlled by $V_x$ or $I_x$ elsewhere in the circuit.',
          components: ['VCVS ($\\mu V_x$)', 'CCVS ($r_m I_x$)', 'VCCS ($g_m V_x$)', 'CCCS ($\\beta I_x$)'],
          currentFlow: 'Diamond sources with arrows push controlled current; diamond sources with $+ / -$ maintain controlled voltage.',
          voltageBehavior: 'Output voltage or current is strictly zero when the controlling variable ($V_x$ or $I_x$) is zero.',
          inputChangeEffect: 'Doubling the controlling signal $V_x$ or $I_x$ immediately doubles the controlled source output (linearity).',
        },
      ],
      simpleExample: {
        id: 'ch1-ex-src-1',
        title: 'Practical Battery Terminal Voltage',
        level: 'Basic',
        question: 'A $12\\text{ V}$ battery has an internal resistance of $0.5\\,\\Omega$. What is its terminal voltage when it supplies $4\\text{ A}$ to a lamp?',
        asking: 'Terminal voltage $V_{\\text{term}}$ under load.',
        given: ['$V_s = 12\\text{ V}$', '$R_{\\text{int}} = 0.5\\,\\Omega$', '$I = 4\\text{ A}$'],
        required: '$V_{\\text{term}}$',
        formula: '$V_{\\text{term}} = V_s - I \\cdot R_{\\text{int}}$',
        formulaReason: 'A practical voltage source loses voltage across its internal series resistance when current flows.',
        substitution: '$V_{\\text{term}} = 12 - (4 \\times 0.5)$',
        steps: [
          { label: 'Internal drop', detail: '$V_{\\text{drop}} = 4\\text{ A} \\times 0.5\\,\\Omega = 2\\text{ V}$' },
          { label: 'Terminal voltage', detail: '$V_{\\text{term}} = 12 - 2 = 10\\text{ V}$' },
        ],
        units: 'Volts ($\\text{V}$).',
        finalAnswer: '$V_{\\text{term}} = 10\\text{ V}$',
      },
      ioeExample: {
        id: 'ch1-ex-src-ioe',
        title: 'Circuit with Controlled Source (VCCS)',
        level: 'IOE Exam-Level',
        question: 'A $10\\text{ V}$ source feeds a $2\\,\\Omega$ resistor and $3\\,\\Omega$ resistor in series. The voltage across the $3\\,\\Omega$ resistor is $V_x$. A VCCS of value $2V_x$ (in parallel with a $5\\,\\Omega$ load resistor) delivers current to that load. Find the load voltage $V_o$.',
        asking: 'Output voltage $V_o$ across the $5\\,\\Omega$ load resistor.',
        given: ['$V_s = 10\\text{ V}$', '$R_1 = 2\\,\\Omega$', '$R_2 = 3\\,\\Omega$', 'VCCS $= 2V_x$', '$R_L = 5\\,\\Omega$'],
        required: '$V_o$ across $5\\,\\Omega$.',
        formula: '$V_x = V_s \\frac{R_2}{R_1+R_2}$ and $V_o = (2V_x) \\cdot R_L$',
        formulaReason: 'Find the controlling voltage $V_x$ first by voltage division, then compute the VCCS current and multiply by $R_L$.',
        substitution: '$V_x = 10 \\times \\frac{3}{2+3} = 6\\text{ V}$',
        steps: [
          { label: 'Find controlling voltage Vx', detail: '$V_x = 10 \\times \\frac{3}{5} = 6\\text{ V}$' },
          { label: 'Find VCCS current', detail: '$I_o = g_m V_x = 2 \\times 6 = 12\\text{ A}$' },
          { label: 'Find load voltage Vo', detail: '$V_o = I_o \\times R_L = 12\\text{ A} \\times 5\\,\\Omega = 60\\text{ V}$' },
        ],
        units: 'Volts ($\\text{V}$).',
        finalAnswer: '$V_o = 60\\text{ V}$',
      },
      commonMistakes: [
        {
          mistake: 'Deactivating controlled (dependent) sources when finding $R_{th}$ or applying Superposition.',
          correction: 'NEVER turn off dependent sources! Only independent sources are shorted (voltage) or opened (current).',
        },
      ],
    },
    {
      id: 'ch1-4-network-theorems',
      code: '1.4',
      title: 'Network Theorems (Superposition, Thevenin, Norton, Maximum Power)',
      basicUnderstanding: {
        summary:
          'When a circuit has multiple batteries and resistors, solving everything at once gets messy. Network theorems let us break a big circuit into tiny, easy pieces. Superposition handles one battery/current source at a time. Thevenin and Norton shrink an entire complicated grid into a single source + single resistor so we can immediately test any load! Maximum Power Transfer tells us the exact load resistor that squeezes the most Watts out of a source.',
        realLifeExamples: [
          {
            device: 'Speaker & Audio Amplifier Matching (Maximum Power Transfer)',
            connection: 'An 8 Ω speaker receives maximum power from an amplifier whose output impedance is matched to 8 Ω.',
          },
          {
            device: 'Solar Panel + Grid Inverter (Superposition)',
            connection: 'Total current in the home wiring is the algebraic sum of current supplied by the solar inverter and current from the utility grid.',
          },
        ],
      },
      technicalDefinition:
        'Superposition Theorem: In any linear bilateral network with multiple independent sources, the response in any element equals the algebraic sum of responses caused by each independent source acting alone (all other independent voltage sources shorted, current sources opened). Thevenin’s Theorem: Any linear two-terminal network can be replaced by an equivalent voltage source $V_{th}$ in series with $R_{th}$. Norton’s Theorem: Equivalent current source $I_N$ in parallel with $R_N$. Maximum Power Transfer: Maximum power is delivered to $R_L$ when $R_L = R_{th}$.',
      workingPrinciple: [
        'To turn OFF an independent Voltage Source $\\rightarrow$ replace with a SHORT CIRCUIT (wire, $0\\text{ V}$).',
        'To turn OFF an independent Current Source $\\rightarrow$ replace with an OPEN CIRCUIT (cut wire, $0\\text{ A}$).',
        'Thevenin Steps: (1) Remove load $R_L$ at terminals A–B. (2) Find open-circuit voltage $V_{th} = V_{AB}$. (3) Turn off all independent sources and find equivalent resistance $R_{th}$ looking into A–B. (4) Reconnect $R_L$ and calculate $I_L = \\frac{V_{th}}{R_{th}+R_L}$.',
        'Norton Steps: $R_N = R_{th}$, and $I_N = I_{sc}$ (short-circuit current between A and B), or $I_N = \\frac{V_{th}}{R_{th}}$.',
        'Maximum Power Transfer: When $R_L = R_{th}$, $P_{\\max} = \\frac{V_{th}^2}{4 R_{th}}$. Efficiency at maximum power transfer is $50\\%$.',
      ],
      formulas: [
        {
          name: 'Thevenin, Norton & Maximum Power Formulas',
          expression: 'I_L = \\frac{V_{th}}{R_{th} + R_L}, \\qquad I_N = \\frac{V_{th}}{R_{th}}, \\qquad R_L = R_{th} \\implies P_{\\max} = \\frac{V_{th}^2}{4 R_{th}}',
          symbols: [
            { symbol: 'V_{th}', meaning: 'Thevenin open-circuit voltage', unit: 'V' },
            { symbol: 'R_{th}', meaning: 'Thevenin equivalent resistance', unit: 'Ω' },
            { symbol: 'I_N', meaning: 'Norton short-circuit current', unit: 'A' },
            { symbol: 'P_{\\max}', meaning: 'Maximum power transferred to RL', unit: 'W' },
          ],
          calculates: 'Load current, Norton current, optimal load resistance, and maximum load power.',
          whenToUse: 'Tested in Question 1 of almost every IOE ENEX 101 paper (5–8 marks).',
          examCue: 'Words like "Find RL for maximum power", "using Thevenin’s theorem", or "using Superposition theorem".',
        },
      ],
      diagrams: [
        {
          id: 'ch1-thevenin-process',
          title: 'Fig. 1.8 — Thevenin Equivalent Circuit Reduction',
          caption: 'Any linear network behind terminals A–B reduces to $V_{th}$ in series with $R_{th}$.',
          components: ['Complex linear network', 'Thevenin voltage $V_{th}$', 'Thevenin resistance $R_{th}$', 'Load $R_L$'],
          currentFlow: 'Once reduced, load current is simply $I_L = V_{th} / (R_{th} + R_L)$.',
          voltageBehavior: 'Output terminal voltage is $V_L = I_L R_L$. When $R_L$ is removed, $V_{AB} = V_{th}$.',
          inputChangeEffect: 'Changing $R_L$ does NOT change $V_{th}$ or $R_{th}$; you only recompute one simple division!',
        },
        {
          id: 'ch1-norton-process',
          title: 'Fig. 1.9 — Norton Equivalent Circuit',
          caption: 'Dual of Thevenin: current source $I_N$ in parallel with $R_N = R_{th}$.',
          components: ['Norton current source $I_N$', 'Norton parallel resistor $R_N$', 'Load $R_L$'],
          currentFlow: 'Current $I_N$ splits between $R_N$ and $R_L$ by current division.',
          voltageBehavior: 'Voltage across $R_L$ equals $I_N (R_N \\parallel R_L)$.',
          inputChangeEffect: 'If A and B are shorted ($R_L = 0$), all $I_N$ flows through the short.',
        },
        {
          id: 'ch1-max-power',
          title: 'Fig. 1.10 — Maximum Power Transfer Condition',
          caption: 'Varying $R_L$ until $R_L = R_{th}$ maximizes power delivered to $R_L$.',
          components: ['$V_{th}$', '$R_{th}$', 'Variable load $R_L$'],
          currentFlow: 'At match ($R_L = R_{th}$), current is $I_L = V_{th} / (2R_{th})$.',
          voltageBehavior: 'Half of $V_{th}$ drops across $R_{th}$ and half ($V_{th}/2$) appears across $R_L$.',
          inputChangeEffect: 'If $R_L < R_{th}$ or $R_L > R_{th}$, power in $R_L$ decreases below $P_{\\max}$.',
        },
      ],
      simpleExample: {
        id: 'ch1-ex-th-simple',
        title: 'Simple Thevenin & Maximum Power Example',
        level: 'Basic',
        question: 'A $12\\text{ V}$ battery is connected to a $4\\,\\Omega$ resistor in series with a $4\\,\\Omega$ shunt resistor across terminals A–B. Find $V_{th}$, $R_{th}$, and $P_{\\max}$ for a variable load $R_L$.',
        asking: 'Thevenin equivalent ($V_{th}, R_{th}$) and maximum load power $P_{\\max}$.',
        given: ['$V_s = 12\\text{ V}$', '$R_1 = 4\\,\\Omega$ (series)', '$R_2 = 4\\,\\Omega$ (shunt)'],
        required: '$V_{th}$, $R_{th}$, $R_L$ for max power, and $P_{\\max}$.',
        formula: '$V_{th} = V_s \\frac{R_2}{R_1+R_2}$, $R_{th} = R_1 \\parallel R_2$, $P_{\\max} = \\frac{V_{th}^2}{4 R_{th}}$',
        formulaReason: 'With load removed, $R_1$ and $R_2$ form a voltage divider for $V_{th}$; shorting $V_s$ puts $R_1$ and $R_2$ in parallel.',
        substitution: '$V_{th} = 12 \\times \\frac{4}{4+4}$, $R_{th} = \\frac{4 \\times 4}{4+4}$',
        steps: [
          { label: 'Find Vth', detail: '$V_{th} = 12 \\times \\frac{4}{8} = 6\\text{ V}$' },
          { label: 'Find Rth', detail: '$R_{th} = 4 \\parallel 4 = 2\\,\\Omega$' },
          { label: 'Max Power Load', detail: 'For max power, $R_L = R_{th} = 2\\,\\Omega$' },
          { label: 'Compute Pmax', detail: '$P_{\\max} = \\frac{6^2}{4 \\times 2} = \\frac{36}{8} = 4.5\\text{ W}$' },
        ],
        units: 'V, $\\Omega$, W.',
        finalAnswer: '$V_{th} = 6\\text{ V}$, $R_{th} = 2\\,\\Omega$, $P_{\\max} = 4.5\\text{ W}$',
      },
      ioeExample: {
        id: 'ch1-ex-2082-chaitra-q1-sol',
        title: 'IOE 2082 Chaitra Q1 — Superposition Theorem (5 Marks)',
        level: 'IOE Exam-Level',
        sourceNote: 'Verified IOE 2082 Chaitra Regular (New Course) Q1',
        question: 'Find the voltage across the $2\\,\\Omega$ resistor in the given circuit using Superposition theorem. (Left branch: $2\\text{ A}$ downward current source in series with $6\\,\\Omega$ to node A; $2\\,\\Omega$ vertical from A to ground; $8\\,\\Omega$ top bridge from A to B; $20\\text{ V}$ source between A and B with $+$ at B; $10\\,\\Omega$ vertical from B to ground.)',
        asking: 'Total voltage $V_{2\\Omega}$ across the $2\\,\\Omega$ resistor.',
        given: ['$I_s = 2\\text{ A}$ (downward)', '$V_s = 20\\text{ V}$ (+ right)', 'Resistors: $6\\,\\Omega, 8\\,\\Omega, 2\\,\\Omega, 10\\,\\Omega$'],
        required: '$V_{2\\Omega}$ (magnitude and polarity).',
        formula: '$V_{2\\Omega} = V_{2\\Omega}\' + V_{2\\Omega}\'\'$ (Superposition algebraic sum)',
        formulaReason: 'Two independent sources ($2\\text{ A}$ and $20\\text{ V}$) exist; solve one at a time and add algebraically keeping reference polarity fixed (+ at top node A, - at bottom rail).',
        substitution: 'Case 1: 2A active (20V shorted); Case 2: 20V active (2A opened).',
        initialDiagramId: 'ch1-ex-2082-chaitra-q1',
        steps: [
          {
            label: 'Case 1: 2 A source active alone (20 V source short-circuited)',
            detail: 'Shorting the $20\\text{ V}$ source connects node A directly to node B, bypassing the $8\\,\\Omega$ resistor ($0\\text{ A}$ in $8\\,\\Omega$). Thus $2\\,\\Omega$ and $10\\,\\Omega$ are in parallel: $R_p = 2 \\parallel 10 = \\frac{20}{12} = 1.667\\,\\Omega$. The $2\\text{ A}$ source pulls $2\\text{ A}$ OUT of node A (to the left through $6\\,\\Omega$), so $2\\text{ A}$ enters node A upward from ground through $(2\\,\\Omega \\parallel 10\\,\\Omega)$. Therefore, $V_{2\\Omega}\' = -2\\text{ A} \\times 1.667\\,\\Omega = -3.333\\text{ V}$ (bottom is +).',
            diagramId: 'ch1-ex-2082-chaitra-q1-s1',
          },
          {
            label: 'Case 2: 20 V source active alone (2 A source open-circuited)',
            detail: 'Opening the $2\\text{ A}$ source leaves the $6\\,\\Omega$ branch open ($I_{6\\Omega} = 0$). The $8\\,\\Omega$ resistor is across the ideal $20\\text{ V}$ source, so $V_B - V_A = 20\\text{ V}$ still drives a single series loop through $10\\,\\Omega$ and $2\\,\\Omega$: $I = \\frac{20}{10 + 2} = 1.667\\text{ A}$ flowing UPWARD through the $2\\,\\Omega$ resistor. Thus $V_{2\\Omega}\'\' = -1.667\\text{ A} \\times 2\\,\\Omega = -3.333\\text{ V}$ (bottom is +).',
            diagramId: 'ch1-ex-2082-chaitra-q1-s2',
          },
          {
            label: 'Combine algebraically',
            detail: '$V_{2\\Omega} = V_{2\\Omega}\' + V_{2\\Omega}\'\' = -3.333\\text{ V} + (-3.333\\text{ V}) = -6.67\\text{ V}$.',
          },
        ],
        units: 'Volts ($\\text{V}$).',
        finalAnswer: '$V_{2\\Omega} = 6.67\\text{ V}$ (with bottom terminal positive relative to top node A)',
        verification: 'Check by Supernode KCL ($V_B = V_A + 20$): $2 + \\frac{V_A}{2} + \\frac{V_A + 20}{10} = 0 \\implies 20 + 6V_A + 20 = 0 \\implies V_A = -\\frac{40}{6} = -6.67\\text{ V}$. Exact match!',
      },
      derivations: [
        {
          id: 'ch1-deriv-max-power',
          title: 'Derivation of Maximum Power Transfer Condition ($R_L = R_{th}$)',
          marksHint: '3–4 Marks',
          toDerive: 'Prove that maximum power is transferred from a DC source ($V_{th}, R_{th}$) to a variable load $R_L$ when $R_L = R_{th}$, and find $P_{\\max}$.',
          diagramId: 'ch1-max-power',
          basicLaw: 'Ohm’s Law and Joule’s Power Law ($P = I^2 R$), maximized using calculus ($\\frac{dP}{dR_L} = 0$).',
          steps: [
            { explanation: 'Write load current in the Thevenin equivalent circuit:', math: 'I_L = \\frac{V_{th}}{R_{th} + R_L}' },
            { explanation: 'Write power absorbed by load resistor $R_L$:', math: 'P_L = I_L^2 R_L = \\frac{V_{th}^2 R_L}{(R_{th} + R_L)^2}' },
            { explanation: 'Differentiate $P_L$ with respect to $R_L$ and set to zero for maximum:', math: '\\frac{dP_L}{dR_L} = V_{th}^2 \\frac{(R_{th} + R_L)^2(1) - R_L \\cdot 2(R_{th} + R_L)}{(R_{th} + R_L)^4} = 0' },
            { explanation: 'Simplify numerator:', math: '(R_{th} + R_L) - 2R_L = 0 \\implies R_{th} - R_L = 0 \\implies R_L = R_{th}' },
            { explanation: 'Substitute $R_L = R_{th}$ back into $P_L$:', math: 'P_{\\max} = \\frac{V_{th}^2 R_{th}}{(R_{th} + R_{th})^2} = \\frac{V_{th}^2}{4 R_{th}}' },
          ],
          finalEquation: 'R_L = R_{th}, \\qquad P_{\\max} = \\frac{V_{th}^2}{4 R_{th}}',
          assumptions: [
            'The network is linear and bilateral with fixed $V_{th}$ and $R_{th}$.',
            'Only $R_L$ is variable; efficiency at maximum power transfer is $50\\%$.',
          ],
        },
      ],
      commonMistakes: [
        {
          mistake: 'Adding magnitudes in Superposition without tracking current direction or voltage polarity.',
          correction: 'Always draw arrows for current direction in Case 1 and Case 2. Same direction = add; opposite direction = subtract.',
        },
        {
          mistake: 'Forgetting to include the $4\\,\\Omega$ series resistor in $R_{th}$, or forgetting that an open-circuited current source forces its current through the parallel resistor.',
          correction: 'Trace every node carefully when terminals A–B are open!',
        },
      ],
    },
  ],
};
